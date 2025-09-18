/**
 * @fileoverview Core Maya calendar constants based on GMT correlation
 * @description Fundamental constants for Maya calendar calculations using the
 * academically validated GMT correlation (584,283)
 */

/**
 * GMT Correlation constant - The foundation of Maya calendar calculations
 * This value represents the Julian Day Number (JDN) corresponding to
 * 0.0.0.0.0 4 Ajaw 8 Kumku (August 11, 3114 BCE in the proleptic Gregorian calendar)
 */
export const GMT_CORRELATION = 584283;

/**
 * Maya calendar cycle lengths
 */
export const CALENDAR_CYCLES = {
  /** Tzolk'in sacred calendar - 260 days */
  TZOLKIN_DAYS: 260,
  /** Haab solar calendar - 365 days */
  HAAB_DAYS: 365,
  /** Calendar Round cycle - 18,980 days (52 Haab years) */
  CALENDAR_ROUND_DAYS: 18980,
  /** Days in a Haab month */
  HAAB_MONTH_DAYS: 20,
  /** Number of regular Haab months */
  HAAB_MONTHS: 18,
  /** Wayeb days at end of Haab year */
  WAYEB_DAYS: 5,
  /** Tzolk'in number cycle */
  TZOLKIN_NUMBERS: 13,
  /** Tzolk'in name cycle */
  TZOLKIN_NAMES: 20,
  /** Lords of Night cycle */
  LORDS_OF_NIGHT: 9,
} as const;

/**
 * Long Count period multipliers (vigesimal system with tun exception)
 * Each position represents: [k'in, winal, tun, k'atun, bak'tun, ...]
 */
export const LONG_COUNT_MULTIPLIERS = [
  1,        // k'in (day)
  20,       // winal (20 days)
  360,      // tun (18 winals = 360 days, NOT 400!)
  7200,     // k'atun (20 tuns)
  144000,   // bak'tun (20 k'atuns)
  2880000,  // piktun (20 bak'tuns)
  57600000, // kalabtun (20 piktuns)
  1152000000, // kinchiltun (20 kalabtuns)
  23040000000, // alautun (20 kinchiltuns)
] as const;

/**
 * The 20 Maya day signs (nahuales) in traditional order
 * Each corresponds to a specific energy and meaning in Maya cosmology
 */
export const NAHUAL_NAMES = [
  'IMIX',     // Crocodile/Earth - Primordial energy
  'IK',       // Wind - Communication, spirit
  'AKBAL',    // Night - Introspection, mystery
  'KAN',      // Seed - Potential, fertility
  'CHICCHAN', // Serpent - Life force, kundalini
  'KIMI',     // Death - Transformation, renewal
  'MANIK',    // Deer - Leadership, nobility
  'LAMAT',    // Rabbit/Venus - Abundance, art
  'MULUC',    // Water - Emotions, purification
  'OK',       // Dog - Loyalty, spiritual guide
  'CHUEN',    // Monkey - Art, creativity
  'EB',       // Road - Destiny, responsibility
  'BEN',      // Reed - Home, authority
  'IX',       // Jaguar - Shamanism, magic
  'MEN',      // Eagle - Vision, spirituality
  'KIB',      // Owl - Wisdom, forgiveness
  'KABAN',    // Earth - Thought, synchronicity
  'ETZNAB',   // Flint - Truth, cutting illusions
  'KAWAK',    // Storm - Purification, change
  'AJAW',     // Lord/Sun - Illumination, mastery
] as const;

/**
 * The 18 Haab months plus Wayeb
 */
export const HAAB_MONTH_NAMES = [
  'POP',      // Mat
  'WO',       // Black
  'SIP',      // Red
  'SOTZ',     // Bat
  'SEK',      // Skull
  'XUL',      // End
  'YAXKIN',   // New sun
  'MOL',      // Gathering
  'CHEN',     // Well
  'YAX',      // Green/first
  'SAK',      // White
  'KEH',      // Deer
  'MAK',      // Cover
  'KANKIN',   // Yellow sun
  'MUWAN',    // Hawk
  'PAX',      // Planting time
  'KAYAB',    // Turtle
  'KUMKU',    // Granary
  'WAYEB',    // Unlucky days
] as const;

/**
 * Maya directional colors and associations
 */
export const MAYA_DIRECTIONS = {
  EAST: {
    color: 'RED',
    nahual: 'CHAC',
    element: 'FIRE',
  },
  NORTH: {
    color: 'WHITE',
    nahual: 'SAK',
    element: 'AIR',
  },
  WEST: {
    color: 'BLACK',
    nahual: 'EK',
    element: 'WATER',
  },
  SOUTH: {
    color: 'YELLOW',
    nahual: 'KAN',
    element: 'EARTH',
  },
  CENTER: {
    color: 'GREEN',
    nahual: 'YAX',
    element: 'ETHER',
  },
} as const;

/**
 * Traditional Maya number names (1-13) in Yucatec Maya
 */
export const MAYA_NUMBERS = [
  'HUN',      // 1
  'KA',       // 2
  'OX',       // 3
  'KAN',      // 4
  'HO',       // 5
  'UAK',      // 6
  'UUK',      // 7
  'UAXAK',    // 8
  'BOLON',    // 9
  'LAJUN',    // 10
  'OXLAJUN',  // 11
  'KABLAJUN', // 12
  'OXLAJUN',  // 13
] as const;

/**
 * Lords of the Night (G-Series) sequence
 * Each day is ruled by one of 9 Lords in continuous cycle
 */
export const LORDS_OF_NIGHT_NAMES = [
  'G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7', 'G8', 'G9'
] as const;

/**
 * Year bearer sets - different Maya regions used different year bearers
 */
export const YEAR_BEARERS = {
  /** Classic period year bearers */
  CLASSIC: ['IK', 'MANIK', 'EB', 'KABAN'],
  /** Modern Maya highlands */
  MODERN: ['AKBAL', 'LAMAT', 'BEN', 'ETZNAB'],
} as const;

/**
 * Astronomical constants used by Maya astronomers
 */
export const MAYA_ASTRONOMY = {
  /** Venus synodic period in days (modern: 583.92) */
  VENUS_CYCLE: 584,
  /** Lunar month in days (modern: 29.53059) */
  LUNAR_MONTH: 29.53,
  /** Solar year in days (modern: 365.2422) */
  SOLAR_YEAR: 365.242,
  /** Eclipse warning period in days */
  ECLIPSE_CYCLE: 177,
  /** Venus visibility cycles */
  VENUS_VISIBLE_MORNING: 263,
  VENUS_INVISIBLE_SUPERIOR: 50,
  VENUS_VISIBLE_EVENING: 263,
  VENUS_INVISIBLE_INFERIOR: 8,
} as const;