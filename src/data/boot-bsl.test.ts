import { describe, it, expect } from 'vitest';
import { BOOT_BSL_DATABASE, getBootBrands, getIsoBslBracketLabel, searchBootBsl } from './boot-bsl';

describe('Brand x Mondopoint BSL Lookup', () => {
  it('contains at least 10 distinct brands/categories', () => {
    const brands = getBootBrands();
    expect(brands.length).toBeGreaterThanOrEqual(10);
    expect(brands).toContain('Salomon');
    expect(brands).toContain('Atomic');
    expect(brands).toContain('Lange');
  });

  it('filters accurately by brand and mondo size', () => {
    const res = searchBootBsl({ brand: 'Atomic', query: '26.5' });
    expect(res.length).toBe(2);
    expect(res.map((r) => r.bslMm)).toEqual([300, 305]);
  });

  it('matches BSL mm and EU sizes in text search', () => {
    const res = searchBootBsl({ query: '308' });
    expect(res.some((r) => r.brand === 'Dalbello')).toBe(true);
  });

  it('maps BSL mm to continuous ISO 11088 brackets', () => {
    expect(getIsoBslBracketLabel(230)).toBe('≤ 230 mm');
    expect(getIsoBslBracketLabel(290)).toBe('271–290 mm');
    expect(getIsoBslBracketLabel(291)).toBe('291–310 mm');
    expect(getIsoBslBracketLabel(355)).toBe('≥ 351 mm');
    expect(BOOT_BSL_DATABASE.length).toBeGreaterThan(40);
  });
});
