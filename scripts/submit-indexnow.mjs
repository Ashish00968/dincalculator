#!/usr/bin/env node

/**
 * submit-indexnow.mjs
 *
 * Submits updated URLs from sitemap-0.xml to the IndexNow API (Bing, Yandex, IndexNow.org).
 *
 * Usage:
 *   # Generate a new key and write public/<key>.txt:
 *   node scripts/submit-indexnow.mjs --generate-key
 *
 *   # Submit with an existing key:
 *   node scripts/submit-indexnow.mjs --key=<YOUR_KEY>
 *
 *   # Submit URLs read directly from dist/sitemap-0.xml (recommended post-deploy):
 *   node scripts/submit-indexnow.mjs --from-dist
 *
 *   # Submit using INDEXNOW_KEY environment variable:
 *   INDEXNOW_KEY=<YOUR_KEY> node scripts/submit-indexnow.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

const HOST = 'dincalculatorpro.com';
const SITEMAP_URL = `https://${HOST}/sitemap-0.xml`;

// Parse CLI flags
const args = process.argv.slice(2);
const flagKey = args.find(a => a.startsWith('--key='))?.split('=')[1];
const shouldGenerate = args.includes('--generate-key');
const fromDist = args.includes('--from-dist');

// Look for existing key in public/*.txt (hex string filename between 8 and 128 chars)
function findExistingKeyFile() {
  if (!fs.existsSync(publicDir)) return null;
  const files = fs.readdirSync(publicDir);
  for (const file of files) {
    if (file.endsWith('.txt') && file !== 'robots.txt') {
      const baseName = path.basename(file, '.txt');
      if (/^[a-f0-9]{16,64}$/i.test(baseName)) {
        const content = fs.readFileSync(path.join(publicDir, file), 'utf8').trim();
        if (content === baseName) {
          return { key: baseName, filename: file };
        }
      }
    }
  }
  return null;
}

if (shouldGenerate) {
  const newKey = crypto.randomBytes(16).toString('hex');
  const keyFilePath = path.join(publicDir, `${newKey}.txt`);
  fs.writeFileSync(keyFilePath, newKey + '\n', 'utf8');
  console.log(`Generated new IndexNow key: ${newKey}`);
  console.log(`Saved key file to: ${keyFilePath}`);
  console.log(`\nIMPORTANT: Deploy this file to Cloudflare Pages before submitting:`);
  console.log(`  git add public/${newKey}.txt && git commit -m "chore(seo): add IndexNow verification key" && git push origin main`);
  process.exit(0);
}

const existing = findExistingKeyFile();
const key = flagKey || process.env.INDEXNOW_KEY || (existing ? existing.key : null);

if (!key) {
  console.log(`================================================================`);
  console.log(`IndexNow Submission Tool for ${HOST}`);
  console.log(`================================================================`);
  console.log(`No IndexNow key detected.\n`);
  console.log(`Option 1: Generate a brand-new IndexNow key for this site:`);
  console.log(`  node scripts/submit-indexnow.mjs --generate-key\n`);
  console.log(`Option 2: Use your existing Bing Webmaster Tools IndexNow key:`);
  console.log(`  node scripts/submit-indexnow.mjs --key=<YOUR_KEY>\n`);
  console.log(`Option 3: Set environment variable:`);
  console.log(`  export INDEXNOW_KEY=<YOUR_KEY>\n`);
  process.exit(1);
}

async function fetchSitemapUrls() {
  if (fromDist) {
    const distSitemap = path.join(rootDir, 'dist', 'sitemap-0.xml');
    if (!fs.existsSync(distSitemap)) {
      throw new Error(`--from-dist specified, but ${distSitemap} does not exist. Run "npm run build" first.`);
    }
    console.log(`Reading indexable URLs from ${distSitemap}...`);
    const xml = fs.readFileSync(distSitemap, 'utf8');
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
    if (urls.length === 0) {
      throw new Error(`No URLs found in ${distSitemap}.`);
    }
    return urls;
  }

  console.log(`Fetching indexable URLs from ${SITEMAP_URL}...`);
  try {
    const res = await fetch(SITEMAP_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
    return urls;
  } catch (err) {
    console.warn(`Could not fetch live sitemap (${err.message}), falling back to dist/sitemap-0.xml...`);
    const distSitemap = path.join(rootDir, 'dist', 'sitemap-0.xml');
    if (fs.existsSync(distSitemap)) {
      const xml = fs.readFileSync(distSitemap, 'utf8');
      return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
    }
    throw new Error('No sitemap found locally or remotely.');
  }
}

async function submitToIndexNow(endpoint, payload) {
  try {
    console.log(`Submitting ${payload.urlList.length} URLs to ${endpoint}...`);
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8'
      },
      body: JSON.stringify(payload)
    });

    console.log(`Response status from ${endpoint}: ${res.status} ${res.statusText}`);
    const body = await res.text().catch(() => '');
    if (body) console.log(`Response body: ${body}`);

    if (res.status === 200) {
      console.log(`✓ URLs successfully submitted and validated by ${endpoint}.`);
      return true;
    } else if (res.status === 202) {
      console.log(`✓ URLs accepted by ${endpoint} (key validation pending).`);
      return true;
    } else if (res.status === 403) {
      console.warn(`! Key validation failed (403). Ensure https://${HOST}/${payload.key}.txt is live and returns "${payload.key}".`);
      return false;
    } else {
      console.warn(`! Submission returned HTTP ${res.status}: ${body}`);
      return false;
    }
  } catch (err) {
    console.error(`Error connecting to ${endpoint}:`, err.message);
    return false;
  }
}

async function main() {
  const urls = await fetchSitemapUrls();
  console.log(`Found ${urls.length} indexable URLs.\n`);

  const keyLocation = `https://${HOST}/${key}.txt`;
  console.log(`Using Key: ${key}`);
  console.log(`Key Location: ${keyLocation}\n`);

  // Verify key location is reachable
  try {
    console.log(`Verifying key file at ${keyLocation}...`);
    const keyCheck = await fetch(keyLocation);
    if (keyCheck.ok) {
      const remoteKey = (await keyCheck.text()).trim();
      if (remoteKey === key) {
        console.log(`✓ Key file verified live on ${HOST}!\n`);
      } else {
        console.warn(`! Key file found, but contents ("${remoteKey}") do not match key ("${key}").\n`);
      }
    } else {
      console.warn(`! Key file at ${keyLocation} returned HTTP ${keyCheck.status}. If newly created, please deploy first.\n`);
    }
  } catch (err) {
    console.warn(`! Unable to verify live key file: ${err.message}\n`);
  }

  const payload = {
    host: HOST,
    key: key,
    keyLocation: keyLocation,
    urlList: urls
  };

  const endpoints = [
    'https://api.indexnow.org/indexnow',
    'https://www.bing.com/indexnow'
  ];

  for (const ep of endpoints) {
    await submitToIndexNow(ep, payload);
    console.log('---');
  }
}

main();
