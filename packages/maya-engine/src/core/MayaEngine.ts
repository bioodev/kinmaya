/**
 * @fileoverview Main MayaEngine class
 * @description Complete Maya calendar calculation engine integrating all systems
 */

import { GMT_CORRELATION, CALENDAR_CYCLES } from './constants.js';
import { calculateTzolkin } from '../calculations/tzolkin.js';
import { calculateHaab } from '../calculations/haab.js';
import { calculateLongCount } from '../calculations/longcount.js';
import { calculateCalendarRound } from '../calculations/calendar-round.js';
import { calculateLordOfNight } from '../calculations/lords-of-night.js';
import { 
  normalizeDate, 
  dateToMayaDays, 
  mayaDaysToDate,
  validateMayaDateRange 
} from '../utils/converters.js';
import type {
  MayaDate,
  MayaEngineOptions,
  DateInput,
  CalculationResult,
  ValidationResult,
  DateSearchCriteria,
  NahualName,
  HaabMonthName,
} from '../types/interfaces.js';
import { CorrelationType, CacheStrategy } from '../types/enums.js';

/**
 * Main Maya Engine class for all calendar calculations
 */
export class MayaEngine {
  private readonly correlation: number;
  private readonly cache: Map<string, CalculationResult<MayaDate>> | null;
  private readonly maxCacheSize: number;
  private readonly enableLookupTables: boolean;

  constructor(options: MayaEngineOptions = {}) {
    this.correlation = options.correlation ?? GMT_CORRELATION;
    this.maxCacheSize = options.cacheSize ?? 1000;
    this.enableLookupTables = options.enableLookupTables ?? false;
    
    // Initialize cache if enabled
    this.cache = options.enableCache ? new Map() : null;
  }

  /**
   * Calculate complete Maya date from various input types
   * @param input - Date input (Date, string, or timestamp)
   * @returns Complete Maya date with all calendar systems
   */
  calculateMayaDate(input: DateInput): CalculationResult<MayaDate> {
    const startTime = performance.now();
    
    try {
      // Normalize input to consistent format
      const gregorianDate = normalizeDate(input);
      
      // Check cache first
      const cacheKey = this.getCacheKey(gregorianDate);
      if (this.cache?.has(cacheKey)) {
        const cached = this.cache.get(cacheKey)!;
        return {
          ...cached,
          fromCache: true,
          calculationTime: performance.now() - startTime,
        };
      }

      // Validate date range
      const validation = validateMayaDateRange(gregorianDate);
      if (!validation.isValid) {
        throw new Error(`Invalid date: ${validation.errors.join(', ')}`);
      }

      // Calculate Maya date
      const mayaDate = this.computeMayaDate(gregorianDate);
      
      const result: CalculationResult<MayaDate> = {
        result: mayaDate,
        timestamp: new Date(),
        fromCache: false,
        calculationTime: performance.now() - startTime,
      };

      // Cache the result
      this.cacheResult(cacheKey, result);

      return result;

    } catch (error) {
      throw new Error(`Maya date calculation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Calculate Maya date for today
   * @returns Today's Maya date
   */
  calculateToday(): CalculationResult<MayaDate> {
    return this.calculateMayaDate(new Date());
  }

  /**
   * Find dates matching specific criteria
   * @param criteria - Search criteria
   * @returns Array of matching dates
   */
  findDates(criteria: DateSearchCriteria): DateInput[] {
    const results: DateInput[] = [];
    const range = criteria.range;
    
    if (!range) {
      throw new Error('Date range is required for search');
    }

    const startDays = dateToMayaDays(range.start);
    const endDays = dateToMayaDays(range.end);
    const limit = criteria.limit ?? 100;

    // Search through the range day by day
    for (let days = startDays; days <= endDays && results.length < limit; days++) {
      if (this.matchesCriteria(days, criteria)) {
        results.push(mayaDaysToDate(days));
      }
    }

    return results;
  }

  /**
   * Calculate distance between two dates
   * @param date1 - First date
   * @param date2 - Second date
   * @returns Distance information
   */
  calculateDistance(date1: DateInput, date2: DateInput): {
    days: number;
    tzolkinCycles: number;
    haabCycles: number;
    calendarRoundCycles: number;
  } {
    const days1 = dateToMayaDays(date1);
    const days2 = dateToMayaDays(date2);
    const distance = Math.abs(days2 - days1);

    return {
      days: distance,
      tzolkinCycles: distance / CALENDAR_CYCLES.TZOLKIN_DAYS,
      haabCycles: distance / CALENDAR_CYCLES.HAAB_DAYS,
      calendarRoundCycles: distance / CALENDAR_CYCLES.CALENDAR_ROUND_DAYS,
    };
  }

  /**
   * Validate the engine's calculations against known historical dates
   * @returns Validation result
   */
  validateAccuracy(): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Test correlation date (should be 4 Ajaw 8 Kumk'u)
    try {
      const correlationResult = this.calculateMayaDate(new Date(-3113, 7, 11)); // Aug 11, 3114 BCE
      const maya = correlationResult.result;
      
      if (maya.tzolkin.tone !== 4 || maya.tzolkin.nahual !== 'AJAW') {
        errors.push('Correlation date Tzolk\'in validation failed');
      }
      
      if (maya.haab.day !== 8 || maya.haab.month !== 'KUMKU') {
        errors.push('Correlation date Haab validation failed');
      }
    } catch (error) {
      errors.push(`Correlation date calculation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    // Test end of 13th Bak'tun (December 21, 2012)
    try {
      const baktunEndResult = this.calculateMayaDate(new Date(2012, 11, 21));
      const maya = baktunEndResult.result;
      
      if (maya.longCount.baktun !== 13 || maya.longCount.katun !== 0) {
        warnings.push('13th Bak\'tun end date may be incorrect');
      }
    } catch (error) {
      warnings.push(`13th Bak'tun validation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  }

  /**
   * Get engine statistics and performance info
   * @returns Engine statistics
   */
  getStatistics(): {
    correlation: number;
    cacheEnabled: boolean;
    cacheSize: number;
    maxCacheSize: number;
    cacheHitRate: number;
    lookupTablesEnabled: boolean;
  } {
    return {
      correlation: this.correlation,
      cacheEnabled: this.cache !== null,
      cacheSize: this.cache?.size ?? 0,
      maxCacheSize: this.maxCacheSize,
      cacheHitRate: 0, // TODO: Implement hit rate tracking
      lookupTablesEnabled: this.enableLookupTables,
    };
  }

  /**
   * Clear the calculation cache
   */
  clearCache(): void {
    this.cache?.clear();
  }

  /**
   * Core Maya date computation
   * @param gregorianDate - Normalized gregorian date
   * @returns Complete Maya date
   */
  private computeMayaDate(gregorianDate: Date): MayaDate {
    // Convert to days since correlation
    const daysSinceCorrelation = dateToMayaDays(gregorianDate);
    
    // Calculate all calendar systems
    const tzolkin = calculateTzolkin(daysSinceCorrelation);
    const haab = calculateHaab(daysSinceCorrelation);
    const longCount = calculateLongCount(daysSinceCorrelation);
    const calendarRound = calculateCalendarRound(daysSinceCorrelation);
    const lordOfNight = calculateLordOfNight(daysSinceCorrelation);

    // Calculate Julian Day Number for astronomical calculations
    const julianDay = daysSinceCorrelation + this.correlation;

    return {
      gregorian: new Date(gregorianDate),
      julianDay,
      daysSinceCorrelation,
      tzolkin,
      haab,
      longCount,
      calendarRound,
      lordOfNight,
      distanceNumber: daysSinceCorrelation,
    };
  }

  /**
   * Check if a day matches search criteria
   * @param days - Days since correlation
   * @param criteria - Search criteria
   * @returns True if matches
   */
  private matchesCriteria(days: number, criteria: DateSearchCriteria): boolean {
    if (criteria.tzolkin) {
      const tzolkin = calculateTzolkin(days);
      if (criteria.tzolkin.tone && tzolkin.tone !== criteria.tzolkin.tone) return false;
      if (criteria.tzolkin.nahual && tzolkin.nahual !== criteria.tzolkin.nahual) return false;
    }

    if (criteria.haab) {
      const haab = calculateHaab(days);
      if (criteria.haab.day !== undefined && haab.day !== criteria.haab.day) return false;
      if (criteria.haab.month && haab.month !== criteria.haab.month) return false;
    }

    return true;
  }

  /**
   * Generate cache key for a date
   * @param date - Gregorian date
   * @returns Cache key string
   */
  private getCacheKey(date: Date): string {
    return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
  }

  /**
   * Cache a calculation result
   * @param key - Cache key
   * @param result - Calculation result
   */
  private cacheResult(key: string, result: CalculationResult<MayaDate>): void {
    if (!this.cache) return;

    // Implement LRU eviction if cache is full
    if (this.cache.size >= this.maxCacheSize) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey) {
        this.cache.delete(firstKey);
      }
    }

    this.cache.set(key, result);
  }
}

/**
 * Create a new MayaEngine instance with default settings
 * @param options - Optional configuration
 * @returns New MayaEngine instance
 */
export function createMayaEngine(options?: MayaEngineOptions): MayaEngine {
  return new MayaEngine(options);
}

/**
 * Create a high-performance MayaEngine with optimizations enabled
 * @returns Optimized MayaEngine instance
 */
export function createOptimizedMayaEngine(): MayaEngine {
  return new MayaEngine({
    enableCache: true,
    cacheSize: 5000,
    enableLookupTables: true,
    correlation: GMT_CORRELATION,
  });
}