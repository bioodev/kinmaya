import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

// Import Spanish resources (primary language)
import esCommon from './resources/es/common.json'
import esMayaCalendar from './resources/es/maya-calendar.json'
import esComponents from './resources/es/components.json'
import esCalculations from './resources/es/calculations.json'

// Import English resources
import enCommon from './resources/en/common.json'
import enMayaCalendar from './resources/en/maya-calendar.json'
import enComponents from './resources/en/components.json'
import enCalculations from './resources/en/calculations.json'

// Import Kaqchikel resources
import kaqCommon from './resources/kaq/common.json'
import kaqMayaCalendar from './resources/kaq/maya-calendar.json'

// Configure namespaces for lazy loading
const resources = {
  es: {
    common: esCommon,
    'maya-calendar': esMayaCalendar,
    components: esComponents,
    calculations: esCalculations
  },
  en: {
    common: enCommon,
    'maya-calendar': enMayaCalendar,
    components: enComponents,
    calculations: enCalculations
  },
  kaq: {
    common: kaqCommon,
    'maya-calendar': kaqMayaCalendar,
    // Kaqchikel uses Spanish for components and calculations
    // to maintain academic precision while providing authentic names
    components: esComponents,
    calculations: esCalculations
  }
}

// Initialize i18next
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    // Default language configuration
    fallbackLng: 'es', // Spanish as primary fallback
    lng: 'es', // Default to Spanish

    // Namespace configuration
    defaultNS: 'common',
    ns: ['common', 'maya-calendar', 'components', 'calculations'],

    // Resources
    resources,

    // Language detection configuration
    detection: {
      // Order of language detection methods
      order: ['localStorage', 'navigator', 'htmlTag'],

      // Cache user language selection
      caches: ['localStorage'],

      // Storage key for cached language
      lookupLocalStorage: 'kinmaya-language',

      // Don't detect from URL path or subdomain
      excludeCacheFor: ['cimode']
    },

    // Interpolation configuration
    interpolation: {
      escapeValue: false // React already does escaping
    },

    // Development options
    debug: import.meta.env.DEV,

    // React-specific options
    react: {
      useSuspense: false // Avoid suspense for better UX
    },

    // Missing key handling
    saveMissing: import.meta.env.DEV,
    missingKeyHandler: import.meta.env.DEV ? (lng, ns, key) => {
      console.warn(`Missing translation key: ${ns}:${key} for language: ${lng}`)
    } : undefined,

    // Pluralization (Maya languages have different plural rules)
    pluralSeparator: '_',
    contextSeparator: '_',

    // Performance optimizations
    load: 'languageOnly', // Don't load country-specific variants
    cleanCode: true,

    // Academic precision configuration
    returnEmptyString: false, // Always return key if translation missing
    returnNull: false,

    // Cultural sensitivity options
    keySeparator: '.', // Use dot notation for nested keys
    nsSeparator: ':' // Use colon for namespace separation
  })

// Mantiene <html lang> sincronizado con el idioma activo
const syncHtmlLang = (lng: string) => {
  document.documentElement.lang = lng || 'es'
}
i18n.on('languageChanged', syncHtmlLang)
syncHtmlLang(i18n.language)

// Export for external usage
export default i18n

// Export supported languages
export const SUPPORTED_LANGUAGES = ['es', 'en', 'kaq'] as const
export type SupportedLanguage = typeof SUPPORTED_LANGUAGES[number]

// Language metadata for UI display
export const LANGUAGE_METADATA = {
  es: {
    name: 'Español',
    nativeName: 'Español',
    flag: '🇪🇸',
    direction: 'ltr',
    isComplete: true
  },
  en: {
    name: 'English',
    nativeName: 'English',
    flag: '🇺🇸',
    direction: 'ltr',
    isComplete: true
  },
  kaq: {
    name: 'Kaqchikel',
    nativeName: 'Kaqchikel',
    flag: '🇬🇹',
    direction: 'ltr',
    isComplete: false // Partial translation for authentic Maya names
  }
} as const

// Utility function to change language with validation
export const changeLanguage = async (language: SupportedLanguage): Promise<void> => {
  if (!SUPPORTED_LANGUAGES.includes(language)) {
    console.warn(`Unsupported language: ${language}. Falling back to Spanish.`)
    language = 'es'
  }

  try {
    await i18n.changeLanguage(language)
    localStorage.setItem('kinmaya-language', language)
  } catch (error) {
    console.error('Failed to change language:', error)
    // Fallback to Spanish on error
    await i18n.changeLanguage('es')
  }
}

// Utility to get current language
export const getCurrentLanguage = (): SupportedLanguage => {
  const current = i18n.language || 'es'
  return SUPPORTED_LANGUAGES.includes(current as SupportedLanguage)
    ? current as SupportedLanguage
    : 'es'
}

// Academic precision helper - ensures certain terms are never translated
export const getAcademicTerm = (term: string): string => {
  const academicInvariants: Record<string, string> = {
    'GMT': 'GMT',
    '584283': '584283',
    'JDN': 'JDN',
    'Fliegel-van Flandern': 'Fliegel-van Flandern',
    'Tzolk\'in': 'Tzolk\'in',
    'Haab': 'Haab'
  }

  return academicInvariants[term] || term
}

// Cultural authenticity helper - Maya names in Kaqchikel when appropriate
export const getMayaName = (nahual: string, useKaqchikel = false): string => {
  if (!useKaqchikel || getCurrentLanguage() !== 'kaq') {
    return nahual
  }

  const kaqchikelNames: Record<string, string> = {
    'Imix\'': 'Imox',
    'Ik\'': 'Iq\'',
    'Ak\'b\'al': 'Aq\'ab\'al',
    'K\'an': 'K\'at',
    'Chikchan': 'Kan',
    'Kimi': 'Kame',
    'Manik\'': 'Kej',
    'Lamat': 'Q\'anil',
    'Muluk': 'Toj',
    'Ok': 'Tz\'i\'',
    'Chuwen': 'B\'atz\'',
    'Eb\'': 'E',
    'B\'en': 'Aj',
    'Ix': 'Ix',
    'Men': 'Tz\'ikin',
    'K\'ib\'': 'Ajmaq',
    'Kab\'an': 'No\'j',
    'Etz\'nab\'': 'Tijax',
    'Kawak': 'Kawoq',
    'Ajaw': 'Ajpu'
  }

  return kaqchikelNames[nahual] || nahual
}