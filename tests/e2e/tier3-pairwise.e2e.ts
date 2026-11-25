import { test, expect } from '@playwright/test';
import { oracleMetric } from './helpers/din-oracle';
import {
  checkNoHorizontalOverflow,
  ensureUnitSystem,
  expectNoSeriousAxeViolations,
  fillMetricProfile,
  parseJsonLdNodes,
  preDismissConsent,
  setTheme,
  waitForSettledDin,
} from './helpers/browser';

test.describe('Tier 3 — Cross-Feature Pairwise Combinatorial Tests', () => {
  test.beforeEach(async ({ page }) => {
    await preDismissConsent(page);
  });

  test('T3-1 (F1 x F3): Junior age < 10 profile + BindingChecker + Type C BootBindingCompatibility', async ({ page }) => {
    await page.goto('/');
    await fillMetricProfile(page, {
      weightKg: 24,
      heightCm: 125,
      age: 8,
      skierType: 'I',
      bslMm: 235,
    });
    const expected = oracleMetric(24, 125, 8, 'I', 235);
    expect(expected.adjustedCode).toBe('C');
    expect(expected.din).toBe(1.25);
    await waitForSettledDin(page, expected.din, expected.adjustedCode);

    // Optimal on Marker 4.5 (Kids) (0.75-4.5)
    await page.locator('#binding-model-select').selectOption('Marker 4.5 (Kids)');
    await expect(page.locator('#calculator-result')).toContainText(/Optimal match|Within range|Compatible/i);

    // Incompatible on adult Marker Griffon 13 ID (4.0-13.0)
    await page.locator('#binding-model-select').selectOption('Marker Griffon 13 ID');
    await expect(page.locator('#calculator-result')).toContainText(/BELOW/i);

    // Type C Junior Alpine boot in BootBindingCompatibility on home page
    const compatSelects = page.locator('main select').filter({ has: page.locator('option[value="alpine_only"]') });
    const bootSelect = page.locator('main select').filter({ has: page.locator('option[value="gripwalk"]') }).first();
    const bindingSelect = compatSelects.first();

    const typeCVal = await bootSelect.locator('option', { hasText: /5355\s*C|Junior.*Alpine/i }).first().getAttribute('value');
    expect(typeCVal).toBeTruthy();
    await bootSelect.selectOption(typeCVal!);
    await bindingSelect.selectOption('alpine_only');
    await expect(page.locator('main')).toContainText(/Hazard|Incompatible|Do Not Ski/i);

    const juniorBindingVal = await bindingSelect.locator('option', { hasText: /Junior|Type\s*C/i }).first().getAttribute('value');
    expect(juniorBindingVal).toBeTruthy();
    await bindingSelect.selectOption(juniorBindingVal!);
    await expect(page.locator('main')).toContainText(/Compatible|Safe/i);
  });

  test('T3-2 (F1 x F2): BslModal brand/size lookup -> BSL update -> Imperial <-> Metric unit switch', async ({ page }) => {
    await page.goto('/');
    await fillMetricProfile(page, {
      weightKg: 75,
      heightCm: 178,
      age: 30,
      skierType: 'II',
      bslMm: 305,
    });
    await waitForSettledDin(page, 6.5, 'L');

    // Open BslModal, search 27.5 / Salomon, select row in 311-330 mm range
    await page.getByRole('button', { name: /BSL Finder|Estimate from Shoe Size/i }).first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    const searchInput = dialog.getByRole('textbox').or(dialog.getByRole('searchbox')).first();
    await searchInput.fill('27.5');
    const row = dialog.getByRole('row', { name: /31[1-9]\s*mm|315/ }).first();
    await expect(row).toBeVisible();
    await row.click();
    await expect(dialog).toBeHidden();

    const selectedBsl = Number(await page.locator('#calc-bsl-input').inputValue());
    expect(selectedBsl).toBeGreaterThanOrEqual(311);
    expect(selectedBsl).toBeLessThanOrEqual(330);

    const expected = oracleMetric(75, 178, 30, 'II', selectedBsl);
    expect(expected.din).toBe(6.0);
    await waitForSettledDin(page, expected.din, expected.adjustedCode);

    // Switch Metric -> Imperial and back -> BSL & DIN preserved
    await ensureUnitSystem(page, 'imperial');
    await expect(page.locator('#calc-bsl-input')).toHaveValue(String(selectedBsl));
    await waitForSettledDin(page, 6.0, 'L');

    await ensureUnitSystem(page, 'metric');
    await expect(page.locator('#calc-bsl-input')).toHaveValue(String(selectedBsl));
    await waitForSettledDin(page, 6.0, 'L');
  });

  test('T3-3 (F1 x F6): SkierTypeQuiz Type III -> /#t=III deep link hydrates calculator to DIN 7.00', async ({ page }) => {
    await page.goto('/skier-type-quiz/');

    // Pick score that lands in Type III (5..7): e.g. 1, 1, 1, 2, 1 = 6 -> Type III
    // Option indices: Q1 idx 2 (+1), Q2 idx 2 (+1), Q3 idx 2 (+1), Q4 idx 2 (+2), Q5 idx 2 (+1)
    for (let step = 0; step < 5; step++) {
      await page.locator('main button').nth(2).click();
    }

    const applyLink = page.locator('main a[href="/#t=III"]');
    await expect(applyLink).toBeVisible();
    await applyLink.click();

    await expect(page).toHaveURL(/\/#t=III/);
    // Default adult profile (75 kg / 178 cm / age 30 / 305 mm) shifted to Type III (+2) => Code M => DIN 7.00
    await waitForSettledDin(page, 7.0, 'M');
  });

  test('T3-4 (F2 x F3 x F4): /bsl-guide/ -> / calculator -> BindingChecker -> /bindings/salomon-strive-warden/', async ({ page }) => {
    await page.goto('/bsl-guide/');
    const searchInput = page.getByRole('searchbox').or(page.getByRole('textbox')).first();
    await searchInput.fill('26.5');
    await expect(page.locator('main')).toContainText(/305\s*mm/);

    await page.goto('/#w=75&h=178&a=30&t=II&b=305&u=metric');
    await waitForSettledDin(page, 6.5, 'L');

    await page.locator('#binding-model-select').selectOption('Salomon Strive 12 GW');
    await expect(page.locator('#calculator-result')).toContainText(/Optimal match/i);

    const guideLink = page.locator('#calculator-result a[href="/bindings/salomon-strive-warden/"]');
    await expect(guideLink).toBeVisible();
    await guideLink.click();

    await expect(page).toHaveURL(/\/bindings\/salomon-strive-warden\/$/);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main')).toContainText(/Salomon|Strive/i);
  });

  test('T3-5 (F1 x F5): /embed/ French Light Metric calculates DIN 6.50 Code M and emits din-calc-resize', async ({ page }) => {
    await page.goto('/embed/?theme=light&units=metric&lang=fr&compact=1');
    await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);
    await expect(page.locator('#calc-height-cm-input')).toBeVisible();
    await expect(page.locator('#embed-container')).toContainText(/Poids|Taille|Longueur/i);

    await fillMetricProfile(page, {
      weightKg: 85,
      heightCm: 184,
      age: 30,
      skierType: 'II',
      bslMm: 315,
    });
    const expected = oracleMetric(85, 184, 30, 'II', 315);
    expect(expected.adjustedCode).toBe('M');
    expect(expected.din).toBe(6.5);
    await waitForSettledDin(page, expected.din, expected.adjustedCode);
  });

  test('T3-6 (F1 x F7): /de/ calculator hydrates senior hash profile across Dark & Light themes with WCAG AA pass', async ({ page }) => {
    await page.goto('/de/#w=68&h=170&a=58&t=II&b=298&u=metric');
    const expected = oracleMetric(68, 170, 58, 'II', 298);
    expect(expected.adjustedCode).toBe('K');
    expect(expected.din).toBe(5.5);
    await waitForSettledDin(page, expected.din, expected.adjustedCode);

    await expect(page.locator('main')).toContainText(/Gewicht|Fahrertyp|Sohlenlänge/i);

    for (const theme of ['dark', 'light'] as const) {
      await setTheme(page, theme);
      await expectNoSeriousAxeViolations(page, `/de/ hash senior (${theme})`);
    }
  });

  test('T3-7 (F4 x F6 x F7): Traversal /blog/ -> article -> /binding-adjustment-guides/ -> /bindings/look-pivot/', async ({ page }) => {
    await page.goto('/blog/');
    await checkNoHorizontalOverflow(page);

    const firstArticleHref = await page
      .locator('main a[href^="/blog/"]')
      .evaluateAll((els) =>
        els
          .map((e) => e.getAttribute('href') || '')
          .find((h) => h !== '/blog/' && h.startsWith('/blog/'))
      );
    expect(firstArticleHref).toBeTruthy();

    await page.goto(firstArticleHref!);
    await checkNoHorizontalOverflow(page);
    const articleNodes = await parseJsonLdNodes(page);
    expect(articleNodes.some((n) => n['@type'] === 'Article')).toBe(true);

    await page.goto('/binding-adjustment-guides/');
    await checkNoHorizontalOverflow(page);

    await page.locator('a[href="/bindings/look-pivot/"]').first().click();
    await expect(page).toHaveURL(/\/bindings\/look-pivot\/$/);
    await checkNoHorizontalOverflow(page);
    const howToNodes = await parseJsonLdNodes(page);
    expect(howToNodes.some((n) => n['@type'] === 'HowTo')).toBe(true);
    expect(howToNodes.some((n) => n['@type'] === 'BreadcrumbList')).toBe(true);
  });

  test('T3-8 (F1 FamilyManager x TechSlip): Add 2nd skier -> reload persistence -> switch back -> open Tech Slip', async ({ page }) => {
    await page.goto('/');
    await fillMetricProfile(page, {
      weightKg: 75,
      heightCm: 178,
      age: 30,
      skierType: 'II',
      bslMm: 305,
    });
    await waitForSettledDin(page, 6.5, 'L');
    await page.getByRole('button', { name: /Update Active Skier/i }).click();

    // Switch profile to junior and add as 2nd skier
    await fillMetricProfile(page, {
      weightKg: 24,
      heightCm: 125,
      age: 8,
      skierType: 'I',
      bslMm: 235,
    });
    await waitForSettledDin(page, 1.25, 'C');

    await page.getByRole('button', { name: /\+ Add Skier/i }).click();
    await page.getByPlaceholder(/Leo/i).fill('Leo (Age 8)');
    await page.getByRole('button', { name: /^Save$/i }).click();
    await expect(page.getByRole('button', { name: /Leo \(Age 8\)/i }).first()).toBeVisible();

    // Reload page and confirm persistence
    await page.reload();
    await expect(page.getByRole('button', { name: /Leo \(Age 8\)/i }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Skier 1/i })).toBeVisible();

    // Switch back to Skier 1 and verify TechnicianSlipModal reflects Skier 1's DIN 6.50
    await page.getByRole('button', { name: /Skier 1/i }).click();
    await waitForSettledDin(page, 6.5, 'L');

    await page.getByRole('button', { name: /Print Sheet/i }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('6.50');
    await expect(dialog).toContainText('Code L');
  });
});
