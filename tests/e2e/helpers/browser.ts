import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, type FrameLocator, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import type { SkierTypeCode } from './din-oracle';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const REPO_ROOT = path.resolve(__dirname, '..', '..', '..');

export type RootScope = Page | FrameLocator;

export function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Pre-dismisses the privacy consent banner before page scripts run so overlays
 * do not obscure interactive controls in functional tests.
 */
export async function preDismissConsent(page: Page): Promise<void> {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('din_consent', 'rejected');
    } catch {
      // ignore storage restrictions
    }
  });
}

/**
 * Sets theme preference in localStorage before navigation so BaseLayout inline script
 * applies the desired root class without FOUC.
 */
export async function preSetTheme(page: Page, theme: 'dark' | 'light'): Promise<void> {
  await page.addInitScript((t) => {
    try {
      localStorage.setItem('theme', t);
    } catch {
      // ignore storage restrictions
    }
  }, theme);
}

/**
 * Switches the active document theme to 'dark' or 'light' using the UI ThemeToggle
 * when available (waiting for client:idle hydration), falling back to root class + storage.
 */
export async function setTheme(page: Page, theme: 'dark' | 'light'): Promise<void> {
  const html = page.locator('html');
  const isCurrentlyDark = await html.evaluate((el) => el.classList.contains('dark'));
  const wantDark = theme === 'dark';

  if (isCurrentlyDark !== wantDark) {
    const toggleBtn = page.getByRole('button', {
      name: /Switch to (light|dark) mode/i,
    });
    const isTogglePresent = await toggleBtn
      .waitFor({ state: 'visible', timeout: 3000 })
      .then(() => true)
      .catch(() => false);

    if (isTogglePresent) {
      await toggleBtn.click();
    } else {
      await page.evaluate((targetTheme) => {
        try {
          localStorage.setItem('theme', targetTheme);
        } catch {
          // ignore
        }
        if (targetTheme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }, theme);
    }
  }

  if (wantDark) {
    await expect(html).toHaveClass(/\bdark\b/);
  } else {
    await expect(html).not.toHaveClass(/\bdark\b/);
  }
  await page.waitForTimeout(250);
}

/**
 * Ensures the calculator is hydrated and switched to the requested unit system.
 */
export async function ensureUnitSystem(
  root: RootScope,
  unit: 'metric' | 'imperial'
): Promise<void> {
  const weightInput = root.locator('#calc-weight-input');
  await expect(weightInput).toBeVisible();

  const cmInput = root.locator('#calc-height-cm-input');
  const ftSelect = root.locator('#calc-height-ft-select');

  if (unit === 'metric') {
    if (!(await cmInput.isVisible())) {
      const metricBtn = root
        .getByRole('radio', { name: /Metric|kg,\s*cm|Metrisch|Métrique|Metrico/i })
        .or(root.getByRole('button', { name: /Metric|kg,\s*cm|Metrisch|Métrique|Metrico/i }))
        .first();
      await metricBtn.click();
      await expect(cmInput).toBeVisible();
    }
  } else {
    if (!(await ftSelect.isVisible())) {
      const imperialBtn = root
        .getByRole('radio', { name: /Imperial|lbs,\s*ft|Impérial|Imperiale/i })
        .or(root.getByRole('button', { name: /Imperial|lbs,\s*ft|Impérial|Imperiale/i }))
        .first();
      await imperialBtn.click();
      await expect(ftSelect).toBeVisible();
    }
  }
}

/**
 * Switches calculator mode to Advanced if needed (e.g. for -I, III+, or numeric BSL input).
 */
export async function ensureAdvancedMode(root: RootScope): Promise<void> {
  const advBtn = root
    .getByRole('button', { name: /^(?:.*\s)?(?:Advanced|Erweitert|Avancé|Avanzato)$/i })
    .first();
  if (await advBtn.isVisible()) {
    await advBtn.click();
  }
}

/**
 * Selects a Skier Type button (-I, I, II, III, III+), opening Advanced mode when required.
 */
export async function selectSkierType(
  root: RootScope,
  skierType: SkierTypeCode
): Promise<void> {
  const pattern = new RegExp(
    `(?:Type|Typ|Tipo)\\s*${escapeRegex(skierType)}(?:\\s|—|$)`,
    'i'
  );
  let typeBtn = root.getByRole('button', { name: pattern }).first();

  if ((skierType === '-I' || skierType === 'III+') && !(await typeBtn.isVisible())) {
    await ensureAdvancedMode(root);
    typeBtn = root.getByRole('button', { name: pattern }).first();
  }

  await expect(typeBtn).toBeVisible();
  await typeBtn.click();
}

/**
 * Sets Boot Sole Length (BSL) in millimeters via #calc-bsl-input (switching to Advanced if hidden).
 */
export async function setBslMm(root: RootScope, bslMm: number): Promise<void> {
  const bslInput = root.locator('#calc-bsl-input');
  if (!(await bslInput.isVisible())) {
    await ensureAdvancedMode(root);
  }
  await expect(bslInput).toBeVisible();
  await bslInput.fill(String(bslMm));
}

export interface MetricInputProfile {
  weightKg: number;
  heightCm: number;
  age: number;
  skierType?: SkierTypeCode;
  bslMm: number;
}

export async function fillMetricProfile(
  root: RootScope,
  profile: MetricInputProfile
): Promise<void> {
  await ensureUnitSystem(root, 'metric');
  await root.locator('#calc-weight-input').fill(String(profile.weightKg));
  await root.locator('#calc-height-cm-input').fill(String(profile.heightCm));
  await root.locator('#calc-age-input').fill(String(profile.age));
  if (profile.skierType) {
    await selectSkierType(root, profile.skierType);
  }
  await setBslMm(root, profile.bslMm);
}

export interface ImperialInputProfile {
  weightLbs: number;
  heightFt: number;
  heightIn: number;
  age: number;
  skierType?: SkierTypeCode;
  bslMm: number;
}

export async function fillImperialProfile(
  root: RootScope,
  profile: ImperialInputProfile
): Promise<void> {
  await ensureUnitSystem(root, 'imperial');
  await root.locator('#calc-weight-input').fill(String(profile.weightLbs));
  await root.locator('#calc-height-ft-select').selectOption(String(profile.heightFt));
  await root.locator('#calc-height-in-select').selectOption(String(profile.heightIn));
  await root.locator('#calc-age-input').fill(String(profile.age));
  if (profile.skierType) {
    await selectSkierType(root, profile.skierType);
  }
  await setBslMm(root, profile.bslMm);
}

/**
 * Waits for both the aria-live screen-reader summary AND the 200ms rAF-animated DinGauge
 * numeric readout inside #calculator-result to settle on the expected DIN value.
 */
export async function waitForSettledDin(
  root: RootScope,
  expectedDin: number | string,
  expectedCode?: string
): Promise<void> {
  const dinStr = typeof expectedDin === 'number' ? expectedDin.toFixed(2) : expectedDin;
  const resultRoot = root.locator('#calculator-result');
  await expect(resultRoot).toBeVisible();

  const liveRegion = resultRoot.locator('[aria-live="polite"]').first();
  await expect(liveRegion).toContainText(dinStr);
  if (expectedCode) {
    if (expectedCode === '—') {
      await expect(liveRegion).toContainText(
        /(?:Uncoded ISO row|uncodierte ISO-Zeile|ligne ISO sans code|riga ISO senza codice)/i
      );
    } else {
      await expect(liveRegion).toContainText(
        new RegExp(`(?:Code(?:\\s+skieur\\s+final)?|Codice|Fahrercode)\\s+${escapeRegex(expectedCode)}\\b`, 'i')
      );
    }
  }

  // Wait for DinGauge's 200ms rAF animation to finish on the numeric span readout
  const gaugeNumber = resultRoot
    .locator('span')
    .filter({ hasText: /^\d+\.\d{2}$/ })
    .first();
  await expect(gaugeNumber).toHaveText(dinStr);
}

export interface CapturedWeb3FormsRequest {
  url: string;
  method: string;
  body: Record<string, unknown> | string | null;
}

/**
 * Intercepts https://api.web3forms.com/submit so contact form tests never hit the network.
 */
export async function mockWeb3Forms(
  page: Page,
  status: number,
  bodyOverride?: Record<string, unknown>
): Promise<{ getRequests: () => CapturedWeb3FormsRequest[] }> {
  const requests: CapturedWeb3FormsRequest[] = [];

  await page.route('https://api.web3forms.com/submit', async (route) => {
    const req = route.request();
    let parsed: Record<string, unknown> | string | null = null;
    try {
      parsed = req.postDataJSON() as Record<string, unknown>;
    } catch {
      parsed = req.postData();
    }
    requests.push({
      url: req.url(),
      method: req.method(),
      body: parsed,
    });

    const payload =
      bodyOverride ??
      (status >= 200 && status < 300
        ? { success: true, message: 'Message sent successfully' }
        : { success: false, message: 'Mocked server error' });

    await route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify(payload),
    });
  });

  return {
    getRequests: () => [...requests],
  };
}

/**
 * Runs an axe-core WCAG 2.0 Level A & AA audit on the current page.
 */
export async function runAxeAudit(
  page: Page,
  excludeSelectors: string[] = []
) {
  let builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']);
  for (const sel of excludeSelectors) {
    builder = builder.exclude(sel);
  }
  return builder.analyze();
}

/**
 * Asserts zero serious or critical WCAG A/AA violations with clear failure diagnostics.
 */
export async function expectNoSeriousAxeViolations(
  page: Page,
  label: string,
  excludeSelectors: string[] = []
): Promise<void> {
  const results = await runAxeAudit(page, excludeSelectors);
  const severe = results.violations.filter(
    (v) => v.impact === 'serious' || v.impact === 'critical'
  );
  const summary = severe.map(
    (v) =>
      `[${v.impact}] ${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).join('; ')})`
  );
  expect(
    severe,
    `WCAG A/AA violations on ${label}:\n${summary.join('\n')}`
  ).toEqual([]);
}

/**
 * Verifies the page has zero horizontal overflow at the active viewport width.
 */
export async function checkNoHorizontalOverflow(page: Page): Promise<void> {
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(
    overflow.scrollWidth,
    `Horizontal overflow detected: scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`
  ).toBeLessThanOrEqual(overflow.innerWidth + 1);
}

/**
 * Computes WCAG 2.1 relative luminance and contrast ratio for computed RGB/RGBA strings.
 */
export async function checkContrastOnLocator(
  locator: Locator,
  minRatio = 4.5
): Promise<{ ratio: number; fg: string; bg: string }> {
  const colors = await locator.evaluate((el) => {
    const parseRgba = (str: string) => {
      const m = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (!m) return null;
      return {
        r: Number(m[1]),
        g: Number(m[2]),
        b: Number(m[3]),
        a: m[4] !== undefined ? Number(m[4]) : 1,
      };
    };

    const fgStyle = window.getComputedStyle(el).color;
    let cur: HTMLElement | null = el as HTMLElement;
    let bgColor = { r: 255, g: 255, b: 255, a: 1 };
    while (cur) {
      const parsed = parseRgba(window.getComputedStyle(cur).backgroundColor);
      if (parsed && parsed.a > 0.1) {
        bgColor = parsed;
        break;
      }
      cur = cur.parentElement;
    }

    const fgColor = parseRgba(fgStyle) ?? { r: 0, g: 0, b: 0, a: 1 };
    const toLinear = (c: number) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    const luminance = (c: { r: number; g: number; b: number }) =>
      0.2126 * toLinear(c.r) + 0.7152 * toLinear(c.g) + 0.0722 * toLinear(c.b);

    const l1 = luminance(fgColor);
    const l2 = luminance(bgColor);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    return {
      ratio,
      fg: fgStyle,
      bg: `rgb(${bgColor.r}, ${bgColor.g}, ${bgColor.b})`,
    };
  });

  expect(
    colors.ratio,
    `Expected contrast >= ${minRatio}:1, got ${colors.ratio.toFixed(2)}:1 (fg=${colors.fg}, bg=${colors.bg})`
  ).toBeGreaterThanOrEqual(minRatio);

  return colors;
}

/**
 * Extracts and JSON.parses all JSON-LD blocks on the current page, flattening @graph nodes.
 */
export async function parseJsonLdNodes(page: Page): Promise<Record<string, unknown>[]> {
  const rawBlocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const nodes: Record<string, unknown>[] = [];
  for (const raw of rawBlocks) {
    const parsed = JSON.parse(raw) as Record<string, unknown> | Record<string, unknown>[];
    const list = Array.isArray(parsed) ? parsed : [parsed];
    for (const item of list) {
      if (Array.isArray(item['@graph'])) {
        for (const g of item['@graph'] as Record<string, unknown>[]) {
          nodes.push(g);
        }
      } else {
        nodes.push(item);
      }
    }
  }
  return nodes;
}
