/**
 * @fileoverview Enumerations for Maya calendar system
 * @description Type-safe enums for Maya calendar constants and options
 */

/**
 * Maya calendar correlation options
 */
export enum CorrelationType {
  /** Goodman-Martinez-Thompson correlation (584,283) - Standard */
  GMT = 584283,
  /** Modified Thompson correlation */
  MODIFIED_THOMPSON = 584284,
  /** Martinez Hernandez correlation */
  MARTINEZ = 584285,
  /** Lounsbury correlation */
  LOUNSBURY = 584285,
  /** Edmonson correlation */
  EDMONSON = 584285,
}

/**
 * Maya calculation precision levels
 */
export enum PrecisionLevel {
  /** Basic calculations - adequate for most uses */
  BASIC = 'basic',
  /** Standard precision - recommended for applications */
  STANDARD = 'standard',
  /** High precision - for academic research */
  HIGH = 'high',
  /** Maximum precision - for specialized calculations */
  MAXIMUM = 'maximum',
}

/**
 * Maya date format styles
 */
export enum DateFormat {
  /** Short format: 9.17.0.0.0 */
  SHORT = 'short',
  /** Long format with period names: 9 bak'tun 17 k'atun 0 tun 0 winal 0 k'in */
  LONG = 'long',
  /** Traditional Maya notation */
  TRADITIONAL = 'traditional',
  /** Academic notation with dots and parentheses */
  ACADEMIC = 'academic',
}

/**
 * Calendar system types
 */
export enum CalendarSystem {
  /** 260-day sacred calendar */
  TZOLKIN = 'tzolkin',
  /** 365-day solar calendar */
  HAAB = 'haab',
  /** Long Count system */
  LONG_COUNT = 'long_count',
  /** 52-year Calendar Round */
  CALENDAR_ROUND = 'calendar_round',
  /** Lords of Night (G-Series) */
  LORDS_OF_NIGHT = 'lords_of_night',
  /** Venus table calculations */
  VENUS = 'venus',
  /** Lunar series */
  LUNAR = 'lunar',
  /** 819-day calendar */
  CALENDAR_819 = 'calendar_819',
}

/**
 * Maya cultural periods
 */
export enum MayaPeriod {
  /** Pre-Classic period (2000 BCE - 250 CE) */
  PRECLASSIC = 'preclassic',
  /** Classic period (250 - 900 CE) */
  CLASSIC = 'classic',
  /** Post-Classic period (900 - 1500 CE) */
  POSTCLASSIC = 'postclassic',
  /** Colonial period (1500 - 1821 CE) */
  COLONIAL = 'colonial',
  /** Modern period (1821 CE - present) */
  MODERN = 'modern',
}

/**
 * Maya regions with different calendar traditions
 */
export enum MayaRegion {
  /** Guatemala Highlands */
  HIGHLANDS = 'highlands',
  /** Yucatan Peninsula */
  YUCATAN = 'yucatan',
  /** Chiapas region */
  CHIAPAS = 'chiapas',
  /** Pacific Coast */
  PACIFIC_COAST = 'pacific_coast',
  /** Peten region */
  PETEN = 'peten',
  /** Central Mexico (influenced) */
  CENTRAL_MEXICO = 'central_mexico',
}

/**
 * Calculation optimization levels
 */
export enum OptimizationLevel {
  /** No optimization - pure calculation */
  NONE = 'none',
  /** Basic caching */
  BASIC_CACHE = 'basic_cache',
  /** Lookup tables for common calculations */
  LOOKUP_TABLES = 'lookup_tables',
  /** Full optimization with pre-computation */
  FULL = 'full',
}

/**
 * Maya astronomical events
 */
export enum AstronomicalEvent {
  /** Solar eclipse */
  SOLAR_ECLIPSE = 'solar_eclipse',
  /** Lunar eclipse */
  LUNAR_ECLIPSE = 'lunar_eclipse',
  /** Venus superior conjunction */
  VENUS_SUPERIOR_CONJUNCTION = 'venus_superior_conjunction',
  /** Venus inferior conjunction */
  VENUS_INFERIOR_CONJUNCTION = 'venus_inferior_conjunction',
  /** Venus maximum elongation east */
  VENUS_MAX_ELONGATION_EAST = 'venus_max_elongation_east',
  /** Venus maximum elongation west */
  VENUS_MAX_ELONGATION_WEST = 'venus_max_elongation_west',
  /** Equinox */
  EQUINOX = 'equinox',
  /** Solstice */
  SOLSTICE = 'solstice',
  /** Zenith passage */
  ZENITH_PASSAGE = 'zenith_passage',
}

/**
 * Maya ceremonial contexts
 */
export enum CeremonialContext {
  /** Personal/individual ceremony */
  PERSONAL = 'personal',
  /** Family ceremony */
  FAMILY = 'family',
  /** Community ceremony */
  COMMUNITY = 'community',
  /** Agricultural ceremony */
  AGRICULTURAL = 'agricultural',
  /** Healing ceremony */
  HEALING = 'healing',
  /** New Year ceremony */
  NEW_YEAR = 'new_year',
  /** Life transition ceremony */
  LIFE_TRANSITION = 'life_transition',
  /** Astronomical observation */
  ASTRONOMICAL = 'astronomical',
}

/**
 * Validation strictness levels
 */
export enum ValidationLevel {
  /** Minimal validation - performance optimized */
  MINIMAL = 'minimal',
  /** Standard validation - recommended */
  STANDARD = 'standard',
  /** Strict validation - academic use */
  STRICT = 'strict',
  /** Pedantic validation - debugging */
  PEDANTIC = 'pedantic',
}

/**
 * Output language options
 */
export enum OutputLanguage {
  /** English */
  ENGLISH = 'en',
  /** Spanish */
  SPANISH = 'es',
  /** Yucatec Maya */
  YUCATEC = 'yua',
  /** K'iche' Maya */
  KICHE = 'quc',
  /** Q'eqchi' Maya */
  QEQCHI = 'kek',
  /** Mam Maya */
  MAM = 'mam',
}

/**
 * Cache strategy options
 */
export enum CacheStrategy {
  /** No caching */
  NONE = 'none',
  /** Least Recently Used */
  LRU = 'lru',
  /** Time-based expiration */
  TTL = 'ttl',
  /** Most Recently Used */
  MRU = 'mru',
  /** First In, First Out */
  FIFO = 'fifo',
}

/**
 * Error severity levels
 */
export enum ErrorSeverity {
  /** Info - not an error */
  INFO = 'info',
  /** Warning - proceed with caution */
  WARNING = 'warning',
  /** Error - calculation failed */
  ERROR = 'error',
  /** Critical - system issue */
  CRITICAL = 'critical',
}

/**
 * Cultural sensitivity levels for interpretations
 */
export enum CulturalSensitivity {
  /** Academic/historical only */
  ACADEMIC = 'academic',
  /** Respectful contemporary interpretation */
  RESPECTFUL = 'respectful',
  /** Traditional community perspective */
  TRADITIONAL = 'traditional',
  /** Modern spiritual adaptation */
  MODERN_SPIRITUAL = 'modern_spiritual',
}