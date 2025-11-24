import { useTranslation } from 'react-i18next'
import { getAcademicTerm } from '@/i18n'

/**
 * Hook for academic Maya calendar terminology
 * Ensures scientific precision across translations
 */
export function useAcademicTerms() {
  const { t } = useTranslation('calculations', { keyPrefix: 'academic_terms' })

  // Academic invariants that should never be translated
  const getInvariantTerm = (term: keyof typeof ACADEMIC_INVARIANTS): string => {
    return ACADEMIC_INVARIANTS[term]
  }

  // Academic terms with precise translations
  const getAcademicTranslation = (key: string): string => {
    return t(key) || getAcademicTerm(key)
  }

  return {
    // GMT Correlation (always invariant)
    gmtCorrelation: getInvariantTerm('GMT_CORRELATION'),

    // JDN (always invariant)
    julianDayNumber: getInvariantTerm('JULIAN_DAY_NUMBER'),

    // Algorithm name (always invariant)
    fliegelVanFlandern: getInvariantTerm('FLIEGEL_VAN_FLANDERN'),

    // Academic precision (always invariant)
    academicPrecision: getInvariantTerm('ACADEMIC_PRECISION'),

    // Creation date JDN (always invariant)
    creationJDN: getInvariantTerm('CREATION_JDN'),

    // Translatable academic terms
    creationDate: getAcademicTranslation('creation_date'),
    endOfCycle: getAcademicTranslation('end_of_cycle'),
    canonicalVector: getAcademicTranslation('canonical_vector'),
    vigesimalSystem: getAcademicTranslation('vigesimal_system'),
    modularArithmetic: getAcademicTranslation('modular_arithmetic'),

    // Engine operations
    dateConversion: t('engine_operations.date_conversion'),
    calculationEngine: t('engine_operations.calculation_engine'),
    cacheEnabled: t('engine_operations.cache_enabled'),
    optimization: t('engine_operations.optimization'),
    validation: t('engine_operations.validation'),
    precision: t('engine_operations.precision'),
    algorithm: t('engine_operations.algorithm'),
    computation: t('engine_operations.computation'),

    // Calculation states
    initializing: t('calculation_states.initializing'),
    processing: t('calculation_states.processing'),
    validating: t('calculation_states.validating'),
    completed: t('calculation_states.completed'),
    cached: t('calculation_states.cached'),
    optimized: t('calculation_states.optimized'),

    // Error messages
    invalidDate: t('errors.invalid_date'),
    calculationFailed: t('errors.calculation_failed'),
    outOfRange: t('errors.out_of_range'),
    precisionError: t('errors.precision_error'),
    correlationMismatch: t('errors.correlation_mismatch'),

    // Results
    exactMatch: t('results.exact_match'),
    approximation: t('results.approximation'),
    validated: t('results.validated'),
    academicStandard: t('results.academic_standard'),
    culturallyAccurate: t('results.culturally_accurate'),

    // Helper function for custom academic terms
    getAcademicTerm: getAcademicTranslation,

    // Validation helper
    isAcademicInvariant: (term: string): boolean => {
      return Object.values(ACADEMIC_INVARIANTS).includes(term as any)
    }
  }
}

// Academic constants that must never be translated
const ACADEMIC_INVARIANTS = {
  GMT_CORRELATION: '584283',
  JULIAN_DAY_NUMBER: 'JDN',
  FLIEGEL_VAN_FLANDERN: 'Fliegel-van Flandern',
  CREATION_JDN: '584283',
  ACADEMIC_PRECISION: '±0 days'
} as const

// Type for academic term keys
export type AcademicTermKey = keyof ReturnType<typeof useAcademicTerms>

/**
 * Validation function to ensure academic precision
 * Used in tests and development
 */
export function validateAcademicPrecision(term: string, expected: string): boolean {
  if (Object.values(ACADEMIC_INVARIANTS).includes(expected as any)) {
    return term === expected
  }
  return true // Translatable terms are validated by i18n
}

/**
 * Academic reference helper
 * Provides standardized academic citations
 */
export function useAcademicReferences() {
  return {
    gmtCorrelationSource: 'Goodman-Martínez-Thompson Correlation (584283)',
    jdnAlgorithmSource: 'Fliegel & van Flandern (1968), Communications of the ACM',
    mayaCalendarSource: 'Smithsonian National Museum of the American Indian',
    astronomicalSource: 'US Naval Observatory Astronomical Applications',
    culturalValidation: 'Academia de Lenguas Mayas de Guatemala (ALMG)'
  }
}