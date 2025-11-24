import { useTranslation } from 'react-i18next'
import { getCurrentLanguage, getMayaName } from '@/i18n'

/**
 * Hook for authentic Maya names and cultural terminology
 * Provides Kaqchikel names when appropriate while maintaining academic accuracy
 */
export function useMayaNames() {
  const { t } = useTranslation('maya-calendar')
  const currentLang = getCurrentLanguage()
  const isKaqchikel = currentLang === 'kaq'

  // Get nahual name with cultural authenticity
  const getNahualName = (nahual: string, useAuthentic = false): string => {
    if (isKaqchikel && useAuthentic) {
      return getMayaName(nahual, true)
    }

    // Use translation key for standard names
    const normalizedKey = nahual.toLowerCase().replace(/[']/g, '')
    return t(`nahuales.${normalizedKey}`) || nahual
  }

  // Get tone name in Maya counting system
  const getToneName = (tone: number): string => {
    return t(`tones.${tone}`) || tone.toString()
  }

  // Get calendar system names
  const getCalendarSystemName = (system: string): string => {
    return t(`calendar_systems.${system}`) || system
  }

  // Get color names
  const getColorName = (color: string): string => {
    return t(`colors.${color}`) || color
  }

  // Get direction names
  const getDirectionName = (direction: string): string => {
    return t(`directions.${direction}`) || direction
  }

  // Get Haab month names
  const getHaabMonthName = (month: string): string => {
    const normalizedKey = month.toLowerCase().replace(/[']/g, '')
    return t(`haab_months.${normalizedKey}`) || month
  }

  // Complete nahual list with authentic Kaqchikel names
  const getAllNahuales = (): Array<{ original: string; kaqchikel: string; current: string }> => {
    const nahuales = [
      'Imix\'', 'Ik\'', 'Ak\'b\'al', 'K\'an', 'Chikchan', 'Kimi', 'Manik\'', 'Lamat',
      'Muluk', 'Ok', 'Chuwen', 'Eb\'', 'B\'en', 'Ix', 'Men', 'K\'ib\'', 'Kab\'an',
      'Etz\'nab\'', 'Kawak', 'Ajaw'
    ]

    return nahuales.map(nahual => ({
      original: nahual,
      kaqchikel: getMayaName(nahual, true),
      current: getNahualName(nahual, isKaqchikel)
    }))
  }

  // Complete tone list with Maya counting
  const getAllTones = (): Array<{ number: number; maya: string; current: string }> => {
    return Array.from({ length: 13 }, (_, i) => {
      const toneNumber = i + 1
      return {
        number: toneNumber,
        maya: getToneName(toneNumber),
        current: getToneName(toneNumber)
      }
    })
  }

  // Maya calendar concepts with cultural context
  const getMayaConcept = (concept: string): string => {
    return t(`maya_concepts.${concept}`) || concept
  }

  return {
    // Primary functions
    getNahualName,
    getToneName,
    getCalendarSystemName,
    getColorName,
    getDirectionName,
    getHaabMonthName,

    // Complete lists
    getAllNahuales,
    getAllTones,

    // Cultural concepts
    sacredCalendar: getMayaConcept('sacred_calendar'),
    solarCalendar: getMayaConcept('solar_calendar'),
    ceremonialCount: getMayaConcept('ceremonial_count'),
    daykeeper: getMayaConcept('daykeeper'), // Ajq'ij
    spiritualGuide: getMayaConcept('spiritual_guide'),
    energyPattern: getMayaConcept('energy_pattern'),
    cosmicOrder: getMayaConcept('cosmic_order'),
    temporalCycle: getMayaConcept('temporal_cycle'),

    // Calendar system names
    tzolkin: t('calendar_systems.tzolkin'),
    haab: t('calendar_systems.haab'),
    longCount: t('calendar_systems.long_count'),
    calendarRound: t('calendar_systems.calendar_round'),
    lordsOfNight: t('calendar_systems.lords_of_night'),

    // Long Count units
    baktun: t('long_count.baktun'),
    katun: t('long_count.katun'),
    tun: t('long_count.tun'),
    winal: t('long_count.winal'),
    kin: t('long_count.kin'),

    // Tzolk'in terminology
    day: t('tzolkin.day'),
    tone: t('tzolkin.tone'),
    nahual: t('tzolkin.nahual'),
    sacredCount: t('tzolkin.sacred_count'),
    dayInCycle: t('tzolkin.day_in_cycle'),
    solarSeal: t('tzolkin.solar_seal'),
    galacticTone: t('tzolkin.galactic_tone'),

    // Haab terminology
    month: t('haab.month'),
    dayOfMonth: t('haab.day_of_month'),
    wayeb: t('haab.wayeb'),

    // Calculation terms
    birthDate: t('calculations.birth_date'),
    mayaDate: t('calculations.maya_date'),
    gregorianDate: t('calculations.gregorian_date'),
    correlation: t('calculations.correlation'),
    julianDayNumber: t('calculations.julian_day_number'),
    daysElapsed: t('calculations.days_elapsed'),
    calculationResult: t('calculations.calculation_result'),
    conversion: t('calculations.conversion'),

    // Language context
    isKaqchikel,
    currentLanguage: currentLang,

    // Cultural authenticity helper
    getAuthenticName: (name: string) => getMayaName(name, isKaqchikel),

    // Validation helper for cultural accuracy
    isAuthenticMayaName: (name: string): boolean => {
      const authenticNames = getAllNahuales().map(n => n.kaqchikel)
      return authenticNames.includes(name)
    }
  }
}

/**
 * Cultural validation helper
 * Ensures Maya names maintain cultural authenticity
 */
export function useCulturalValidation() {
  const { getAllNahuales } = useMayaNames()

  return {
    // Validate nahual name authenticity
    validateNahualName: (name: string): { isValid: boolean; suggestion?: string } => {
      const nahuales = getAllNahuales()
      const validNames = nahuales.flatMap(n => [n.original, n.kaqchikel])

      if (validNames.includes(name)) {
        return { isValid: true }
      }

      // Find closest match
      const suggestion = validNames.find(validName =>
        validName.toLowerCase().includes(name.toLowerCase()) ||
        name.toLowerCase().includes(validName.toLowerCase())
      )

      return { isValid: false, suggestion }
    },

    // Get cultural context for nahual
    getNahualContext: (nahual: string) => {
      const nahuales = getAllNahuales()
      const found = nahuales.find(n =>
        n.original === nahual || n.kaqchikel === nahual || n.current === nahual
      )

      return found || { original: nahual, kaqchikel: nahual, current: nahual }
    },

    // ALMG validation indicator
    isALMGValidated: (name: string): boolean => {
      // Names validated by Academia de Lenguas Mayas de Guatemala
      const almgValidated = [
        'Imox', 'Iq\'', 'Aq\'ab\'al', 'K\'at', 'Kan', 'Kame', 'Kej', 'Q\'anil',
        'Toj', 'Tz\'i\'', 'B\'atz\'', 'E', 'Aj', 'Ix', 'Tz\'ikin', 'Ajmaq',
        'No\'j', 'Tijax', 'Kawoq', 'Ajpu'
      ]
      return almgValidated.includes(name)
    }
  }
}