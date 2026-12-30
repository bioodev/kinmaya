/**
 * @fileoverview Core type definitions for Maya calendar system
 * @description Complete type system for Maya calendar calculations and data structures
 */

import type {
  NAHUAL_NAMES,
  HAAB_MONTH_NAMES,
  LORDS_OF_NIGHT_NAMES,
  MAYA_NUMBERS,
} from '../core/constants.js';

/**
 * Maya day signs (nahuales) - 20 sacred day names
 */
export type NahualName = (typeof NAHUAL_NAMES)[number];

/**
 * Haab month names including Wayeb
 */
export type HaabMonthName = (typeof HAAB_MONTH_NAMES)[number];

/**
 * Lords of Night designations (G1-G9)
 */
export type LordOfNightName = (typeof LORDS_OF_NIGHT_NAMES)[number];

/**
 * Maya number names (1-13)
 */
export type MayaNumberName = (typeof MAYA_NUMBERS)[number];

/**
 * Maya directional colors
 */
export type MayaColor = 'RED' | 'WHITE' | 'BLACK' | 'YELLOW' | 'GREEN';

/**
 * Maya cardinal directions plus center
 */
export type MayaDirection = 'EAST' | 'NORTH' | 'WEST' | 'SOUTH' | 'CENTER';

/**
 * Maya elements
 */
export type MayaElement = 'FIRE' | 'AIR' | 'WATER' | 'EARTH' | 'ETHER';

/**
 * Tzolk'in date representation (260-day sacred calendar)
 */
export interface TzolkinDate {
  /** Tone/number (1-13) */
  readonly tone: number;
  /** Maya number name */
  readonly toneName: MayaNumberName;
  /** Day sign name */
  readonly nahual: NahualName;
  /** Day sign index (0-19) */
  readonly nahualIndex: number;
  /**
   * Position in the 260-day cycle counted from the creation date (1-260).
   * Day 0 of the Long Count (4 Ajaw) is 1. This is NOT the standard Kin number.
   */
  readonly dayInCycle: number;
  /** Standard Kin number (1-260): 1 Imix = 1, 13 Ajaw = 260 */
  readonly kin: number;
  /** Associated color */
  readonly color: MayaColor;
  /** Associated direction */
  readonly direction: MayaDirection;
  /** Associated element */
  readonly element: MayaElement;
}

/**
 * Haab date representation (365-day solar calendar)
 */
export interface HaabDate {
  /** Day number in month (0-19, or 0-4 for Wayeb) */
  readonly day: number;
  /** Month name */
  readonly month: HaabMonthName;
  /** Month index (0-18) */
  readonly monthIndex: number;
  /** Is this a Wayeb day */
  readonly isWayeb: boolean;
  /** Position in 365-day cycle (1-365) */
  readonly dayInYear: number;
}

/**
 * Long Count date representation
 */
export interface LongCountDate {
  /** Long Count coefficients [k'in, winal, tun, k'atun, bak'tun, ...] */
  readonly coefficients: readonly number[];
  /** Total days since creation date */
  readonly totalDays: number;
  /** Formatted string representation */
  readonly formatted: string;
  /** Current bak'tun */
  readonly baktun: number;
  /** Current k'atun */
  readonly katun: number;
  /** Current tun */
  readonly tun: number;
  /** Current winal */
  readonly winal: number;
  /** Current k'in */
  readonly kin: number;
}

/**
 * Calendar Round date (52-year cycle combining Tzolk'in and Haab)
 */
export interface CalendarRoundDate {
  /** Tzolk'in component */
  readonly tzolkin: TzolkinDate;
  /** Haab component */
  readonly haab: HaabDate;
  /** Position in 18,980-day cycle */
  readonly dayInCycle: number;
  /** Year bearer information */
  readonly yearBearer: YearBearerInfo;
}

/**
 * Year bearer information
 */
export interface YearBearerInfo {
  /** Year bearer nahual */
  readonly nahual: NahualName;
  /** Year bearer tone */
  readonly tone: number;
  /** Is this actually a year bearer day */
  readonly isYearBearer: boolean;
  /** Year bearer set index */
  readonly yearBearerIndex: number;
}

/**
 * Lord of the Night information (G-Series)
 */
export interface LordOfNightDate {
  /** G number (1-9) */
  readonly gNumber: number;
  /** G designation name */
  readonly name: LordOfNightName;
  /** Position in 9-day cycle */
  readonly dayInCycle: number;
  /** Traditional deity name if known */
  readonly deityName?: string;
}

/**
 * Complete Maya date with all calendar systems
 */
export interface MayaDate {
  /** Gregorian date */
  readonly gregorian: Date;
  /** Julian Day Number */
  readonly julianDay: number;
  /** Days since GMT correlation */
  readonly daysSinceCorrelation: number;
  /** Tzolk'in date */
  readonly tzolkin: TzolkinDate;
  /** Haab date */
  readonly haab: HaabDate;
  /** Long Count date */
  readonly longCount: LongCountDate;
  /** Calendar Round */
  readonly calendarRound: CalendarRoundDate;
  /** Lord of the Night */
  readonly lordOfNight: LordOfNightDate;
  /** Distance Number from correlation */
  readonly distanceNumber: number;
}

/**
 * Maya engine configuration options
 */
export interface MayaEngineOptions {
  /** GMT correlation constant (default: 584283) */
  readonly correlation?: number;
  /** Enable caching for repeated calculations */
  readonly enableCache?: boolean;
  /** Cache size limit */
  readonly cacheSize?: number;
  /** Enable lookup tables for optimization */
  readonly enableLookupTables?: boolean;
  /** Year bearer set to use */
  readonly yearBearerSet?: 'CLASSIC' | 'MODERN';
}

/**
 * Calculation result with metadata
 */
export interface CalculationResult<T> {
  /** The calculated result */
  readonly result: T;
  /** Calculation timestamp */
  readonly timestamp: Date;
  /** Was result retrieved from cache */
  readonly fromCache: boolean;
  /** Calculation time in milliseconds */
  readonly calculationTime: number;
}

/**
 * Date conversion input types
 */
export type DateInput = Date | string | number;

/**
 * Validation result
 */
export interface ValidationResult {
  /** Is the input valid */
  readonly isValid: boolean;
  /** Error messages if invalid */
  readonly errors: readonly string[];
  /** Warnings (non-blocking) */
  readonly warnings: readonly string[];
}

/**
 * Maya calendar period names
 */
export type MayaPeriodName = 
  | 'kin' 
  | 'winal' 
  | 'tun' 
  | 'katun' 
  | 'baktun' 
  | 'piktun' 
  | 'kalabtun' 
  | 'kinchiltun' 
  | 'alautun';

/**
 * Distance Number for calculating intervals between dates
 */
export interface DistanceNumber {
  /** Distance in days */
  readonly days: number;
  /** Distance as Long Count periods */
  readonly longCount: readonly number[];
  /** Formatted string representation */
  readonly formatted: string;
  /** Sign (positive or negative) */
  readonly sign: 1 | -1;
}

/**
 * Search criteria for finding dates
 */
export interface DateSearchCriteria {
  /** Tzolk'in criteria */
  readonly tzolkin?: {
    readonly tone?: number;
    readonly nahual?: NahualName;
  };
  /** Haab criteria */
  readonly haab?: {
    readonly day?: number;
    readonly month?: HaabMonthName;
  };
  /** Date range */
  readonly range?: {
    readonly start: DateInput;
    readonly end: DateInput;
  };
  /** Maximum results */
  readonly limit?: number;
}

/**
 * Cultural interpretation data
 */
export interface CulturalData {
  /** Traditional Maya meaning */
  readonly traditionalMeaning: string;
  /** Associated deities */
  readonly deities: readonly string[];
  /** Ceremonial significance */
  readonly ceremonialUse: readonly string[];
  /** Agricultural associations */
  readonly agricultural: readonly string[];
  /** Astronomical correlations */
  readonly astronomical: readonly string[];
}

/**
 * Error types for Maya calendar calculations
 */
export type MayaCalendarError = 
  | 'INVALID_DATE'
  | 'INVALID_LONG_COUNT'
  | 'INVALID_TZOLKIN'
  | 'INVALID_HAAB'
  | 'CORRELATION_ERROR'
  | 'CALCULATION_OVERFLOW'
  | 'CACHE_ERROR';

/**
 * Maya calendar calculation error
 */
export interface MayaError extends Error {
  readonly type: MayaCalendarError;
  readonly details?: Record<string, unknown>;
}