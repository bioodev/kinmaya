/**
 * @fileoverview Standard Kin number (1 Imix = Kin 1) for known dates
 */

import { describe, it, expect } from 'vitest';
import { MayaEngine } from '../../src/core/MayaEngine.js';
import { calculateTzolkin } from '../../src/calculations/tzolkin.js';

describe('Standard Kin number (tzolkin.kin)', () => {
  const engine = new MayaEngine();

  it('creation date (day 0, 4 Ajaw) is Kin 160', () => {
    const t = calculateTzolkin(0);
    expect(t.kin).toBe(160);
    expect(t.tone).toBe(4);
    expect(t.nahual).toBe('AJAW');
  });

  it('1 Imix is Kin 1 and 13 Ajaw is Kin 260', () => {
    // 1 Imix is 101 days after 4 Ajaw; 13 Ajaw is 100 days after it
    expect(calculateTzolkin(101).kin).toBe(1);
    expect(calculateTzolkin(101).tone).toBe(1);
    expect(calculateTzolkin(101).nahual).toBe('IMIX');
    expect(calculateTzolkin(100).kin).toBe(260);
    expect(calculateTzolkin(100).tone).toBe(13);
    expect(calculateTzolkin(100).nahual).toBe('AJAW');
  });

  it('2012-12-21 is Kin 160, 4 Ajaw', () => {
    const { tzolkin } = engine.calculateMayaDate(new Date(2012, 11, 21)).result;
    expect(tzolkin.kin).toBe(160);
    expect(tzolkin.tone).toBe(4);
    expect(tzolkin.nahual).toBe('AJAW');
  });

  it('2025-01-01 is Kin 134, 4 Ix', () => {
    const { tzolkin } = engine.calculateMayaDate(new Date(2025, 0, 1)).result;
    expect(tzolkin.kin).toBe(134);
    expect(tzolkin.tone).toBe(4);
    expect(tzolkin.nahual).toBe('IX');
  });

  it("2026-12-30 is Kin 82, 4 Iq'", () => {
    const { tzolkin } = engine.calculateMayaDate(new Date(2026, 11, 30)).result;
    expect(tzolkin.kin).toBe(82);
    expect(tzolkin.tone).toBe(4);
    expect(tzolkin.nahual).toBe('IK');
  });

  it('kin is always consistent with tone and nahual', () => {
    for (let d = -300; d < 600; d++) {
      const t = calculateTzolkin(d);
      expect(((t.kin - 1) % 13) + 1).toBe(t.tone);
      expect((t.kin - 1) % 20).toBe(t.nahualIndex);
    }
  });
});
