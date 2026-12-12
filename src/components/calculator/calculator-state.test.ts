import { describe, expect, test } from 'vitest';
import { calculateDin } from '../../engine/din-engine';
import { CALC_UI, getCalcUi } from '../../i18n/client-ui';
import {
  DEFAULT_IMPERIAL_PROFILE,
  DEFAULT_METRIC_PROFILE,
  convertProfileUnit,
  getDefaultProfile,
  parseCalculatorHash,
  serializeCalculatorHash,
} from './calculator-state';

describe('calculator-state helpers', () => {
  test('convertProfileUnit converts 165 lbs / 70 in to 75 kg / 178 cm and clears imperial fields', () => {
    const metric = convertProfileUnit(DEFAULT_IMPERIAL_PROFILE, 'metric');
    expect(metric.unitSystem).toBe('metric');
    expect(metric.weightKg).toBe(75);
    expect(metric.heightCm).toBe(178);
    expect(metric.weightLbs).toBeUndefined();
    expect(metric.heightInches).toBeUndefined();

    // Verify din-engine reads metric fields cleanly after editing weightKg
    const edited = { ...metric, weightKg: 45, heightCm: 145 };
    expect(calculateDin(edited).baselineCode).toBe('H');

    // Round-trip back to imperial
    const backToImperial = convertProfileUnit(metric, 'imperial');
    expect(backToImperial.unitSystem).toBe('imperial');
    expect(backToImperial.weightLbs).toBe(165);
    expect(backToImperial.heightInches).toBe(70);
  });

  test('getDefaultProfile returns isolated defaults per unit system', () => {
    const imp = getDefaultProfile('imperial');
    const met = getDefaultProfile('metric');
    expect(imp).toEqual(DEFAULT_IMPERIAL_PROFILE);
    expect(met).toEqual(DEFAULT_METRIC_PROFILE);
    expect(met.weightLbs).toBeUndefined();
  });

  test('parseCalculatorHash parses #w=45&u=metric correctly regardless of fallback unit', () => {
    const parsed = parseCalculatorHash('#w=45&u=metric', 'imperial');
    expect(parsed).not.toBeNull();
    expect(parsed!.unitSystem).toBe('metric');
    expect(parsed!.hasProfileParams).toBe(true);
    expect(parsed!.profile.weightKg).toBe(45);
    expect(parsed!.profile.weightLbs).toBeUndefined();

    const dinRes = calculateDin({ ...parsed!.profile, heightCm: 145 });
    expect(dinRes.baselineCode).toBe('H');
    expect(dinRes.adjustedCode).toBe('I');
    expect(dinRes.din).toBe(3.5);
  });

  test('parseCalculatorHash handles unencoded #t=III+, encoded #t=III%2B, and #t=-I', () => {
    const unencoded = parseCalculatorHash('#t=III+', 'metric');
    expect(unencoded?.profile.skierType).toBe('III+');
    expect(unencoded?.hasProfileParams).toBe(true);

    const encoded = parseCalculatorHash('#t=III%2B', 'metric');
    expect(encoded?.profile.skierType).toBe('III+');

    const cautious = parseCalculatorHash('#t=-I&b=240&a=8', 'imperial');
    expect(cautious?.profile.skierType).toBe('-I');
    expect(cautious?.profile.bslMm).toBe(240);
    expect(cautious?.profile.age).toBe(8);
  });

  test('parseCalculatorHash parses imperial #w=165&h=70&u=imperial accurately', () => {
    const parsed = parseCalculatorHash('#w=165&h=70&u=imperial', 'metric');
    expect(parsed).not.toBeNull();
    expect(parsed!.unitSystem).toBe('imperial');
    expect(parsed!.profile.weightLbs).toBe(165);
    expect(parsed!.profile.heightInches).toBe(70);
    expect(parsed!.profile.weightKg).toBeCloseTo(74.84, 1);
  });

  test('serializeCalculatorHash round-trips in both metric and imperial modes', () => {
    const impHash = serializeCalculatorHash(DEFAULT_IMPERIAL_PROFILE, 'imperial');
    expect(impHash).toBe('#w=165&h=70&a=30&t=II&b=305&u=imperial');
    const reparsedImp = parseCalculatorHash(impHash, 'metric');
    expect(reparsedImp?.profile.weightLbs).toBe(165);
    expect(reparsedImp?.profile.heightInches).toBe(70);
    expect(reparsedImp?.unitSystem).toBe('imperial');

    const metHash = serializeCalculatorHash(DEFAULT_METRIC_PROFILE, 'metric');
    expect(metHash).toBe('#w=75&h=178&a=30&t=II&b=305&u=metric');
    const reparsedMet = parseCalculatorHash(metHash, 'imperial');
    expect(reparsedMet?.profile.weightKg).toBe(75);
    expect(reparsedMet?.profile.heightCm).toBe(178);
    expect(reparsedMet?.unitSystem).toBe('metric');
  });

  test('parseCalculatorHash returns null for empty or unrecognized hashes', () => {
    expect(parseCalculatorHash('', 'metric')).toBeNull();
    expect(parseCalculatorHash('#', 'metric')).toBeNull();
    expect(parseCalculatorHash('#foo=bar', 'metric')).toBeNull();
    expect(parseCalculatorHash('#w=abc', 'metric')).toBeNull();
    expect(parseCalculatorHash('#calculator', 'metric')).toBeNull();
  });

  test('getCalcUi supports en/de/fr/it, falls back to en for Tier-2, and includes bslClampedMin/Max', () => {
    expect(getCalcUi('de')).toBe(CALC_UI.de);
    expect(getCalcUi('fr')).toBe(CALC_UI.fr);
    expect(getCalcUi('it')).toBe(CALC_UI.it);
    expect(getCalcUi('es')).toBe(CALC_UI.en);
    expect(getCalcUi('ja')).toBe(CALC_UI.en);

    for (const locale of ['en', 'de', 'fr', 'it'] as const) {
      const ui = getCalcUi(locale);
      expect(ui.notes['note.bslClampedMin']).toContain('{rawBsl}');
      expect(ui.notes['note.bslClampedMin']).toContain('{clampedBsl}');
      expect(ui.notes['note.bslClampedMax']).toContain('{rawBsl}');
      expect(ui.notes['note.bslClampedMax']).toContain('{clampedBsl}');
      expect(ui.notes['note.bslNonStandardUncoded']).toContain('{din}');
      expect(ui.result.srSummaryUncoded).toContain('{din}');
      expect(ui.result.shareTextUncoded).toContain('{din}');
      expect(ui.matrix.footnote).toContain('B.1');
    }
  });
});
