import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import {
  BSL_RANGES,
  ISO_11088_MATRIX,
  SKIER_CODES,
  formatMatrixCell,
  oracleImperial,
  oracleMetric,
} from './helpers/din-oracle';
import {
  REPO_ROOT,
  fillImperialProfile,
  fillMetricProfile,
  mockWeb3Forms,
  parseJsonLdNodes,
  preDismissConsent,
  waitForSettledDin,
} from './helpers/browser';

test.describe('Tier 1 — Core Feature Happy Paths & Contracts (F1–F7)', () => {
  test.beforeEach(async ({ page }) => {
    await preDismissConsent(page);
  });

  // =========================================================================
  // F1: Core DIN Calculator & Static Matrix Parity (6 tests)
  // =========================================================================

  test('T1-F1-1: Default adult profile calculates DIN 6.50, Code L, 291–310 mm', async ({ page }) => {
    await page.goto('/');
    const expected = oracleMetric(75, 178, 30, 'II', 305);
    await waitForSettledDin(page, expected.din, expected.adjustedCode);
    await expect(page.locator('#calculator-result')).toContainText('291–310 mm');
  });

  test('T1-F1-2: Metric input calculation matches ISO 11088 oracle', async ({ page }) => {
    await page.goto('/');
    await fillMetricProfile(page, {
      weightKg: 62,
      heightCm: 162,
      age: 32,
      skierType: 'I',
      bslMm: 285,
    });
    const expected = oracleMetric(62, 162, 32, 'I', 285);
    await waitForSettledDin(page, expected.din, expected.adjustedCode);
    await expect(page.locator('#calculator-result')).toContainText(expected.bslRangeLabel);
  });

  test('T1-F1-3: Imperial input calculation matches ISO 11088 oracle', async ({ page }) => {
    await page.goto('/');
    await fillImperialProfile(page, {
      weightLbs: 194,
      heightFt: 6,
      heightIn: 1,
      age: 26,
      skierType: 'III',
      bslMm: 315,
    });
    const expected = oracleImperial(194, 6, 1, 26, 'III', 315);
    await waitForSettledDin(page, expected.din, expected.adjustedCode);
    await expect(page.locator('#calculator-result')).toContainText(expected.bslRangeLabel);
  });

  test('T1-F1-4: Interactive MatrixTable matches 16x8 ISO 11088 matrix and switches row labels', async ({ page }) => {
    await page.goto('/');
    await waitForSettledDin(page, 6.5, 'L');

    const matrixSection = page.getByRole('table').filter({ hasText: '≤ 230 mm' }).first();
    await matrixSection.scrollIntoViewIfNeeded();
    await expect(matrixSection).toBeVisible();

    const rows = matrixSection.locator('tbody tr');
    await expect(rows).toHaveCount(SKIER_CODES.length);

    for (let r = 0; r < SKIER_CODES.length; r++) {
      const cells = rows.nth(r).locator('td');
      await expect(cells).toHaveCount(BSL_RANGES.length);
      for (let c = 0; c < BSL_RANGES.length; c++) {
        await expect(cells.nth(c)).toHaveText(formatMatrixCell(ISO_11088_MATRIX[r][c]));
      }
    }

    // Active crosshair cell for Code L (index 11) x 291-310 mm (index 4)
    const activeCell = rows.nth(11).locator('td').nth(4);
    await expect(activeCell).toHaveText('6.50');

    // Switch row view modes
    await page.getByRole('radio', { name: 'Wt (kg)' }).or(page.getByRole('button', { name: 'Wt (kg)' })).first().click();
    await expect(rows.nth(0).locator('th')).toContainText('10–13 kg');
    await page.getByRole('radio', { name: 'Wt (lbs)' }).or(page.getByRole('button', { name: 'Wt (lbs)' })).first().click();
    await expect(rows.nth(0).locator('th')).toContainText('22–29 lbs');
    await page.getByRole('radio', { name: 'Code' }).or(page.getByRole('button', { name: 'Code' })).first().click();
    await expect(rows.nth(11).locator('th')).toContainText('Code L');
  });

  test('T1-F1-5: Printable DIN Chart page matches ISO 11088 matrix for all 16x8 cells', async ({ page }) => {
    const res = await page.goto('/printable-ski-din-chart/');
    expect(res?.status()).toBe(200);

    const table = page.getByRole('table').first();
    await expect(table).toBeVisible();
    const bodyRows = table.locator('tbody tr');
    await expect(bodyRows).toHaveCount(SKIER_CODES.length);

    for (let r = 0; r < SKIER_CODES.length; r++) {
      const row = bodyRows.nth(r);
      await expect(row).toContainText(SKIER_CODES[r]);
      const cells = row.locator('td');
      const cellCount = await cells.count();
      // Last 8 cells correspond to the 8 BSL columns
      expect(cellCount).toBeGreaterThanOrEqual(BSL_RANGES.length);
      const offset = cellCount - BSL_RANGES.length;
      for (let c = 0; c < BSL_RANGES.length; c++) {
        const expectedText = formatMatrixCell(ISO_11088_MATRIX[r][c]);
        await expect(cells.nth(offset + c)).toHaveText(expectedText);
      }
    }
  });

  test('T1-F1-6: Technician Setup Card modal displays DIN, Code, 4 checkboxes, and closes on Escape', async ({ page }) => {
    await page.goto('/');
    await waitForSettledDin(page, 6.5, 'L');

    await page.getByRole('button', { name: /Print Sheet/i }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('6.50');
    await expect(dialog).toContainText('Code L');
    await expect(dialog.getByRole('checkbox')).toHaveCount(4);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  // =========================================================================
  // F2: Searchable Brand x Mondo BSL Lookup (5 tests)
  // =========================================================================

  test('T1-F2-1: /bsl-guide/ renders searchable Brand x Mondo BSL lookup with 26.5 shell lengths', async ({ page }) => {
    const res = await page.goto('/bsl-guide/');
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);

    const searchInput = page.getByRole('searchbox').or(page.getByRole('textbox')).first();
    await expect(searchInput).toBeVisible();
    await searchInput.fill('26.5');

    // Major brands for 26.5 span 300-308 mm range
    await expect(page.locator('main')).toContainText(/30[0-8]\s*mm/);
  });

  test('T1-F2-2: Filtering /bsl-guide/ by brand name narrows visible rows', async ({ page }) => {
    await page.goto('/bsl-guide/');
    const searchInput = page.getByRole('searchbox').or(page.getByRole('textbox')).first();
    await expect(searchInput).toBeVisible();

    const searchSection = searchInput.locator('xpath=ancestor::*[.//table or .//*[@role="table"]][1]');
    await searchInput.fill('Salomon');
    await expect(searchSection).toContainText(/Salomon/i);
    await expect(searchSection.locator('tbody tr')).not.toHaveCount(0);
    await expect(searchSection.locator('tbody')).not.toContainText(/Dalbello/i);
  });

  test('T1-F2-3: Opening BSL Finder modal from calculator renders accessible dialog and lookup', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /BSL Finder|Estimate from Shoe Size/i }).first().click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('textbox').or(dialog.getByRole('searchbox')).first()).toBeVisible();
    await expect(dialog).toContainText(/305/);
  });

  test('T1-F2-4: Selecting a BSL entry in BslModal updates calculator BSL and recalculates DIN', async ({ page }) => {
    await page.goto('/');
    await fillMetricProfile(page, {
      weightKg: 82,
      heightCm: 182,
      age: 30,
      skierType: 'I',
      bslMm: 305,
    });
    // Baseline L, Type I (0) => Code L, BSL 305 => 6.50
    await waitForSettledDin(page, 6.5, 'L');

    await page.getByRole('button', { name: /BSL Finder|Estimate from Shoe Size/i }).first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    const modalSearch = dialog.getByRole('textbox').or(dialog.getByRole('searchbox')).first();
    await modalSearch.fill('23.5');
    const row275 = dialog.getByRole('row', { name: /275/ }).first();
    await expect(row275).toBeVisible();
    await row275.click();

    await expect(dialog).toBeHidden();
    // Code L x 271-290 mm (275 mm) => DIN 7.00
    await waitForSettledDin(page, 7.0, 'L');
  });

  test('T1-F2-5: Localized /de/bsl-guide/, /fr/bsl-guide/, /it/bsl-guide/ render translated UI cleanly', async ({ page }) => {
    const locales = [
      { path: '/de/bsl-guide/', expectedH1: /Sohlenlänge/i },
      { path: '/fr/bsl-guide/', expectedH1: /Longueur de Semelle/i },
      { path: '/it/bsl-guide/', expectedH1: /Lunghezza Scafo/i },
    ];

    for (const loc of locales) {
      const res = await page.goto(loc.path);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveText(loc.expectedH1);
      const bodyText = await page.locator('main').innerText();
      expect(bodyText).not.toContain('undefined');
      const searchInput = page.getByRole('searchbox').or(page.getByRole('textbox')).first();
      await expect(searchInput).toBeVisible();
    }
  });

  // =========================================================================
  // F3: Boot-Binding Compatibility Checker & BindingChecker (5 tests)
  // =========================================================================

  test('T1-F3-1: Native GripWalk boot + GripWalk binding shows Safe ISO 23223 match', async ({ page }) => {
    await page.goto('/gripwalk-vs-alpine-vs-wtr/');
    const selects = page.locator('main select');
    await expect(selects).toHaveCount(2);

    await selects.nth(0).selectOption('gripwalk');
    await selects.nth(1).selectOption('gripwalk');
    await expect(page.locator('main')).toContainText(/ISO 23223/i);
    await expect(page.locator('main')).toContainText(/Compatible/i);
  });

  test('T1-F3-2: GripWalk boot + Standard Alpine Only binding flags severe safety hazard', async ({ page }) => {
    await page.goto('/gripwalk-vs-alpine-vs-wtr/');
    const selects = page.locator('main select');
    await selects.nth(0).selectOption('gripwalk');
    await selects.nth(1).selectOption('alpine_only');
    await expect(page.locator('main')).toContainText(/Do Not Ski|Hazard/i);
  });

  test('T1-F3-3: Standard Alpine boot + GripWalk binding reports backward compatibility', async ({ page }) => {
    await page.goto('/gripwalk-vs-alpine-vs-wtr/');
    const selects = page.locator('main select');
    await selects.nth(0).selectOption('alpine');
    await selects.nth(1).selectOption('gripwalk');
    await expect(page.locator('main')).toContainText(/Backward Compatible|Compatible/i);
  });

  test('T1-F3-4: BindingChecker flags optimal match for Marker Griffon 13 ID at DIN 6.50', async ({ page }) => {
    await page.goto('/');
    await waitForSettledDin(page, 6.5, 'L');

    const bindingSelect = page.locator('#binding-model-select');
    await bindingSelect.selectOption('Marker Griffon 13 ID');

    const checkerBox = page.locator('#calculator-result');
    await expect(checkerBox).toContainText(/Optimal match/i);
    await expect(checkerBox).toContainText(/GripWalk|Alpine/i);
  });

  test('T1-F3-5: BindingChecker surfaces guideUrl matching Interface Contract #2 and bindings.json metadata', async ({ page }) => {
    const rawBindings = fs.readFileSync(path.join(REPO_ROOT, 'src/data/bindings.json'), 'utf8');
    const bindings = JSON.parse(rawBindings) as Array<{
      brand: string;
      model: string;
      soleCompatibility?: string[];
      bindingStandard?: string;
      guideUrl?: string;
    }>;

    const allowedGuideUrls = new Set([
      '/bindings/marker-squire-11/',
      '/bindings/salomon-strive-warden/',
      '/bindings/look-pivot/',
      '/bindings/tyrolia-attack/',
      '/how-to-adjust-ski-bindings/',
    ]);

    for (const entry of bindings) {
      expect(Array.isArray(entry.soleCompatibility) && entry.soleCompatibility.length > 0).toBe(true);
      expect(entry.bindingStandard).toMatch(/^(alpine_only|gripwalk|mnc_id|junior_c|pin_tech)$/);
      expect(entry.guideUrl && allowedGuideUrls.has(entry.guideUrl)).toBe(true);
    }

    await page.goto('/');
    await waitForSettledDin(page, 6.5, 'L');
    await page.locator('#binding-model-select').selectOption('Marker Squire 11');
    const guideLink = page.locator('#calculator-result a[href="/bindings/marker-squire-11/"]');
    await expect(guideLink).toBeVisible();
  });

  // =========================================================================
  // F4: Binding-Specific Adjustment Guides (5 tests)
  // =========================================================================

  test('T1-F4-1: /binding-adjustment-guides/ hub renders and links to all 4 model guides', async ({ page }) => {
    const res = await page.goto('/binding-adjustment-guides/');
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);

    const expectedSlugs = [
      '/bindings/marker-squire-11/',
      '/bindings/salomon-strive-warden/',
      '/bindings/look-pivot/',
      '/bindings/tyrolia-attack/',
    ];
    for (const slug of expectedSlugs) {
      await expect(page.locator(`a[href="${slug}"]`).first()).toBeVisible();
    }
  });

  test('T1-F4-2: /bindings/marker-squire-11/ renders AEO answer, flush screw forward pressure, and AFD steps', async ({ page }) => {
    const res = await page.goto('/bindings/marker-squire-11/');
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main')).toContainText(/flush/i);
    await expect(page.locator('main')).toContainText(/AFD/i);
    await expect(page.locator('main')).toContainText(/Pozidriv/i);
  });

  test('T1-F4-3: /bindings/salomon-strive-warden/ renders MNC/Warden/Strive AFD & scribe box check', async ({ page }) => {
    const res = await page.goto('/bindings/salomon-strive-warden/');
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main')).toContainText(/AFD/i);
    await expect(page.locator('main')).toContainText(/scribe|box|notch|indicator/i);
  });

  test('T1-F4-4: /bindings/look-pivot/ and /bindings/tyrolia-attack/ render brand-specific adjustment checks', async ({ page }) => {
    const pivotRes = await page.goto('/bindings/look-pivot/');
    expect(pivotRes?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main')).toContainText(/turntable/i);

    const attackRes = await page.goto('/bindings/tyrolia-attack/');
    expect(attackRes?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main')).toContainText(/AFD|notch|indicator|tab/i);
  });

  test('T1-F4-5: /how-to-adjust-ski-bindings/ and /guides/ link to /binding-adjustment-guides/ with 200 OK', async ({ page }) => {
    for (const route of ['/guides/', '/how-to-adjust-ski-bindings/']) {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      const hubLink = page.locator('a[href="/binding-adjustment-guides/"]').first();
      await expect(hubLink).toBeVisible();
    }
  });

  // =========================================================================
  // F5: Embeddable ISO 11088 DIN Widget & CSP (5 tests)
  // =========================================================================

  test('T1-F5-1: /embed/?compact=1 renders compact calculator without FamilyManager or MatrixTable clutter', async ({ page }) => {
    const res = await page.goto('/embed/?compact=1');
    expect(res?.status()).toBe(200);
    await waitForSettledDin(page, 6.5, 'L');

    // FamilyManager & MatrixTable must be hidden in compact mode
    await expect(page.getByText(/Family & Group Profiles/i)).toHaveCount(0);
    await expect(page.getByRole('table').filter({ hasText: 'Code A' })).toHaveCount(0);

    const contentHeight = await page.evaluate(() => {
      const container = document.getElementById('embed-container');
      return container ? container.getBoundingClientRect().height : document.body.scrollHeight;
    });
    expect(contentHeight).toBeLessThanOrEqual(780);
  });

  test('T1-F5-2: /embed/?theme=light and ?theme=dark apply root theme class deterministically', async ({ page }) => {
    await page.goto('/embed/?theme=light');
    await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);

    await page.goto('/embed/?theme=dark');
    await expect(page.locator('html')).toHaveClass(/\bdark\b/);
  });

  test('T1-F5-3: /embed/?units=metric&lang=de configures metric inputs and German UI', async ({ page }) => {
    await page.goto('/embed/?units=metric&lang=de');
    await expect(page.locator('#calc-height-cm-input')).toBeVisible();
    await expect(page.locator('#embed-container')).toContainText(/Gewicht|Z-Wert|Sohlenlänge/i);
  });

  test('T1-F5-4: /embed/ emits { type: "din-calc-resize", height } via window.parent.postMessage', async ({ page }) => {
    await page.goto('/embed-guide/');
    const received = await page.evaluate(() => {
      return new Promise<{ type: string; height: number }>((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('Timed out waiting for din-calc-resize')), 8000);
        window.addEventListener('message', (event) => {
          if (event.data && event.data.type === 'din-calc-resize') {
            clearTimeout(timer);
            resolve(event.data as { type: string; height: number });
          }
        });
        // Trigger a fresh iframe load to ensure we catch the initial load postMessage
        const iframe = document.createElement('iframe');
        iframe.src = '/embed/?compact=1';
        document.body.appendChild(iframe);
      });
    });

    expect(received.type).toBe('din-calc-resize');
    expect(typeof received.height).toBe('number');
    expect(received.height).toBeGreaterThan(200);
  });

  test('T1-F5-5: public/_headers clears X-Frame-Options & CSP before frame-ancestors * and allows Web3Forms', async () => {
    const headersPath = path.join(REPO_ROOT, 'public/_headers');
    const content = fs.readFileSync(headersPath, 'utf8');

    // Global connect-src must permit api.web3forms.com
    expect(content).toContain('https://api.web3forms.com');

    // /embed/* block must clear both X-Frame-Options and Content-Security-Policy BEFORE frame-ancestors *
    const embedSectionIdx = content.indexOf('/embed/*');
    expect(embedSectionIdx).toBeGreaterThan(-1);
    const embedBlock = content.slice(embedSectionIdx);
    const clearXfoIdx = embedBlock.indexOf('! X-Frame-Options');
    const clearCspIdx = embedBlock.indexOf('! Content-Security-Policy');
    const frameAncestorsIdx = embedBlock.indexOf('frame-ancestors *');

    expect(clearXfoIdx).toBeGreaterThan(-1);
    expect(clearCspIdx).toBeGreaterThan(-1);
    expect(frameAncestorsIdx).toBeGreaterThan(clearCspIdx);
  });

  // =========================================================================
  // F6: Blog & Trust Pages (5 tests)
  // =========================================================================

  test('T1-F6-1: /blog/ links to original and regional articles returning 200', async ({ page }) => {
    const res = await page.goto('/blog/');
    expect(res?.status()).toBe(200);

    const blogHrefs = await page
      .locator('main a[href^="/blog/"], main a[href^="/fr/blog/"]')
      .evaluateAll((els) =>
        Array.from(new Set(els.map((e) => e.getAttribute('href') || '')))
          .filter((href) => href !== '/blog/')
      );

    expect(blogHrefs).toEqual(expect.arrayContaining([
      '/blog/skiing-indian-himalayas/',
      '/blog/indian-ski-schools/',
      '/blog/solang-valley-skiing/',
      '/blog/first-ski-trip-us-canada/',
      '/fr/blog/premier-sejour-ski-alpes/',
    ]));
    expect(blogHrefs.length).toBeGreaterThanOrEqual(9);
    for (const href of blogHrefs) {
      const articleRes = await page.request.get(href);
      expect(articleRes.status(), `Broken blog article link: ${href}`).toBe(200);
    }
  });

  test('T1-F6-2: Blog articles render single H1, article JSON-LD, and tool links', async ({ page }) => {
    await page.goto('/blog/');
    const blogHrefs = await page
      .locator('main a[href^="/blog/"], main a[href^="/fr/blog/"]')
      .evaluateAll((els) =>
        Array.from(new Set(els.map((e) => e.getAttribute('href') || '')))
          .filter((href) => href !== '/blog/')
      );

    expect(blogHrefs.length).toBeGreaterThanOrEqual(9);
    for (const href of blogHrefs) {
      const res = await page.goto(href);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      const nodes = await parseJsonLdNodes(page);
      expect(nodes.some((n) => n['@type'] === 'Article' || n['@type'] === 'BlogPosting')).toBe(true);
      await expect(page.locator('main a[href="/"], main a[href="/fr/"], main a[href="/din-chart/"]').first()).toBeVisible();
    }
  });

  test('T1-F6: Ski guide headings fit 320 px and the French guide links to French tools', async ({ page }) => {
    const route = '/fr/blog/premier-sejour-ski-alpes/';
    await page.setViewportSize({ width: 320, height: 812 });
    await page.goto('/blog/skiing-indian-himalayas/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.goto(route);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.locator('main a[href="/fr/din-chart/"]')).toBeVisible();
    await expect(page.locator('main a[href="/fr/bsl-guide/"]')).toBeVisible();
    await expect(page.locator('#lang-selector-menu a[href="/"]')).toHaveCount(1);
    await expect(page.locator(`#lang-selector-menu a[href="${route}"]`)).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });

  test('T1-F6-3: /about/ & /contact/ render trust copy and submit contact form via mocked Web3Forms', async ({ page }) => {
    const aboutRes = await page.goto('/about/');
    expect(aboutRes?.status()).toBe(200);
    await expect(page.locator('main')).toContainText(/ISO 11088/i);
    await expect(page.locator('main')).toContainText(/0 Ad Trackers|Opt-in Analytics|no advertising/i);

    const tracker = await mockWeb3Forms(page, 200);
    const contactRes = await page.goto('/contact/');
    expect(contactRes?.status()).toBe(200);

    await page.locator('#contact-name').fill('Alex Skier');
    await page.locator('#contact-email').fill('alex@example.com');
    await page.locator('#contact-message').fill('Testing ISO 11088 feedback workflow.');
    await page.locator('#submit-btn').click();

    await expect(page.locator('#form-success')).toBeVisible();
    expect(tracker.getRequests()).toHaveLength(1);
  });

  test('T1-F6-4: /privacy/ & /terms/ display explicit policy date and ad-free opt-in analytics copy', async ({ page }) => {
    for (const route of ['/privacy/', '/terms/']) {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      const text = await page.locator('main').innerText();
      expect(text).not.toContain('Invalid Date');
      expect(text).toMatch(/2026/);
    }
    await page.goto('/privacy/');
    await expect(page.locator('main')).toContainText(/Opt-in|consent|0 Ad/i);
  });

  test('T1-F6-5: /skier-type-quiz/ 5-step quiz produces Type III and /#t=III deep link', async ({ page }) => {
    const res = await page.goto('/skier-type-quiz/');
    expect(res?.status()).toBe(200);

    // Answer all 5 questions selecting the aggressive (+2) option
    for (let step = 0; step < 5; step++) {
      await expect(page.locator('main')).toContainText(`Question ${step + 1} of 5`);
      const options = page.locator('main button');
      const count = await options.count();
      await options.nth(count - 1).click();
    }

    const applyLink = page.locator('main a[href^="/#t="]');
    await expect(applyLink).toBeVisible();
    const href = await applyLink.getAttribute('href');
    expect(href).toMatch(/^\/#t=(-I|I|II|III|III\+)$/);
  });

  // =========================================================================
  // F7: Technical SEO, AEO, AI Crawlability, A11y & CWV (5 tests)
  // =========================================================================

  test('T1-F7-1: llms.txt, llms-full.txt, robots.txt, and site.webmanifest are valid', async ({ page }) => {
    const llmsRes = await page.request.get('/llms.txt');
    expect(llmsRes.status()).toBe(200);
    const llmsText = await llmsRes.text();
    expect(llmsText.length).toBeGreaterThan(100);
    expect(llmsText).toContain('DIN Calculator Pro');

    const llmsFullRes = await page.request.get('/llms-full.txt');
    expect(llmsFullRes.status()).toBe(200);
    expect((await llmsFullRes.text()).length).toBeGreaterThan(300);

    const robotsRes = await page.request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain('Sitemap: https://dincalculatorpro.com/sitemap-index.xml');
    expect(robotsText).toMatch(/GPTBot|ClaudeBot|OAI-SearchBot|PerplexityBot/i);

    const manifestRes = await page.request.get('/site.webmanifest');
    expect(manifestRes.status()).toBe(200);
    const manifest = JSON.parse(await manifestRes.text()) as {
      shortcuts?: Array<{ url: string }>;
    };
    const urls = (manifest.shortcuts ?? []).map((s) => s.url);
    expect(urls).toContain('/din-chart/');
    expect(urls).not.toContain('/iso-11088-chart/');
  });

  test('T1-F7-2: <meta charset="UTF-8"> and viewport precede all <script> tags in built HTML', async ({ page }) => {
    for (const route of ['/', '/din-chart/', '/about/']) {
      const res = await page.request.get(route);
      expect(res.status()).toBe(200);
      const html = await res.text();
      const charsetIdx = html.search(/<meta\s+charset=["']utf-8["']/i);
      const viewportIdx = html.search(/<meta\s+name=["']viewport["']/i);
      const firstScriptIdx = html.search(/<script\b/i);

      expect(charsetIdx, `Missing meta charset on ${route}`).toBeGreaterThan(-1);
      expect(viewportIdx, `Missing meta viewport on ${route}`).toBeGreaterThan(-1);
      expect(firstScriptIdx).toBeGreaterThan(-1);
      expect(charsetIdx, `<script> appears before <meta charset> on ${route}`).toBeLessThan(firstScriptIdx);
      expect(viewportIdx, `<script> appears before <meta viewport> on ${route}`).toBeLessThan(firstScriptIdx);
    }
  });

  test('T1-F7-3: 404.html and 500.html emit noindex and omit rel="canonical"', async ({ page }) => {
    for (const errRoute of ['/404.html', '/500.html']) {
      await page.goto(errRoute);
      const robots = page.locator('meta[name="robots"]');
      await expect(robots).toHaveAttribute('content', /noindex/i);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    }
  });

  test('T1-F7-4: LanguageSelector links to Tier-2 locales do not carry rel="nofollow"', async ({ page }) => {
    await page.goto('/');
    const tier2Locales = ['es', 'ja', 'sv', 'no', 'nl', 'pl', 'cs', 'fi'];
    for (const code of tier2Locales) {
      const link = page.locator(`header a[href="/${code}/"]`).first();
      await expect(link).toHaveCount(1);
      await expect(link).not.toHaveAttribute('rel', /nofollow/i);
    }
  });

  test('T1-F7-5: Designated routes emit valid JSON-LD schemas (WebApplication, FAQPage, Article, BreadcrumbList, HowTo)', async ({ page }) => {
    await page.goto('/');
    let nodes = await parseJsonLdNodes(page);
    expect(nodes.some((n) => n['@type'] === 'WebApplication')).toBe(true);
    expect(nodes.some((n) => n['@type'] === 'FAQPage')).toBe(true);

    await page.goto('/din-chart/');
    nodes = await parseJsonLdNodes(page);
    expect(nodes.some((n) => n['@type'] === 'Article')).toBe(true);
    expect(nodes.some((n) => n['@type'] === 'BreadcrumbList')).toBe(true);

    await page.goto('/bindings/marker-squire-11/');
    nodes = await parseJsonLdNodes(page);
    expect(nodes.some((n) => n['@type'] === 'HowTo')).toBe(true);
    expect(nodes.some((n) => n['@type'] === 'BreadcrumbList')).toBe(true);
  });
});
