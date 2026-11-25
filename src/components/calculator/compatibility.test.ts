import { describe, it, expect } from 'vitest';
import { evaluateCompatibility } from '../../data/compatibility';

describe('Boot Sole & Binding Compatibility Evaluator', () => {
  it('correctly flags dangerous GripWalk boot in traditional alpine binding', () => {
    const res = evaluateCompatibility('gripwalk', 'alpine_only');
    expect(res.status).toBe('danger');
    expect(res.hazard).toBe(true);
  });

  it('verifies safe backward compatibility of flat alpine boots in GripWalk bindings', () => {
    const res = evaluateCompatibility('alpine', 'gripwalk');
    expect(res.status).toBe('safe');
    expect(res.hazard).toBe(false);
  });

  it('verifies native GripWalk boot in GripWalk binding', () => {
    const res = evaluateCompatibility('gripwalk', 'gripwalk');
    expect(res.status).toBe('safe');
    expect(res.hazard).toBe(false);
  });

  it('flags warning that MNC bindings require AFD height calibration for GripWalk', () => {
    const res = evaluateCompatibility('gripwalk', 'mnc_id');
    expect(res.status).toBe('warning');
    expect(res.requiresAdjustment).toBe(true);
  });

  it('correctly flags touring boots in standard alpine bindings as hazardous', () => {
    const res = evaluateCompatibility('touring', 'alpine_only');
    expect(res.status).toBe('danger');
    expect(res.hazard).toBe(true);
  });

  it('handles Junior Type C (ISO 5355 C / GW Junior C) rules safely', () => {
    const safeJunior = evaluateCompatibility('alpine_c', 'junior_c');
    expect(safeJunior.status).toBe('safe');
    expect(safeJunior.hazard).toBe(false);

    const gwJunior = evaluateCompatibility('gripwalk_c', 'junior_c');
    expect(gwJunior.status).toBe('warning');
    expect(gwJunior.requiresAdjustment).toBe(true);

    const juniorInAdult = evaluateCompatibility('alpine_c', 'alpine_only');
    expect(juniorInAdult.status).toBe('danger');
    expect(juniorInAdult.hazard).toBe(true);

    const adultInJunior = evaluateCompatibility('alpine', 'junior_c');
    expect(adultInJunior.status).toBe('danger');
    expect(adultInJunior.hazard).toBe(true);
  });
});
