/**
 * @fileoverview Tests for Tzolk'in calendar calculations
 */

import { describe, it, expect } from 'vitest';
import {
  calculateTzolkin,
  findNextTzolkinDate,
  validateTzolkinDate,
  calculateTzolkinCoefficient,
  getTzolkinByDayNumber,
} from '../../src/calculations/tzolkin.js';
import type { NahualName } from '../../src/types/interfaces.js';

describe('Tzolk\'in Calendar Calculations', () => {
  describe('calculateTzolkin', () => {
    it('should calculate correct Tzolk\'in for GMT correlation base date (day 0)', () => {
      // Day 0 should be 4 Ajaw according to GMT correlation
      const result = calculateTzolkin(0);
      
      expect(result.tone).toBe(4);
      expect(result.nahual).toBe('AJAW');
      expect(result.dayInCycle).toBe(1);
    });

    it('should calculate correct Tzolk\'in for day 1', () => {
      const result = calculateTzolkin(1);
      
      expect(result.tone).toBe(5);
      expect(result.nahual).toBe('IMIX');
      expect(result.dayInCycle).toBe(2);
    });

    it('should handle negative days correctly', () => {
      const result = calculateTzolkin(-1);
      
      expect(result.tone).toBe(3);
      expect(result.nahual).toBe('KAWAK');
      expect(result.dayInCycle).toBe(260);
    });

    it('should cycle correctly after 260 days', () => {
      const day0 = calculateTzolkin(0);
      const day260 = calculateTzolkin(260);
      
      expect(day0.tone).toBe(day260.tone);
      expect(day0.nahual).toBe(day260.nahual);
      expect(day0.dayInCycle).toBe(day260.dayInCycle);
    });

    it('should include all required properties', () => {
      const result = calculateTzolkin(0);
      
      expect(result).toHaveProperty('tone');
      expect(result).toHaveProperty('toneName');
      expect(result).toHaveProperty('nahual');
      expect(result).toHaveProperty('nahualIndex');
      expect(result).toHaveProperty('dayInCycle');
      expect(result).toHaveProperty('color');
      expect(result).toHaveProperty('direction');
      expect(result).toHaveProperty('element');
    });

    it('should assign correct colors to nahuales', () => {
      const result = calculateTzolkin(0); // Ajaw
      expect(['RED', 'WHITE', 'BLACK', 'YELLOW']).toContain(result.color);
    });
  });

  describe('findNextTzolkinDate', () => {
    it('should find the next occurrence of a specific date', () => {
      const nextAjaw4 = findNextTzolkinDate(4, 'AJAW' as NahualName, 1);
      expect(nextAjaw4).toBe(260); // Next cycle
    });

    it('should find the same day if already on that date', () => {
      const sameDay = findNextTzolkinDate(4, 'AJAW' as NahualName, 0);
      expect(sameDay).toBe(0);
    });

    it('should throw error for invalid tone', () => {
      expect(() => {
        findNextTzolkinDate(0, 'AJAW' as NahualName, 0);
      }).toThrow();

      expect(() => {
        findNextTzolkinDate(14, 'AJAW' as NahualName, 0);
      }).toThrow();
    });

    it('should throw error for invalid nahual', () => {
      expect(() => {
        findNextTzolkinDate(1, 'INVALID' as NahualName, 0);
      }).toThrow();
    });
  });

  describe('validateTzolkinDate', () => {
    it('should validate correct Tzolk\'in dates', () => {
      expect(validateTzolkinDate(1, 'IMIX' as NahualName)).toBe(true);
      expect(validateTzolkinDate(13, 'AJAW' as NahualName)).toBe(true);
    });

    it('should reject invalid tones', () => {
      expect(validateTzolkinDate(0, 'IMIX' as NahualName)).toBe(false);
      expect(validateTzolkinDate(14, 'IMIX' as NahualName)).toBe(false);
      expect(validateTzolkinDate(1.5, 'IMIX' as NahualName)).toBe(false);
    });

    it('should reject invalid nahuales', () => {
      expect(validateTzolkinDate(1, 'INVALID' as NahualName)).toBe(false);
    });
  });

  describe('calculateTzolkinCoefficient', () => {
    it('should calculate correct coefficient for known dates', () => {
      const coeff4Ajaw = calculateTzolkinCoefficient(4, 'AJAW' as NahualName);
      expect(coeff4Ajaw).toBe(0);
    });

    it('should throw error for invalid dates', () => {
      expect(() => {
        calculateTzolkinCoefficient(0, 'AJAW' as NahualName);
      }).toThrow();
    });
  });

  describe('getTzolkinByDayNumber', () => {
    it('should get correct Tzolk\'in for day 1', () => {
      const result = getTzolkinByDayNumber(1);
      expect(result.tone).toBe(4);
      expect(result.nahual).toBe('AJAW');
    });

    it('should get correct Tzolk\'in for day 260', () => {
      const result = getTzolkinByDayNumber(260);
      expect(result.tone).toBe(3);
      expect(result.nahual).toBe('KAWAK');
    });

    it('should throw error for invalid day numbers', () => {
      expect(() => getTzolkinByDayNumber(0)).toThrow();
      expect(() => getTzolkinByDayNumber(261)).toThrow();
    });
  });

  describe('Color, Direction, and Element Associations', () => {
    it('should assign consistent colors to nahuales', () => {
      // Test that each nahual gets the same color every time
      const result1 = calculateTzolkin(0); // Ajaw
      const result2 = calculateTzolkin(260); // Ajaw again
      
      expect(result1.color).toBe(result2.color);
    });

    it('should assign valid directions', () => {
      const result = calculateTzolkin(0);
      expect(['EAST', 'NORTH', 'WEST', 'SOUTH', 'CENTER']).toContain(result.direction);
    });

    it('should assign valid elements', () => {
      const result = calculateTzolkin(0);
      expect(['FIRE', 'AIR', 'WATER', 'EARTH', 'ETHER']).toContain(result.element);
    });
  });

  describe('Edge Cases', () => {
    it('should handle very large positive numbers', () => {
      const result = calculateTzolkin(1000000);
      expect(result.tone).toBeGreaterThan(0);
      expect(result.tone).toBeLessThanOrEqual(13);
      expect(result.dayInCycle).toBeGreaterThan(0);
      expect(result.dayInCycle).toBeLessThanOrEqual(260);
    });

    it('should handle very large negative numbers', () => {
      const result = calculateTzolkin(-1000000);
      expect(result.tone).toBeGreaterThan(0);
      expect(result.tone).toBeLessThanOrEqual(13);
      expect(result.dayInCycle).toBeGreaterThan(0);
      expect(result.dayInCycle).toBeLessThanOrEqual(260);
    });
  });
});