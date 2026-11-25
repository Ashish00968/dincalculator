import { imperialToMetric } from '../../engine/din-engine';
import type { SkierProfile, SkierTypeCode, UnitSystem } from '../../engine/types';

export const DEFAULT_IMPERIAL_PROFILE: SkierProfile = {
  weightKg: 75,
  heightCm: 178,
  weightLbs: 165,
  heightInches: 70,
  unitSystem: 'imperial',
  age: 30,
  skierType: 'II',
  bslMm: 305,
};

export const DEFAULT_METRIC_PROFILE: SkierProfile = {
  weightKg: 75,
  heightCm: 178,
  unitSystem: 'metric',
  age: 30,
  skierType: 'II',
  bslMm: 305,
};

const VALID_SKIER_TYPES = new Set<SkierTypeCode>(['-I', 'I', 'II', 'III', 'III+']);

export function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

export function getDefaultProfile(unit: UnitSystem): SkierProfile {
  return unit === 'imperial' ? { ...DEFAULT_IMPERIAL_PROFILE } : { ...DEFAULT_METRIC_PROFILE };
}

export function convertProfileUnit(profile: SkierProfile, targetUnit: UnitSystem): SkierProfile {
  if (targetUnit === 'metric') {
    const rawKg =
      profile.unitSystem === 'imperial' && profile.weightLbs !== undefined
        ? profile.weightLbs * 0.45359237
        : profile.weightKg;
    const weightKg = clamp(Math.round(rawKg), 10, 140);

    const rawCm =
      profile.unitSystem === 'imperial' && profile.heightInches !== undefined
        ? profile.heightInches * 2.54
        : (profile.heightCm ?? 178);
    const heightCm = clamp(Math.round(rawCm), 100, 220);

    return {
      ...profile,
      weightKg,
      heightCm,
      weightLbs: undefined,
      heightInches: undefined,
      unitSystem: 'metric',
    };
  }

  const rawLbs =
    profile.unitSystem === 'imperial' && profile.weightLbs !== undefined
      ? profile.weightLbs
      : profile.weightKg / 0.45359237;
  const weightLbs = clamp(Math.round(rawLbs), 20, 300);

  const rawInches =
    profile.unitSystem === 'imperial' && profile.heightInches !== undefined
      ? profile.heightInches
      : (profile.heightCm ?? 178) / 2.54;
  const totalInches = clamp(Math.round(rawInches), 36, 95);

  const ft = Math.floor(totalInches / 12);
  const ins = totalInches % 12;
  const metric = imperialToMetric(weightLbs, ft, ins);

  return {
    ...profile,
    weightKg: metric.weightKg,
    heightCm: metric.heightCm,
    weightLbs,
    heightInches: totalInches,
    unitSystem: 'imperial',
  };
}

export interface ParsedCalculatorHash {
  profile: SkierProfile;
  unitSystem: UnitSystem;
  hasProfileParams: boolean;
  hasAnyValidParam: boolean;
}

export function parseCalculatorHash(
  hash: string,
  fallbackUnit: UnitSystem
): ParsedCalculatorHash | null {
  const raw = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!raw.trim()) return null;

  const params = new URLSearchParams(raw);
  const rawUnit = params.get('u');
  const hasValidUnit = rawUnit === 'metric' || rawUnit === 'imperial';
  const unitSystem: UnitSystem = hasValidUnit ? rawUnit : fallbackUnit;

  const base = getDefaultProfile(unitSystem);
  let hasProfileParams = false;

  const rawType = params.get('t');
  if (rawType !== null) {
    const normalizedType = (rawType === 'III ' ? 'III+' : rawType.trim()) as SkierTypeCode;
    if (VALID_SKIER_TYPES.has(normalizedType)) {
      base.skierType = normalizedType;
      hasProfileParams = true;
    }
  }

  const rawAge = params.get('a');
  if (rawAge !== null && rawAge.trim() !== '') {
    const parsedAge = Number(rawAge);
    if (Number.isFinite(parsedAge) && parsedAge > 0) {
      base.age = clamp(Math.round(parsedAge), 2, 120);
      hasProfileParams = true;
    }
  }

  const rawBsl = params.get('b');
  if (rawBsl !== null && rawBsl.trim() !== '') {
    const parsedBsl = Number(rawBsl);
    if (Number.isFinite(parsedBsl) && parsedBsl > 0) {
      base.bslMm = clamp(Math.round(parsedBsl), 200, 400);
      hasProfileParams = true;
    }
  }

  const rawWeight = params.get('w');
  if (rawWeight !== null && rawWeight.trim() !== '') {
    const parsedWeight = Number(rawWeight);
    if (Number.isFinite(parsedWeight) && parsedWeight > 0) {
      if (unitSystem === 'metric') {
        base.weightKg = clamp(Math.round(parsedWeight * 10) / 10, 10, 140);
        base.weightLbs = undefined;
      } else {
        const lbs = clamp(Math.round(parsedWeight), 20, 300);
        base.weightLbs = lbs;
        base.weightKg = lbs * 0.45359237;
      }
      hasProfileParams = true;
    }
  }

  const rawHeight = params.get('h');
  if (rawHeight !== null && rawHeight.trim() !== '') {
    const parsedHeight = Number(rawHeight);
    if (Number.isFinite(parsedHeight) && parsedHeight > 0) {
      if (unitSystem === 'metric') {
        base.heightCm = clamp(Math.round(parsedHeight), 100, 220);
        base.heightInches = undefined;
      } else {
        const totalInches = clamp(Math.round(parsedHeight), 36, 95);
        base.heightInches = totalInches;
        base.heightCm = totalInches * 2.54;
      }
      hasProfileParams = true;
    }
  }

  const hasAnyValidParam = hasProfileParams || hasValidUnit;
  if (!hasAnyValidParam) return null;

  return {
    profile: base,
    unitSystem,
    hasProfileParams,
    hasAnyValidParam,
  };
}

export function serializeCalculatorHash(
  profile: SkierProfile,
  unitSystem: UnitSystem
): string {
  const params = new URLSearchParams();

  if (unitSystem === 'imperial') {
    const w = Math.round(profile.weightLbs ?? profile.weightKg / 0.45359237);
    const h = Math.round(profile.heightInches ?? (profile.heightCm ?? 178) / 2.54);
    params.set('w', String(w));
    params.set('h', String(h));
  } else {
    const w = Math.round(profile.weightKg * 10) / 10;
    const h = Math.round(profile.heightCm ?? 178);
    params.set('w', String(w));
    params.set('h', String(h));
  }

  params.set('a', String(Math.round(profile.age)));
  params.set('t', profile.skierType);
  params.set('b', String(Math.round(profile.bslMm)));
  params.set('u', unitSystem);

  return `#${params.toString()}`;
}
