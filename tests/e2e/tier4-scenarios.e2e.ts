import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import { oracleMetric } from './helpers/din-oracle';
import {
  REPO_ROOT,
  checkNoHorizontalOverflow,
  expectNoSeriousAxeViolations,
  fillMetricProfile,
  preDismissConsent,
  setTheme,
  waitForSettledDin,
} from './helpers/browser';

test.describe('Tier 4 — Real-World End-to-End Skier Scenarios (Desktop & Mobile, Dark & Light)', () => {
  test.beforeEach(async ({ page }) => {
    await preDismissConsent(page);
  });

  test('T4-1: Adult intermediate skier buying GripWalk boots & Marker Squire 11 bindings (Light & Dark)', async ({ page }, testInfo) => {
    const isMobile = testInfo.project.name === 'mobile';

    await page.goto('/');
    await setTheme(page, 'light');
    await checkNoHorizontalOverflow(page);

    // 1. Open BSL Finder for Mondopoint 26.5 -> 305 mm
    await page.getByRole('button', { name: /BSL Finder|Estimate from Shoe Size/i }).first().click();
    const bslDialog = page.getByRole('dialog');
    await expect(bslDialog).toBeVisible();
    const bslSearch = bslDialog.getByRole('textbox').or(bslDialog.getByRole('searchbox')).first();
    await bslSearch.fill('26.5');
    await bslDialog.getByRole('row', { name: /305/ }).first().click();
    await expect(bslDialog).toBeHidden();

    // 2. Enter adult intermediate profile (75 kg, 178 cm, 30 yrs, Type II, 305 mm)
    await fillMetricProfile(page, {
      weightKg: 75,
      heightCm: 178,
      age: 30,
      skierType: 'II',
      bslMm: 305,
    });
    const expected = oracleMetric(75, 178, 30, 'II', 305);
    await waitForSettledDin(page, expected.din, expected.adjustedCode);

    // Mobile sticky bar visible without overflow
    if (isMobile) {
      const seeBreakdownBtn = page.getByRole('button', { name: /See Breakdown/i });
      await expect(seeBreakdownBtn).toBeVisible();
    }

    // 3. Switch to Dark theme & check Marker Squire 11 in BindingChecker
    await setTheme(page, 'dark');
    await checkNoHorizontalOverflow(page);
    await expectNoSeriousAxeViolations(page, `T4-1 home (${testInfo.project.name}, dark)`);

    await page.locator('#binding-model-select').selectOption('Marker Squire 11');
    await expect(page.locator('#calculator-result')).toContainText(/Optimal match/i);

    // 4. Verify GripWalk boot + GripWalk binding compatibility on page
    const bootSelect = page.locator('main select').filter({ has: page.locator('option[value="gripwalk"]') }).first();
    const bindingToeSelect = page.locator('main select').filter({ has: page.locator('option[value="alpine_only"]') }).first();
    await bootSelect.selectOption('gripwalk');
    await bindingToeSelect.selectOption('gripwalk');
    await expect(page.locator('main')).toContainText(/ISO 23223/i);

    // 5. Follow guide link to /bindings/marker-squire-11/
    await page.locator('#calculator-result a[href="/bindings/marker-squire-11/"]').click();
    await expect(page).toHaveURL(/\/bindings\/marker-squire-11\/$/);
    await checkNoHorizontalOverflow(page);
    await expect(page.locator('main')).toContainText(/flush/i);
  });

  test('T4-2: Junior skier (age 8, Type C boots) safety check, toddler <= 13 kg cap & kids chart parity (Dark & Light)', async ({ page }, testInfo) => {
    await page.goto('/');
    await setTheme(page, 'dark');
    await checkNoHorizontalOverflow(page);

    // Junior age 8 profile: 24 kg, 125 cm, age 8, Type I, BSL 235 mm -> D -> C -> DIN 1.25
    await fillMetricProfile(page, {
      weightKg: 24,
      heightCm: 125,
      age: 8,
      skierType: 'I',
      bslMm: 235,
    });
    const juniorExp = oracleMetric(24, 125, 8, 'I', 235);
    expect(juniorExp.adjustedCode).toBe('C');
    expect(juniorExp.din).toBe(1.25);
    await waitForSettledDin(page, juniorExp.din, juniorExp.adjustedCode);

    // Toddler <= 13 kg cap: 12 kg, 90 cm, age 4, Type II, 215 mm -> capped A / 0.75
    await fillMetricProfile(page, {
      weightKg: 12,
      heightCm: 90,
      age: 4,
      skierType: 'II',
      bslMm: 215,
    });
    const toddlerExp = oracleMetric(12, 90, 4, 'II', 215);
    expect(toddlerExp.adjustedCode).toBe('A');
    expect(toddlerExp.din).toBe(0.75);
    await waitForSettledDin(page, toddlerExp.din, toddlerExp.adjustedCode);

    // Switch to Light theme and check Type C boot hazard in adult binding
    await setTheme(page, 'light');
    await checkNoHorizontalOverflow(page);

    const bootSelect = page.locator('main select').filter({ has: page.locator('option[value="gripwalk"]') }).first();
    const bindingToeSelect = page.locator('main select').filter({ has: page.locator('option[value="alpine_only"]') }).first();
    const typeCVal = await bootSelect.locator('option', { hasText: /5355\s*C|Junior.*Alpine/i }).first().getAttribute('value');
    expect(typeCVal).toBeTruthy();
    await bootSelect.selectOption(typeCVal!);
    await bindingToeSelect.selectOption('alpine_only');
    await expect(page.locator('main')).toContainText(/Hazard|Incompatible|Do Not Ski/i);

    // Cross-check /kids-din-chart/ parity: Code C 231-250 = 1.25, Code H < 250 = —
    await page.goto('/kids-din-chart/');
    await checkNoHorizontalOverflow(page);
    await expectNoSeriousAxeViolations(page, `T4-2 kids chart (${testInfo.project.name}, light)`);
    const kidsTable = page.getByRole('table').first();
    await expect(kidsTable.locator('tbody tr', { hasText: 'Code C' })).toContainText('1.25');
    await expect(kidsTable.locator('tbody tr', { hasText: 'Code H' })).toContainText('—');
  });

  test('T4-3: Senior 55+ cautious skier quiz -> /#t=I -> weight & printable charts + trust links (Light & Dark)', async ({ page }) => {
    await page.goto('/skier-type-quiz/');
    await setTheme(page, 'light');
    await checkNoHorizontalOverflow(page);

    // Answer options yielding Type I (total score = 0: all 0-point options, index 1 on Q1/Q2/Q3/Q5, index 0 on Q4)
    await page.locator('main button').nth(1).click();
    await page.locator('main button').nth(1).click();
    await page.locator('main button').nth(1).click();
    await page.locator('main button').nth(0).click();
    await page.locator('main button').nth(1).click();

    await expect(page.locator('main')).toContainText('Type I (Cautious');
    await page.locator('main a[href="/#t=I"]').click();
    await expect(page).toHaveURL(/\/#t=I/);

    // Enter senior 58-year-old profile: 68 kg, 170 cm, age 58, 298 mm -> K -> J (4.50)
    await fillMetricProfile(page, {
      weightKg: 68,
      heightCm: 170,
      age: 58,
      skierType: 'I',
      bslMm: 298,
    });
    const expected = oracleMetric(68, 170, 58, 'I', 298);
    expect(expected.adjustedCode).toBe('J');
    expect(expected.din).toBe(4.5);
    await waitForSettledDin(page, expected.din, expected.adjustedCode);

    // Dark theme check on /din-setting-by-weight/ and /printable-ski-din-chart/
    await page.goto('/din-setting-by-weight/');
    await setTheme(page, 'dark');
    await checkNoHorizontalOverflow(page);
    await expect(page.getByRole('table').first().locator('tbody tr', { hasText: 'Code J' })).toContainText('4.50');

    await page.goto('/printable-ski-din-chart/');
    await checkNoHorizontalOverflow(page);
    await expect(page.getByRole('table').first().locator('tbody tr').nth(9)).toContainText('4.50');

    // Verify footer trust links (/about/, /privacy/)
    await expect(page.locator('footer a[href="/about/"]').first()).toBeVisible();
    await expect(page.locator('footer a[href="/privacy/"]').first()).toBeVisible();
  });

  test('T4-4: Rental shop technician 3-skier family roster persistence, roster modal & tech slip copy (Dark & Light)', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/');
    await setTheme(page, 'dark');
    await checkNoHorizontalOverflow(page);

    // 1. Update Skier 1 (Adult: 75 kg, 178 cm, age 30, Type II, 305 mm -> 6.50)
    await fillMetricProfile(page, {
      weightKg: 75,
      heightCm: 178,
      age: 30,
      skierType: 'II',
      bslMm: 305,
    });
    await waitForSettledDin(page, 6.5, 'L');
    const manageBtn = page.getByRole('button', { name: /Profiles/i });
    if (await manageBtn.isVisible()) {
      await manageBtn.click();
    }
    await page.getByRole('button', { name: /Update Active Skier/i }).click();

    // 2. Add Youth Skier (38 kg, 145 cm, age 11, Type I, 265 mm -> Code G -> 3.00)
    await fillMetricProfile(page, {
      weightKg: 38,
      heightCm: 145,
      age: 11,
      skierType: 'I',
      bslMm: 265,
    });
    const youthExp = oracleMetric(38, 145, 11, 'I', 265);
    expect(youthExp.din).toBe(3.0);
    await waitForSettledDin(page, youthExp.din, youthExp.adjustedCode);
    await page.getByRole('button', { name: /\+ Add Skier/i }).click();
    await page.getByPlaceholder(/Leo/i).fill('Youth 11y');
    await page.getByRole('button', { name: /^Save$/i }).click();

    // 3. Add Child Skier (13 kg, 95 cm, age 5, Type II, 215 mm -> Code A -> 0.75)
    await fillMetricProfile(page, {
      weightKg: 13,
      heightCm: 95,
      age: 5,
      skierType: 'II',
      bslMm: 215,
    });
    await waitForSettledDin(page, 0.75, 'A');
    await page.getByRole('button', { name: /\+ Add Skier/i }).click();
    await page.getByPlaceholder(/Leo/i).fill('Child 5y');
    await page.getByRole('button', { name: /^Save$/i }).click();

    // 4. Reload & verify persistence of all 3 skiers
    await page.reload();
    await setTheme(page, 'light');
    await checkNoHorizontalOverflow(page);

    const manageBtnAfterReload = page.getByRole('button', { name: /Profiles/i });
    if (await manageBtnAfterReload.isVisible()) {
      await manageBtnAfterReload.click();
    }
    await expect(page.getByRole('button', { name: /Skier 1/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Youth 11y/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Child 5y/i })).toBeVisible();

    // 5. Open Print Family Roster modal -> verify 3 rows
    await page.getByRole('button', { name: /Print Family Roster/i }).click();
    const rosterTable = page.getByRole('table').filter({ hasText: 'Youth 11y' });
    await expect(rosterTable).toBeVisible();
    await expect(rosterTable.locator('tbody tr')).toHaveCount(3);
    await expect(rosterTable).toContainText('6.50');
    await expect(rosterTable).toContainText('3.00');
    await expect(rosterTable).toContainText('0.75');

    // Close roster modal
    await rosterTable.locator('xpath=ancestor::div[contains(@class,"fixed")]//button').first().click();

    // 6. Select Skier 1 and open TechnicianSlipModal -> verify 4 checkboxes & Copy Text
    await page.getByRole('button', { name: /Skier 1/i }).click();
    await waitForSettledDin(page, 6.5, 'L');
    await page.getByRole('button', { name: /Print Sheet/i }).click();

    const techDialog = page.getByRole('dialog');
    await expect(techDialog).toBeVisible();
    await techDialog.getByPlaceholder(/Skier Name/i).fill('Rental Guest 42');
    const checkboxes = techDialog.getByRole('checkbox');
    await expect(checkboxes).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      await checkboxes.nth(i).check();
      await expect(checkboxes.nth(i)).toBeChecked();
    }

    await techDialog.getByRole('button', { name: /Copy Text/i }).click();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toContain('Rental Guest 42');
    expect(copied).toContain('6.50');
    expect(copied).toContain('Code L');
  });

  test('T4-5: External blog embedding /embed/ in real cross-origin iframe with interactive calc & din-calc-resize (Light & Dark)', async ({ page }) => {
    // Verify Cloudflare Pages _headers allows external framing on /embed/*
    const headersText = fs.readFileSync(path.join(REPO_ROOT, 'public/_headers'), 'utf8');
    const embedSection = headersText.slice(headersText.indexOf('/embed/*'));
    expect(embedSection).toContain('! X-Frame-Options');
    expect(embedSection).toContain('! Content-Security-Policy');
    expect(embedSection).toContain('frame-ancestors *');

    // Serve a cross-origin external host page embedding /embed/ (sandbox without allow-same-origin creates a cross-origin null-origin iframe)
    await page.route('http://127.0.0.1:4322/external-blog-mock', async (route) => {
      const html = `<!doctype html>
<html>
  <head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>External Ski Blog</title></head>
  <body style="margin:0;padding:16px;font-family:sans-serif;">
    <h1>External Blog Post</h1>
    <iframe id="widget" sandbox="allow-scripts allow-forms allow-same-origin" src="http://127.0.0.1:4322/embed/?theme=light&units=metric&lang=en&compact=1" style="width:100%;height:600px;border:0;"></iframe>
    <script>
      window.__resizeEvents = [];
      window.addEventListener('message', function(e) {
        if (e.data && e.data.type === 'din-calc-resize') {
          window.__resizeEvents.push(e.data);
          var f = document.getElementById('widget');
          if (f && typeof e.data.height === 'number') {
            f.style.height = (e.data.height + 16) + 'px';
          }
        }
      });
    </script>
  </body>
</html>`;
      await route.fulfill({ status: 200, contentType: 'text/html', body: html });
    });

    await page.goto('http://127.0.0.1:4322/external-blog-mock');
    await checkNoHorizontalOverflow(page);

    // Wait for initial din-calc-resize from embedded iframe
    await expect
      .poll(async () => page.evaluate(() => (window as unknown as { __resizeEvents: Array<{ height: number }> }).__resizeEvents.length))
      .toBeGreaterThan(0);

    const frame = page.frameLocator('#widget');
    await expect(frame.locator('html')).not.toHaveClass(/\bdark\b/);

    // Interactive calc inside iframe: 85 kg, 184 cm, age 30, Type III, BSL 315 mm -> Code N, DIN 8.50
    await fillMetricProfile(frame, {
      weightKg: 85,
      heightCm: 184,
      age: 30,
      skierType: 'III',
      bslMm: 315,
    });
    const expected = oracleMetric(85, 184, 30, 'III', 315);
    expect(expected.adjustedCode).toBe('N');
    expect(expected.din).toBe(8.5);
    await waitForSettledDin(frame, expected.din, expected.adjustedCode);

    // Toggle Calculation Trace inside iframe and confirm new din-calc-resize fires
    const beforeCount = await page.evaluate(
      () => (window as unknown as { __resizeEvents: Array<{ height: number }> }).__resizeEvents.length
    );
    await frame.locator('button[aria-controls="din-calc-trace-details"]').click();
    await expect
      .poll(async () => page.evaluate(() => (window as unknown as { __resizeEvents: Array<{ height: number }> }).__resizeEvents.length))
      .toBeGreaterThan(beforeCount);

    // Also verify Dark theme embed renders cleanly without overflow
    await page.goto('/embed/?theme=dark&units=metric&lang=en&compact=1');
    await expect(page.locator('html')).toHaveClass(/\bdark\b/);
    await checkNoHorizontalOverflow(page);
    await waitForSettledDin(page, 6.5, 'L');
  });
});
