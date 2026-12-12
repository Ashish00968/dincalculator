import {
  calculateDin,
  ISO_11088_MATRIX,
  BSL_RANGES,
  SKIER_CODES,
  imperialToMetric,
  getBslRange,
  getBslRangeIndex,
  getWeightCodeIndex,
  getHeightCodeIndex,
} from '../../../src/engine/din-engine';
import type {
  SkierProfile,
  DinResult,
  SkierTypeCode,
  UnitSystem,
  BslRange,
  DinNote,
} from '../../../src/engine/types';

export {
  calculateDin,
  ISO_11088_MATRIX,
  BSL_RANGES,
  SKIER_CODES,
  imperialToMetric,
  getBslRange,
  getBslRangeIndex,
  getWeightCodeIndex,
  getHeightCodeIndex,
};

export type {
  SkierProfile,
  DinResult,
  SkierTypeCode,
  UnitSystem,
  BslRange,
  DinNote,
};

/**
 * Computes the expected ISO 11088:2023 DIN result string (fixed 2 decimal places)
 * directly from the pure TypeScript engine oracle.
 */
export function expectedDinString(profile: SkierProfile): string {
  return calculateDin(profile).din.toFixed(2);
}

/**
 * Formats an expected ISO 11088 matrix cell value for static/interactive table comparison.
 */
export function formatMatrixCell(value: number | null): string {
  return value === null ? '—' : value.toFixed(2);
}

/**
 * Returns expected formatted row values for a given Skier Code ('A'..'O' or '—').
 */
export function getExpectedIsoRow(code: SkierTypeCode | string): string[] {
  const idx = SKIER_CODES.indexOf(code as (typeof SKIER_CODES)[number]);
  if (idx === -1) {
    throw new Error(`Unknown ISO 11088 skier code: ${code}`);
  }
  return ISO_11088_MATRIX[idx].map(formatMatrixCell);
}

/**
 * Computes expected DIN and Code for a metric skier profile.
 */
export function oracleMetric(
  weightKg: number,
  heightCm: number,
  age: number,
  skierType: SkierTypeCode,
  bslMm: number
): DinResult {
  return calculateDin({
    weightKg,
    heightCm,
    unitSystem: 'metric',
    age,
    skierType,
    bslMm,
  });
}

/**
 * Computes expected DIN and Code for an imperial skier profile.
 */
export function oracleImperial(
  weightLbs: number,
  heightFt: number,
  heightIn: number,
  age: number,
  skierType: SkierTypeCode,
  bslMm: number
): DinResult {
  const { weightKg, heightCm, totalInches } = imperialToMetric(weightLbs, heightFt, heightIn);
  return calculateDin({
    weightKg,
    heightCm,
    weightLbs,
    heightInches: totalInches,
    unitSystem: 'imperial',
    age,
    skierType,
    bslMm,
  });
}
