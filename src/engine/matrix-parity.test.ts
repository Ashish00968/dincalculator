import { describe, expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  BSL_RANGES,
  ISO_11088_MATRIX,
  SKIER_CODES,
  SKIER_CODE_BRACKETS,
  calculateDin,
  formatDinCell,
  getHeightCodeIndex,
  getWeightCodeIndex,
} from './din-engine';

describe('ISO 11088 Static Matrix Parity', () => {
  test('SKIER_CODE_BRACKETS aligns 1:1 with SKIER_CODES and ISO_11088_MATRIX', () => {
    expect(SKIER_CODE_BRACKETS).toHaveLength(16);
    expect(ISO_11088_MATRIX).toHaveLength(16);
    expect(SKIER_CODES[14]).toBe('O');
    expect(SKIER_CODES[15]).toBe('—');
    SKIER_CODE_BRACKETS.forEach((bracket, idx) => {
      expect(bracket.code).toBe(SKIER_CODES[idx]);
      expect(ISO_11088_MATRIX[idx]).toHaveLength(BSL_RANGES.length);
    });
  });

  test('formatDinCell formats numbers to 2 decimals and null to em-dash', () => {
    expect(formatDinCell(null)).toBe('—');
    expect(formatDinCell(0.75)).toBe('0.75');
    expect(formatDinCell(10)).toBe('10.00');
  });

  test('weight and height code boundaries match SKIER_CODE_BRACKETS and cap at Code M', () => {
    expect(getWeightCodeIndex(10)).toBe(0); // A
    expect(getWeightCodeIndex(13)).toBe(0); // A
    expect(getWeightCodeIndex(14)).toBe(1); // B
    expect(getWeightCodeIndex(41)).toBe(6); // G
    expect(getWeightCodeIndex(42)).toBe(7); // H
    expect(getWeightCodeIndex(94)).toBe(11); // L
    expect(getWeightCodeIndex(95)).toBe(12); // M
    expect(getWeightCodeIndex(112)).toBe(12); // M (no >107kg row exists)

    expect(getHeightCodeIndex(148)).toBe(7); // H
    expect(getHeightCodeIndex(149)).toBe(8); // I
    expect(getHeightCodeIndex(194)).toBe(11); // L
    expect(getHeightCodeIndex(195)).toBe(12); // M
  });

  test('ISO_11088_MATRIX non-null cells match calculateDin across Codes A–O and uncoded row', () => {
    const repWeightsKg = [12, 16, 20, 24, 28, 33, 38, 45, 53, 62, 73, 85, 100];
    const repHeightsCm = [undefined, undefined, undefined, undefined, undefined, undefined, undefined, 145, 153, 162, 172, 185, 196];
    const repBsls = [220, 240, 260, 280, 305, 320, 340, 360];

    for (let rowIdx = 0; rowIdx < 13; rowIdx++) {
      for (let colIdx = 0; colIdx < BSL_RANGES.length; colIdx++) {
        const expected = ISO_11088_MATRIX[rowIdx][colIdx];
        if (expected === null) continue;

        const res = calculateDin({
          weightKg: repWeightsKg[rowIdx],
          heightCm: repHeightsCm[rowIdx],
          age: 25,
          skierType: 'I',
          bslMm: repBsls[colIdx],
        });
        expect(res.adjustedCode).toBe(SKIER_CODES[rowIdx]);
        expect(res.din).toBe(expected);
      }
    }

    // Codes N, O, and uncoded row ('—') reached from baseline M via Type II (+1), III (+2), III+ (+3)
    const abilityByRow: Array<{ rowIdx: number; skierType: 'II' | 'III' | 'III+' }> = [
      { rowIdx: 13, skierType: 'II' },
      { rowIdx: 14, skierType: 'III' },
      { rowIdx: 15, skierType: 'III+' },
    ];
    for (const { rowIdx, skierType } of abilityByRow) {
      for (let colIdx = 0; colIdx < BSL_RANGES.length; colIdx++) {
        const expected = ISO_11088_MATRIX[rowIdx][colIdx];
        if (expected === null) continue;

        const res = calculateDin({
          weightKg: 100,
          heightCm: 196,
          age: 25,
          skierType,
          bslMm: repBsls[colIdx],
        });
        expect(res.adjustedCode).toBe(SKIER_CODES[rowIdx]);
        expect(res.din).toBe(expected);
      }
    }
  });

  test('din-setting-by-weight representative inputs match ISO 11088:2023 at 305 mm BSL', () => {
    const cases = [
      { weightKg: 45, heightCm: 145, code: 'H', expected: [3.0, 3.5, 4.5] },
      { weightKg: 53, heightCm: 153, code: 'I', expected: [3.5, 4.5, 5.5] },
      { weightKg: 62, heightCm: 162, code: 'J', expected: [4.5, 5.5, 6.5] },
      { weightKg: 73, heightCm: 172, code: 'K', expected: [5.5, 6.5, 8.0] },
      { weightKg: 85, heightCm: 185, code: 'L', expected: [6.5, 8.0, 9.5] },
      { weightKg: 100, heightCm: 196, code: 'M', expected: [8.0, 9.5, 11.0] },
      { weightKg: 112, heightCm: 196, code: 'M', expected: [8.0, 9.5, 11.0] },
    ];

    for (const c of cases) {
      const t1 = calculateDin({ weightKg: c.weightKg, heightCm: c.heightCm, age: 30, skierType: 'I', bslMm: 305 });
      const t2 = calculateDin({ weightKg: c.weightKg, heightCm: c.heightCm, age: 30, skierType: 'II', bslMm: 305 });
      const t3 = calculateDin({ weightKg: c.weightKg, heightCm: c.heightCm, age: 30, skierType: 'III', bslMm: 305 });

      expect(t1.baselineCode).toBe(c.code);
      expect([t1.din, t2.din, t3.din]).toEqual(c.expected);
    }
  });

  test('src/engine/din-engine.ts is byte-identical to packages/din-engine/src/din-engine.ts', () => {
    const mainEngine = readFileSync(resolve(process.cwd(), 'src/engine/din-engine.ts'), 'utf8');
    const pkgEngine = readFileSync(resolve(process.cwd(), 'packages/din-engine/src/din-engine.ts'), 'utf8');
    expect(mainEngine).toBe(pkgEngine);
  });
});
