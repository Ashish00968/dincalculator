/**
 * Privacy-first Google Analytics 4 (G-610T05C00Z) event helper.
 *
 * Strict Basic Consent Mode v2 invariants:
 * - Never emits gtag events unless `localStorage.getItem('din_consent') === 'granted'`
 *   and `typeof window.gtag === 'function'`.
 * - Scrubs any biometric, calculation, or PII keys before dispatch.
 */

export const CONSENT_STORAGE_KEY = 'din_consent';

export type AnalyticsParamValue = string | number | boolean;
export type AnalyticsParams = Record<string, AnalyticsParamValue>;

type GtagCommand = (
  command: 'event',
  eventName: string,
  params?: Record<string, AnalyticsParamValue>
) => void;

/** Exact normalized (alphanumeric lowercase) keys that are always stripped. */
const FORBIDDEN_EXACT_KEYS = new Set([
  'weight',
  'weightkg',
  'weightlbs',
  'height',
  'heightcm',
  'heightin',
  'heightinches',
  'heightft',
  'age',
  'bsl',
  'bslmm',
  'bootsolelength',
  'din',
  'dinvalue',
  'zvalue',
  'skiertype',
  'skiercode',
  'baselinecode',
  'adjustedcode',
  'skiername',
  'name',
  'username',
  'fullname',
  'firstname',
  'lastname',
  'email',
  'phone',
  'ip',
  'ipaddress',
  'userid',
  'mondo',
  'shoesize',
  'bootsize',
  'searchterm',
  'query',
]);

/** Word tokens (after splitting camelCase / snake_case / kebab-case) that indicate biometric or PII fields. */
const FORBIDDEN_TOKENS = new Set([
  'weight',
  'height',
  'age',
  'bsl',
  'din',
  'mondo',
  'ability',
  'email',
  'phone',
  'password',
  'ssn',
  'dob',
  'ip',
  'birth',
  'birthday',
  'birthdate',
]);

function isForbiddenKey(key: string): boolean {
  const normalized = key.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!normalized || FORBIDDEN_EXACT_KEYS.has(normalized)) {
    return true;
  }

  const tokens = key
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

  if (tokens.some((token) => FORBIDDEN_TOKENS.has(token))) {
    return true;
  }

  if (
    tokens.includes('skier') &&
    (tokens.includes('type') ||
      tokens.includes('code') ||
      tokens.includes('name') ||
      tokens.includes('profile') ||
      tokens.includes('ability'))
  ) {
    return true;
  }

  if (
    (tokens.includes('boot') || tokens.includes('shoe')) &&
    (tokens.includes('size') || (tokens.includes('sole') && tokens.includes('length')))
  ) {
    return true;
  }

  return false;
}

/**
 * Strips any forbidden biometric, calculation, or PII keys and non-primitive values.
 */
export function sanitizeEventParams(
  params?: Record<string, unknown>
): AnalyticsParams {
  if (!params || typeof params !== 'object') {
    return {};
  }

  const sanitized: AnalyticsParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (isForbiddenKey(key)) continue;
    if (
      typeof value === 'string' ||
      typeof value === 'boolean' ||
      (typeof value === 'number' && Number.isFinite(value))
    ) {
      sanitized[key] = value;
    }
  }
  return sanitized;
}

/**
 * Returns true only when running in a browser with explicit `'granted'` consent
 * and a live `window.gtag` function.
 */
export function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const storage =
      window.localStorage ??
      (typeof localStorage !== 'undefined' ? localStorage : undefined);
    if (!storage || storage.getItem(CONSENT_STORAGE_KEY) !== 'granted') {
      return false;
    }
  } catch {
    return false;
  }

  const gtagFn = (window as unknown as { gtag?: unknown }).gtag;
  return typeof gtagFn === 'function';
}

/**
 * Emits a privacy-safe GA4 custom event only if Basic Consent Mode v2 opt-in is active.
 */
export function trackEvent(
  eventName: string,
  params?: AnalyticsParams
): boolean {
  const trimmedName = typeof eventName === 'string' ? eventName.trim() : '';
  if (!trimmedName || !hasAnalyticsConsent()) {
    return false;
  }

  const gtagFn = (window as unknown as { gtag: GtagCommand }).gtag;
  const safeParams = sanitizeEventParams(params);

  try {
    if (Object.keys(safeParams).length > 0) {
      gtagFn('event', trimmedName, safeParams);
    } else {
      gtagFn('event', trimmedName);
    }
    return true;
  } catch {
    return false;
  }
}
