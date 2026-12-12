import { afterEach, describe, expect, test, vi } from 'vitest';
import {
  CONSENT_STORAGE_KEY,
  hasAnalyticsConsent,
  sanitizeEventParams,
  trackEvent,
} from './analytics';

function createMockStorage(initial: Record<string, string> = {}) {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
  };
}

describe('analytics helper (Basic Consent Mode v2 + PII scrubbing)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('does not emit when running without window (SSR)', () => {
    expect(hasAnalyticsConsent()).toBe(false);
    expect(trackEvent('din_calculation_completed', { locale: 'en' })).toBe(false);
  });

  test('does not emit when din_consent is missing or rejected', () => {
    const gtag = vi.fn();
    vi.stubGlobal('window', {
      gtag,
      localStorage: createMockStorage(),
    });

    expect(hasAnalyticsConsent()).toBe(false);
    expect(trackEvent('din_calculation_completed', { unit_system: 'metric', locale: 'de' })).toBe(false);
    expect(gtag).not.toHaveBeenCalled();

    vi.stubGlobal('window', {
      gtag,
      localStorage: createMockStorage({ [CONSENT_STORAGE_KEY]: 'rejected' }),
    });
    expect(hasAnalyticsConsent()).toBe(false);
    expect(trackEvent('result_copied', { locale: 'en' })).toBe(false);
    expect(gtag).not.toHaveBeenCalled();
  });

  test('does not emit when window.gtag is missing even if consent is granted', () => {
    vi.stubGlobal('window', {
      localStorage: createMockStorage({ [CONSENT_STORAGE_KEY]: 'granted' }),
    });

    expect(hasAnalyticsConsent()).toBe(false);
    expect(trackEvent('skier_quiz_completed', { locale: 'en' })).toBe(false);
  });

  test('fails closed when localStorage access throws (sandboxed iframe)', () => {
    const gtag = vi.fn();
    vi.stubGlobal('window', {
      gtag,
      get localStorage() {
        throw new Error('SecurityError');
      },
    });

    expect(hasAnalyticsConsent()).toBe(false);
    expect(trackEvent('din_calculation_completed', { unit_system: 'imperial', locale: 'en' })).toBe(false);
    expect(gtag).not.toHaveBeenCalled();
  });

  test('emits event with safe metadata only when consent is granted and gtag exists', () => {
    const gtag = vi.fn();
    vi.stubGlobal('window', {
      gtag,
      localStorage: createMockStorage({ [CONSENT_STORAGE_KEY]: 'granted' }),
    });

    expect(hasAnalyticsConsent()).toBe(true);
    const sent = trackEvent('din_calculation_completed', {
      unit_system: 'metric',
      locale: 'fr',
      tool_name: 'din_calculator',
    });

    expect(sent).toBe(true);
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith('event', 'din_calculation_completed', {
      unit_system: 'metric',
      locale: 'fr',
      tool_name: 'din_calculator',
    });
  });

  test('scrubs all biometric, calculation, and PII keys while keeping safe metadata', () => {
    const gtag = vi.fn();
    vi.stubGlobal('window', {
      gtag,
      localStorage: createMockStorage({ [CONSENT_STORAGE_KEY]: 'granted' }),
    });

    const unsafePayload = {
      unit_system: 'imperial',
      locale: 'en',
      tool_name: 'din_calculator',
      action_type: 'calculate',
      resort_id: 'gulmarg',
      currency: 'INR',
      weight: 75,
      weight_kg: 75,
      weightLbs: 165,
      height: 178,
      heightCm: 178,
      height_inches: 70,
      age: 30,
      userAge: 30,
      bsl: 305,
      bsl_mm: 305,
      bootSoleLength: 305,
      din: 6.5,
      calculated_din: 6.5,
      zValue: 6.5,
      skierType: 'II',
      skier_type: 'II',
      adjustedCode: 'L',
      baselineCode: 'L',
      skierName: 'Alex',
      name: 'Alex',
      email: 'alex@example.com',
      phone: '555-0100',
      mondo: 26.5,
      boot_size: '26.5',
      shoeSize: 9,
      ip_address: '192.0.2.1',
      birthYear: 1995,
      skierAbility: 'III',
      searchTerm: 'Salomon 26.5',
      query: '26.5',
      page_type: 'calculator',
      trip_stage: 'planning',
    } as unknown as Record<string, string | number | boolean>;

    const sanitized = sanitizeEventParams(unsafePayload);
    expect(sanitized).toEqual({
      unit_system: 'imperial',
      locale: 'en',
      tool_name: 'din_calculator',
      action_type: 'calculate',
      resort_id: 'gulmarg',
      currency: 'INR',
      page_type: 'calculator',
      trip_stage: 'planning',
    });

    trackEvent('din_calculation_completed', unsafePayload);
    expect(gtag).toHaveBeenCalledWith('event', 'din_calculation_completed', {
      unit_system: 'imperial',
      locale: 'en',
      tool_name: 'din_calculator',
      action_type: 'calculate',
      resort_id: 'gulmarg',
      currency: 'INR',
      page_type: 'calculator',
      trip_stage: 'planning',
    });
  });

  test('calls gtag without empty params object when all params are scrubbed or omitted', () => {
    const gtag = vi.fn();
    vi.stubGlobal('window', {
      gtag,
      localStorage: createMockStorage({ [CONSENT_STORAGE_KEY]: 'granted' }),
    });

    trackEvent('gondola_breakeven_calculated');
    expect(gtag).toHaveBeenCalledWith('event', 'gondola_breakeven_calculated');

    trackEvent('skier_quiz_completed', {
      din: 6.5,
      skierType: 'III',
    } as unknown as Record<string, string | number | boolean>);
    expect(gtag).toHaveBeenLastCalledWith('event', 'skier_quiz_completed');
  });
});
