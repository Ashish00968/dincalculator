import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import { auditHtmlFile } from '../../scripts/generate-locale-audit.mjs';
import { oracleMetric } from './helpers/din-oracle';
import {
  REPO_ROOT,
  checkContrastOnLocator,
  expectNoSeriousAxeViolations,
  fillMetricProfile,
  mockWeb3Forms,
  parseJsonLdNodes,
  preDismissConsent,
  setBslMm,
  setTheme,
  waitForSettledDin,
} from './helpers/browser';

test.describe('Tier 2 — Boundary Value Analysis, Edge Cases & Error Handling (F1–F7)', () => {
  // =========================================================================
  // F1: Core DIN Calculator & Static Matrix Boundaries (7 tests)
  // =========================================================================

  test('T2-F1-1: <= 13 kg safety cap blocks age (<10) and Type III modifiers', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/');
    await fillMetricProfile(page, {
      weightKg: 13,
      heightCm: 95,
      age: 5,
      skierType: 'III',
      bslMm: 215,
    });
    const expected = oracleMetric(13, 95, 5, 'III', 215);
    expect(expected.adjustedCode).toBe('A');
    expect(expected.din).toBe(0.75);

    await waitForSettledDin(page, expected.din, expected.adjustedCode);
    await expect(page.locator('#calculator-result')).toContainText(/13 kg|29 lbs/i);
  });

  test('T2-F1-2: <= 17 kg blocks Type -I modifier (14–17 kg boundary)', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/');
    await fillMetricProfile(page, {
      weightKg: 15,
      heightCm: 105,
      age: 12,
      skierType: '-I',
      bslMm: 215,
    });
    const expected = oracleMetric(15, 105, 12, '-I', 215);
    expect(expected.adjustedCode).toBe('B');
    expect(expected.din).toBe(1.0);

    await waitForSettledDin(page, expected.din, expected.adjustedCode);
    await expect(page.locator('#calculator-result')).toContainText(/-I|17 kg/i);
  });

  test('T2-F1-3: >= 95 kg caps at Code M and /din-setting-by-weight/ omits fabricated > 107 kg row', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/');
    await fillMetricProfile(page, {
      weightKg: 120,
      heightCm: 195,
      age: 30,
      skierType: 'I',
      bslMm: 325,
    });
    const expected = oracleMetric(120, 195, 30, 'I', 325);
    expect(expected.adjustedCode).toBe('M');
    expect(expected.din).toBe(6.5);
    await waitForSettledDin(page, expected.din, expected.adjustedCode);

    // Check /din-setting-by-weight/ parity & absence of fabricated >107 kg / Code N/O weight row
    const res = await page.goto('/din-setting-by-weight/');
    expect(res?.status()).toBe(200);
    const tableText = await page.getByRole('table').first().innerText();
    expect(tableText).not.toContain('> 107 kg');
    expect(tableText).not.toContain('Code N / O');
    // Check 67-78 kg (Code K) Type III at 305 mm = Code M (7.00), not 7.50
    const codeKRow = page.getByRole('table').first().locator('tbody tr', { hasText: 'Code K' });
    await expect(codeKRow).toContainText(oracleMetric(73, 173, 30, 'III', 305).din.toFixed(2));
  });

  test('T2-F1-4: 200 mm and 400 mm BSL clamping with clamp notices', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/');

    // Min clamp: 180 mm -> 200 mm
    await fillMetricProfile(page, {
      weightKg: 23,
      heightCm: 120,
      age: 12,
      skierType: 'I',
      bslMm: 180,
    });
    const minExp = oracleMetric(23, 120, 12, 'I', 180);
    expect(minExp.din).toBe(2.0);
    await waitForSettledDin(page, minExp.din, minExp.adjustedCode);
    await expect(page.locator('#calculator-result')).toContainText('≤ 230 mm');
    await expect(page.locator('#calculator-result')).toContainText(/200\s*mm/);

    // Max clamp: 420 mm -> 400 mm
    await fillMetricProfile(page, {
      weightKg: 62,
      heightCm: 162,
      age: 30,
      skierType: 'I',
      bslMm: 420,
    });
    const maxExp = oracleMetric(62, 162, 30, 'I', 420);
    expect(maxExp.din).toBe(3.0);
    await waitForSettledDin(page, maxExp.din, maxExp.adjustedCode);
    await expect(page.locator('#calculator-result')).toContainText('≥ 351 mm');
    await expect(page.locator('#calculator-result')).toContainText(/400\s*mm/);
  });

  test('T2-F1-5: Height/weight conflict resolves to safer (lower index) code in both directions', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/');

    // Tall & light: 45 kg (H) vs 185 cm (L) -> picks H
    await fillMetricProfile(page, {
      weightKg: 45,
      heightCm: 185,
      age: 30,
      skierType: 'I',
      bslMm: 295,
    });
    const expA = oracleMetric(45, 185, 30, 'I', 295);
    expect(expA.baselineCode).toBe('H');
    expect(expA.din).toBe(3.0);
    await waitForSettledDin(page, expA.din, expA.adjustedCode);

    // Short & heavy: 85 kg (L) vs 155 cm (I) -> picks I
    await fillMetricProfile(page, {
      weightKg: 85,
      heightCm: 155,
      age: 30,
      skierType: 'I',
      bslMm: 295,
    });
    const expB = oracleMetric(85, 155, 30, 'I', 295);
    expect(expB.baselineCode).toBe('I');
    expect(expB.din).toBe(3.5);
    await waitForSettledDin(page, expB.din, expB.adjustedCode);
  });

  test('T2-F1-6: Blank-cell horizontal fallback and /kids-din-chart/ ISO 11088 parity', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/');

    // 45 kg (H), 148 cm (H), Type I, 240 mm (col 1 is null -> snaps right to 3.50)
    await fillMetricProfile(page, {
      weightKg: 45,
      heightCm: 148,
      age: 30,
      skierType: 'I',
      bslMm: 240,
    });
    const expA = oracleMetric(45, 148, 30, 'I', 240);
    expect(expA.din).toBe(3.5);
    await waitForSettledDin(page, expA.din, expA.adjustedCode);

    // 100 kg (M), 195 cm (M), Type III+ (P), 360 mm (col 7 is null -> snaps left to 10.50)
    await fillMetricProfile(page, {
      weightKg: 100,
      heightCm: 195,
      age: 30,
      skierType: 'III+',
      bslMm: 360,
    });
    const expB = oracleMetric(100, 195, 30, 'III+', 360);
    expect(expB.din).toBe(10.5);
    await waitForSettledDin(page, expB.din, expB.adjustedCode);

    // Kids chart parity: Code H < 250 mm must be '—', not 4.50; Code H 251-270 must be 3.50
    await page.goto('/kids-din-chart/');
    const kidsTable = page.getByRole('table').first();
    const rowH = kidsTable.locator('tbody tr', { hasText: 'Code H' });
    await expect(rowH).toContainText('—');
    await expect(rowH).toContainText('3.50');
    await expect(rowH).not.toContainText('4.50');
  });

  test('T2-F1-7: Unit switching 165 lbs <-> 75 kg preserves DIN 6.50 and URL hash hydrates on mount', async ({ page }) => {
    await preDismissConsent(page);

    // Hash mount hydration check
    await page.goto('/#w=45&h=160&a=30&t=II&b=305&u=metric');
    await expect(page.locator('#calc-weight-input')).toHaveValue('45');
    await expect(page.locator('#calc-height-cm-input')).toBeVisible();
    const hashExp = oracleMetric(45, 160, 30, 'II', 305);
    await waitForSettledDin(page, hashExp.din, hashExp.adjustedCode);

    // Default 165 lbs -> switch to Metric -> converts to 75 kg (never 165 kg!)
    await page.goto('/');
    await waitForSettledDin(page, 6.5, 'L');
    const metricBtn = page
      .getByRole('radio', { name: /Metric|kg,\s*cm/i })
      .or(page.getByRole('button', { name: /Metric|kg,\s*cm/i }))
      .first();
    await metricBtn.click();
    await expect(page.locator('#calc-height-cm-input')).toBeVisible();

    const convertedWeight = Number(await page.locator('#calc-weight-input').inputValue());
    expect(convertedWeight).toBeGreaterThanOrEqual(74);
    expect(convertedWeight).toBeLessThanOrEqual(76);
    await waitForSettledDin(page, 6.5, 'L');
  });

  // =========================================================================
  // F2: Searchable Brand x Mondo BSL Lookup Boundaries (5 tests)
  // =========================================================================

  test('T2-F2-1: Non-existent boot brand/size search renders clean empty state with zero JS errors', async ({ page }) => {
    await preDismissConsent(page);
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/bsl-guide/');
    const searchInput = page.getByRole('searchbox').or(page.getByRole('textbox')).first();
    await searchInput.fill('ZZZZZ_NONEXISTENT');
    await expect(page.locator('main')).toContainText(/no matching|no results|0 results|not found|try another/i);

    await page.goto('/');
    await page.getByRole('button', { name: /BSL Finder|Estimate from Shoe Size/i }).first().click();
    const dialog = page.getByRole('dialog');
    const modalInput = dialog.getByRole('textbox').or(dialog.getByRole('searchbox')).first();
    await modalInput.fill('ZZZZZ_NONEXISTENT');
    await expect(dialog).toContainText(/no matching|no results|0|not found/i);
    expect(errors).toEqual([]);
  });

  test('T2-F2-2: Exact Mondopoint boundaries (21.0 min, 31.5 max, 26.5 multi-brand variance)', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/bsl-guide/');
    const searchInput = page.getByRole('searchbox').or(page.getByRole('textbox')).first();

    await searchInput.fill('21.0');
    await expect(page.locator('main')).toContainText(/25\d\s*mm/);

    await searchInput.fill('31.5');
    await expect(page.locator('main')).toContainText(/35\d\s*mm/);

    await searchInput.fill('26.5');
    await expect(page.locator('main')).toContainText(/30[0-8]\s*mm/);
  });

  test('T2-F2-3: Case-insensitive and partial brand queries match expected rows', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/bsl-guide/');
    const searchInput = page.getByRole('searchbox').or(page.getByRole('textbox')).first();
    const searchSection = searchInput.locator('xpath=ancestor::*[.//table or .//*[@role="table"]][1]');

    for (const [query, expectedBrand] of [
      ['salom', /Salomon/i],
      ['ATOMIC', /Atomic/i],
      ['dalbello', /Dalbello/i],
    ] as const) {
      await searchInput.fill(query);
      await expect(searchSection).toContainText(expectedBrand);
      await expect(searchSection.locator('tbody tr')).not.toHaveCount(0);
    }
  });

  test('T2-F2-4: Shell-break half-size equivalence (26.0 and 26.5 share shell length)', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/bsl-guide/');
    const searchInput = page.getByRole('searchbox').or(page.getByRole('textbox')).first();
    await searchInput.fill('26.0');
    await expect(page.locator('main')).toContainText(/26\.0|26\.5/);
    await expect(page.locator('main')).toContainText(/30[0-8]\s*mm/);
  });

  test('T2-F2-5: BslModal closes on Escape without mutating active BSL value', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/');
    await setBslMm(page, 315);
    await expect(page.locator('#calc-bsl-input')).toHaveValue('315');

    await page.getByRole('button', { name: /BSL Finder|Estimate from Shoe Size/i }).first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(page.locator('#calc-bsl-input')).toHaveValue('315');
  });

  // =========================================================================
  // F3: Boot-Binding Compatibility & BindingChecker Boundaries (5 tests)
  // =========================================================================

  test('T2-F3-1: Junior Type C Alpine (ISO 5355 C) hazard in adult binding vs safe in junior binding', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/gripwalk-vs-alpine-vs-wtr/');
    const selects = page.locator('main select');
    const bootSelect = selects.nth(0);
    const bindingSelect = selects.nth(1);

    const juniorAlpineVal = await bootSelect.locator('option', { hasText: /5355\s*C|Junior.*Alpine/i }).first().getAttribute('value');
    expect(juniorAlpineVal).toBeTruthy();

    await bootSelect.selectOption(juniorAlpineVal!);
    await bindingSelect.selectOption('alpine_only');
    await expect(page.locator('main')).toContainText(/Hazard|Incompatible|Do Not Ski|Junior/i);

    const juniorBindingVal = await bindingSelect.locator('option', { hasText: /Junior|Type\s*C/i }).first().getAttribute('value');
    expect(juniorBindingVal).toBeTruthy();
    await bindingSelect.selectOption(juniorBindingVal!);
    await expect(page.locator('main')).toContainText(/Compatible|Safe/i);
  });

  test('T2-F3-2: Junior GripWalk (GW Junior ISO 23223 C) compatibility matrix checks', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/gripwalk-vs-alpine-vs-wtr/');
    const selects = page.locator('main select');
    const bootSelect = selects.nth(0);
    const bindingSelect = selects.nth(1);

    const gwJuniorVal = await bootSelect.locator('option', { hasText: /23223\s*C|GW Junior|GripWalk Junior/i }).first().getAttribute('value');
    expect(gwJuniorVal).toBeTruthy();

    await bootSelect.selectOption(gwJuniorVal!);
    await bindingSelect.selectOption('alpine_only');
    await expect(page.locator('main')).toContainText(/Hazard|Incompatible|Do Not Ski/i);

    const juniorGwBindingVal = await bindingSelect.locator('option', { hasText: /Junior|GW Junior/i }).first().getAttribute('value');
    expect(juniorGwBindingVal).toBeTruthy();
    await bindingSelect.selectOption(juniorGwBindingVal!);
    await expect(page.locator('main')).toContainText(/Compatible|Safe/i);
  });

  test('T2-F3-3: Touring (ISO 9523) boot across GripWalk, MNC/ID, and Pin Tech bindings', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/gripwalk-vs-alpine-vs-wtr/');
    const selects = page.locator('main select');
    const bootSelect = selects.nth(0);
    const bindingSelect = selects.nth(1);

    await bootSelect.selectOption('touring');

    await bindingSelect.selectOption('gripwalk');
    await expect(page.locator('main')).toContainText(/Incompatible|NOT certified/i);

    await bindingSelect.selectOption('mnc_id');
    await expect(page.locator('main')).toContainText(/Compatible with MNC|Workshop|ASTM F1063/i);

    await bindingSelect.selectOption('pin_tech');
    await expect(page.locator('main')).toContainText(/Native Touring Match|100% Compatible/i);
  });

  test('T2-F3-4: BindingChecker flags below dinMin and above dinMax as incompatible', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/');

    // Below min: DIN 1.50 on Marker Jester 16 ID (6.0-16.0)
    await fillMetricProfile(page, {
      weightKg: 20,
      heightCm: 115,
      age: 11,
      skierType: 'I',
      bslMm: 225,
    });
    await waitForSettledDin(page, 1.5, 'C');
    await page.locator('#binding-model-select').selectOption('Marker Jester 16 ID');
    await expect(page.locator('#calculator-result')).toContainText(/BELOW/i);

    // Above max: DIN 12.00 on Marker Squire 11 (3.0-11.0)
    await fillMetricProfile(page, {
      weightKg: 100,
      heightCm: 195,
      age: 30,
      skierType: 'III+',
      bslMm: 305,
    });
    await waitForSettledDin(page, 12.0, 'P');
    await page.locator('#binding-model-select').selectOption('Marker Squire 11');
    await expect(page.locator('#calculator-result')).toContainText(/EXCEEDS/i);
  });

  test('T2-F3-5: BindingChecker outer-20% boundary flags marginal spring tension warning', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/');

    // DIN 3.00 on Marker Squire 11 (3.0 - 11.0, lower 20% < 4.6) -> marginal
    await fillMetricProfile(page, {
      weightKg: 45,
      heightCm: 148,
      age: 30,
      skierType: 'I',
      bslMm: 285,
    });
    await waitForSettledDin(page, 3.0, 'H');
    await page.locator('#binding-model-select').selectOption('Marker Squire 11');
    await expect(page.locator('#calculator-result')).toContainText(/near the edge|marginal|within range/i);
    await expect(page.locator('#calculator-result')).not.toContainText(/Optimal match/i);
  });

  // =========================================================================
  // F4: Binding Adjustment Guides Edge Cases (5 tests)
  // =========================================================================

  test('T2-F4-1: Binding guide routes preserve trailingSlash: always in dist and canonical tags', async ({ page }) => {
    const slugs = [
      '/binding-adjustment-guides/',
      '/bindings/marker-squire-11/',
      '/bindings/salomon-strive-warden/',
      '/bindings/look-pivot/',
      '/bindings/tyrolia-attack/',
    ];

    for (const slug of slugs) {
      const distFile = path.join(REPO_ROOT, 'dist', slug.replace(/^\/|\/$/g, ''), 'index.html');
      expect(fs.existsSync(distFile), `Missing built file: ${distFile}`).toBe(true);

      await page.goto(slug);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://dincalculatorpro.com${slug}`
      );
    }
  });

  test('T2-F4-2: Safety disclaimer and calibrated torque bench warning present on every /bindings/*/ guide', async ({ page }) => {
    const guides = [
      '/bindings/marker-squire-11/',
      '/bindings/salomon-strive-warden/',
      '/bindings/look-pivot/',
      '/bindings/tyrolia-attack/',
    ];
    for (const slug of guides) {
      await page.goto(slug);
      await expect(page.locator('main')).toContainText(/ISO 11088/i);
      await expect(page.locator('main')).toContainText(/ASTM F1063|certified|technician|torque/i);
    }
  });

  test('T2-F4-3: Model guides link back to / calculator and /binding-adjustment-guides/ hub', async ({ page }) => {
    const guides = [
      '/bindings/marker-squire-11/',
      '/bindings/salomon-strive-warden/',
      '/bindings/look-pivot/',
      '/bindings/tyrolia-attack/',
    ];
    for (const slug of guides) {
      await page.goto(slug);
      await expect(page.locator('main a[href="/binding-adjustment-guides/"]').first()).toBeVisible();
      await expect(page.locator('main a[href="/"]').first()).toBeVisible();
    }
  });

  test('T2-F4-4: /how-to-adjust-ski-bindings/ TOC anchor jump clears sticky header without overlap', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/how-to-adjust-ski-bindings/');

    const tocLink = page.locator('a[href="#diy-mistakes"]:visible').first();
    await expect(tocLink).toBeVisible();
    await tocLink.click();

    await expect.poll(async () => {
      return page.evaluate(() => {
        const header = document.querySelector('header');
        const target = document.getElementById('diy-mistakes');
        if (!header || !target) return -999;
        return target.getBoundingClientRect().top - header.getBoundingClientRect().bottom;
      });
    }).toBeGreaterThanOrEqual(-4);
  });

  test('T2-F4-5: Binding guides have zero undefined, TODO, or broken internal links', async ({ page }) => {
    const guides = [
      '/binding-adjustment-guides/',
      '/bindings/marker-squire-11/',
      '/bindings/salomon-strive-warden/',
      '/bindings/look-pivot/',
      '/bindings/tyrolia-attack/',
    ];
    for (const slug of guides) {
      await page.goto(slug);
      const bodyText = await page.locator('main').innerText();
      expect(bodyText).not.toMatch(/\bundefined\b|TODO/);

      const internalHrefs = await page.locator('main a[href^="/"]').evaluateAll((els) =>
        Array.from(new Set(els.map((el) => (el.getAttribute('href') || '').split('#')[0])))
      );
      for (const href of internalHrefs) {
        if (!href) continue;
        const r = await page.request.get(href);
        expect(r.status(), `Broken link ${href} on ${slug}`).toBe(200);
      }
    }
  });

  // =========================================================================
  // F5: Embed Widget & CSP Boundaries (5 tests)
  // =========================================================================

  test('T2-F5-1: /embed/ handles invalid query parameters gracefully with zero page errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));

    const res = await page.goto('/embed/?theme=invalid&units=bogus&lang=xx&compact=9');
    expect(res?.status()).toBe(200);
    await waitForSettledDin(page, 6.5, 'L');
    expect(errors).toEqual([]);
  });

  test('T2-F5-2: /embed/?compact=0 exposes full tools while default compact=1 hides MatrixTable', async ({ page }) => {
    await page.goto('/embed/');
    await waitForSettledDin(page, 6.5, 'L');
    await expect(page.getByRole('table').filter({ hasText: 'Code A' })).toHaveCount(0);

    await page.goto('/embed/?compact=0');
    await waitForSettledDin(page, 6.5, 'L');
    await expect(page.getByRole('table').filter({ hasText: 'Code A' })).toHaveCount(1);
  });

  test('T2-F5-3: /embed/ emits updated din-calc-resize when Calculation Trace accordion toggles', async ({ page }) => {
    await page.goto('/embed-guide/');
    const heights = await page.evaluate(() => {
      return new Promise<number[]>((resolve, reject) => {
        const collected: number[] = [];
        const iframe = document.createElement('iframe');
        iframe.src = '/embed/?compact=1';
        iframe.style.width = '600px';
        iframe.style.height = '600px';

        const timeout = setTimeout(() => reject(new Error(`Only got ${collected.length} resize events`)), 10_000);
        window.addEventListener('message', (event) => {
          if (event.data && event.data.type === 'din-calc-resize') {
            collected.push(Number(event.data.height));
            if (collected.length === 1) {
              setTimeout(() => {
                const btn = iframe.contentDocument?.querySelector('button[aria-controls="din-calc-trace-details"]') as HTMLButtonElement | null;
                btn?.click();
              }, 250);
            } else if (collected.length >= 2 && collected[collected.length - 1] !== collected[0]) {
              clearTimeout(timeout);
              resolve(collected);
            }
          }
        });
        document.body.appendChild(iframe);
      });
    });

    expect(heights.length).toBeGreaterThanOrEqual(2);
    expect(heights[heights.length - 1]).not.toBe(heights[0]);
  });

  test('T2-F5-4: /embed-guide/ configurator updates snippet src and copy button copies iframe HTML', async ({ page, context }) => {
    await preDismissConsent(page);
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/embed-guide/');

    // Change theme or units via configurator controls
    const lightBtn = page.getByRole('button', { name: /light/i }).first();
    if (await lightBtn.isVisible()) {
      await lightBtn.click();
    }
    const metricBtn = page.getByRole('button', { name: /metric/i }).first();
    if (await metricBtn.isVisible()) {
      await metricBtn.click();
    }

    const codeBlock = page.locator('pre').first();
    await expect(codeBlock).toContainText('/embed/');

    const copyBtn = page.getByRole('button', { name: /copy/i }).first();
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();

    const copiedText = await page.evaluate(() => navigator.clipboard.readText());
    expect(copiedText).toContain('<iframe');
    expect(copiedText).toContain('/embed/');
  });

  test('T2-F5-5: Non-embed global /* block in public/_headers retains X-Frame-Options: DENY and frame-ancestors none', async () => {
    const content = fs.readFileSync(path.join(REPO_ROOT, 'public/_headers'), 'utf8');
    const globalBlock = content.split('/embed/*')[0];
    expect(globalBlock).toContain('X-Frame-Options: DENY');
    expect(globalBlock).toContain("frame-ancestors 'none'");
  });

  // =========================================================================
  // F6: Blog & Trust Pages Edge Cases (5 tests)
  // =========================================================================

  test('T2-F6-1: Contact form rejects empty/invalid email via native validation with 0 POST requests', async ({ page }) => {
    await preDismissConsent(page);
    const tracker = await mockWeb3Forms(page, 200);
    await page.goto('/contact/');

    // Empty submit
    await page.locator('#submit-btn').click();
    expect(tracker.getRequests()).toHaveLength(0);
    await expect(page.locator('#contact-form')).toBeVisible();

    // Invalid email
    await page.locator('#contact-name').fill('Alex');
    await page.locator('#contact-email').fill('not-an-email');
    await page.locator('#contact-message').fill('Hello');
    await page.locator('#submit-btn').click();
    expect(tracker.getRequests()).toHaveLength(0);
    await expect(page.locator('#form-success')).toBeHidden();
  });

  test('T2-F6-2: Contact form shows #form-error and re-enables submit button on Web3Forms 500 error', async ({ page }) => {
    await preDismissConsent(page);
    await mockWeb3Forms(page, 500);
    await page.goto('/contact/');

    await page.locator('#contact-name').fill('Alex');
    await page.locator('#contact-email').fill('alex@example.com');
    await page.locator('#contact-message').fill('Testing 500 error recovery');
    await page.locator('#submit-btn').click();

    await expect(page.locator('#form-error')).toBeVisible();
    await expect(page.locator('#submit-btn')).toBeEnabled();
  });

  test('T2-F6-3: Skier Type Quiz boundary scores (-I, I, III+) and Retake reset', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/skier-type-quiz/');

    // All first options (-1, -1, -1, 0, -1 = -4 -> -I)
    for (let s = 0; s < 5; s++) {
      await page.locator('main button').first().click();
    }
    await expect(page.locator('main')).toContainText('Type -I');
    await expect(page.locator('main a[href="/#t=-I"]')).toBeVisible();

    // Retake resets to Question 1 of 5
    await page.getByRole('button', { name: /Retake Quiz/i }).click();
    await expect(page.locator('main')).toContainText('Question 1 of 5');

    // All last options (+2 each = +10 -> III+)
    for (let s = 0; s < 5; s++) {
      const opts = page.locator('main button');
      await opts.nth((await opts.count()) - 1).click();
    }
    await expect(page.locator('main')).toContainText('Type III+');
    await expect(page.locator('main a[href="/#t=III+"]')).toBeVisible();
  });

  test('T2-F6-4: Localized /de/, /fr/, /it/ privacy & terms pages render translated headings without Invalid Date', async ({ page }) => {
    await preDismissConsent(page);
    const routes = [
      { url: '/de/privacy/', h1: /Datenschutz/i },
      { url: '/fr/privacy/', h1: /Confidentialité/i },
      { url: '/it/privacy/', h1: /Privacy/i },
      { url: '/de/terms/', h1: /Allgemeine Geschäftsbedingungen|Nutzungsbedingungen/i },
      { url: '/fr/terms/', h1: /Conditions/i },
      { url: '/it/terms/', h1: /Termini/i },
    ];
    for (const r of routes) {
      const res = await page.goto(r.url);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveText(r.h1);
      const text = await page.locator('main').innerText();
      expect(text).not.toContain('Invalid Date');
    }
  });

  test('T2-F6-5: Every blog article emits a publication date and breadcrumb JSON-LD', async ({ page }) => {
    await preDismissConsent(page);
    await page.goto('/blog/');
    const blogHrefs = await page
      .locator('main a[href^="/blog/"], main a[href^="/fr/blog/"]')
      .evaluateAll((els) =>
        Array.from(new Set(els.map((e) => e.getAttribute('href') || '')))
          .filter((href) => href !== '/blog/')
      );
    expect(blogHrefs.length).toBeGreaterThanOrEqual(9);

    for (const href of blogHrefs) {
      await page.goto(href);
      const nodes = await parseJsonLdNodes(page);
      const article = nodes.find((n) => n['@type'] === 'Article' || n['@type'] === 'BlogPosting');
      expect(article, `Missing Article JSON-LD on ${href}`).toBeTruthy();
      expect(typeof article?.datePublished).toBe('string');
      expect(nodes.some((n) => n['@type'] === 'BreadcrumbList')).toBe(true);
    }
  });

  // =========================================================================
  // F7: Privacy Consent, Nav A11y, Contrast & Locale Gates (5 tests)
  // =========================================================================

  test('T2-F7-1: ConsentBanner first-visit blocks GA4 and Reject persists zero cookies', async ({ page }) => {
    const gaRequests: string[] = [];
    page.on('request', (req) => {
      if (req.url().includes('googletagmanager.com')) {
        gaRequests.push(req.url());
      }
    });

    await page.goto('/');
    const banner = page.locator('#din-consent-banner');
    await expect(banner).toBeVisible();
    expect(gaRequests).toHaveLength(0);

    await page.locator('#consent-reject-btn').click();
    await expect(banner).toBeHidden();
    expect(gaRequests).toHaveLength(0);

    const stored = await page.evaluate(() => localStorage.getItem('din_consent'));
    expect(stored).toBe('rejected');
    const cookies = await page.context().cookies();
    expect(cookies.filter((c) => c.name.startsWith('_ga'))).toHaveLength(0);
  });

  test('T2-F7-2: ConsentBanner Accept loads GA4, footer button re-opens banner, and Escape closes it', async ({ page }) => {
    const gaRequests: string[] = [];
    await page.route('https://www.googletagmanager.com/**', async (route) => {
      gaRequests.push(route.request().url());
      await route.fulfill({ status: 200, contentType: 'application/javascript', body: '// mocked gtag' });
    });

    await page.goto('/');
    await expect(page.locator('#din-consent-banner')).toBeVisible();
    await page.locator('#consent-accept-btn').click();

    await expect(page.locator('#din-consent-banner')).toBeHidden();
    await expect.poll(() => gaRequests.length).toBeGreaterThan(0);

    await page.locator('#open-cookie-settings').click();
    await expect(page.locator('#din-consent-banner')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#din-consent-banner')).toBeHidden();
  });

  test('T2-F7-3: Mobile menu and LanguageSelector support aria-expanded and Escape key close', async ({ page }) => {
    await preDismissConsent(page);

    // Desktop LanguageSelector keyboard accessibility
    await page.goto('/');
    const langBtn = page.locator('header button[aria-label*="Language" i]').first();
    await expect(langBtn).toHaveAttribute('aria-expanded', 'false');
    await langBtn.click();
    await expect(langBtn).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(langBtn).toHaveAttribute('aria-expanded', 'false');

    // Mobile menu button keyboard accessibility
    await page.setViewportSize({ width: 375, height: 812 });
    const mobileBtn = page.locator('#mobile-menu-btn');
    await expect(mobileBtn).toBeVisible();
    await expect(mobileBtn).toHaveAttribute('aria-expanded', 'false');
    await mobileBtn.click();
    await expect(mobileBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#mobile-menu')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(mobileBtn).toHaveAttribute('aria-expanded', 'false');
  });

  test('T2-F7-4: WCAG AA contrast and axe-core audit pass across Dark & Light themes on core routes', async ({ page }) => {
    await preDismissConsent(page);

    for (const route of ['/', '/din-chart/', '/bindings/marker-squire-11/']) {
      await page.goto(route);
      for (const theme of ['dark', 'light'] as const) {
        await setTheme(page, theme);
        await expectNoSeriousAxeViolations(page, `${route} (${theme})`);

        // Check primary CTA button contrast on home page (Print Sheet)
        if (route === '/') {
          const printBtn = page.getByRole('button', { name: /Print Sheet/i });
          await checkContrastOnLocator(printBtn, 4.5);
        }
      }
    }
  });

  test('T2-F7-5: Tier-1 locales (de, fr, it) pass >= 95% audit, hreflang is reciprocal, and Tier-2 excluded from sitemap', async ({ page }) => {
    const distDir = path.join(REPO_ROOT, 'dist');
    for (const locale of ['de', 'fr', 'it']) {
      const indexHtml = path.join(distDir, locale, 'index.html');
      expect(fs.existsSync(indexHtml), `Missing ${indexHtml}`).toBe(true);
      const record = auditHtmlFile(indexHtml, distDir);
      expect(record.pctTarget, `${locale} home translation % too low: ${record.pctTarget}`).toBeGreaterThanOrEqual(95);
      expect(record.translatedH1).toBe('yes');
    }

    // Hreflang reciprocity on /de/
    await page.goto('/de/');
    for (const hreflang of ['en', 'de', 'fr', 'it', 'x-default']) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`)).toHaveCount(1);
    }

    // Tier-2 locales excluded from sitemap-0.xml
    const sitemapRes = await page.request.get('/sitemap-0.xml');
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    for (const tier2 of ['es', 'ja', 'sv', 'no', 'nl', 'pl', 'cs', 'fi']) {
      expect(sitemapXml).not.toContain(`https://dincalculatorpro.com/${tier2}/`);
    }
  });
});
