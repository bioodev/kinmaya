import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown, Languages } from 'lucide-react'
import { changeLanguage, getCurrentLanguage, LANGUAGE_METADATA, type SupportedLanguage } from '@/i18n'

interface LanguageSelectorProps {
  variant?: 'compact' | 'full' | 'icon'
  showFlags?: boolean
  className?: string
}

export function LanguageSelector({
  variant = 'compact',
  showFlags = true,
  className = ''
}: LanguageSelectorProps) {
  const { t } = useTranslation('components', { keyPrefix: 'language_selector' })
  const [isOpen, setIsOpen] = useState(false)
  const [isChanging, setIsChanging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const currentLang = getCurrentLanguage()
  const currentMeta = LANGUAGE_METADATA[currentLang]

  const handleLanguageChange = async (language: SupportedLanguage) => {
    if (language === currentLang) {
      setIsOpen(false)
      return
    }

    setIsChanging(true)
    try {
      await changeLanguage(language)
      setIsOpen(false)
    } catch (error) {
      console.error('Failed to change language:', error)
    } finally {
      setIsChanging(false)
    }
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    if (isOpen && (variant === 'compact' || variant === 'icon')) {
      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setIsOpen(false)
        }
      }
      document.addEventListener('click', handleClickOutside)
      return () => document.removeEventListener('click', handleClickOutside)
    }
  }, [isOpen, variant])

  if (variant === 'icon') {
    return (
      <div ref={containerRef} className={`relative ${className}`} data-language-selector>
        <button
          onClick={() => setIsOpen(!isOpen)}
          disabled={isChanging}
          className="flex items-center justify-center p-2 text-muted-foreground hover:text-foreground rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label={t('change_language')}
          title={currentMeta.nativeName}
        >
          <Languages className="w-4 h-4" />
        </button>

        {isOpen && (
          <div className="absolute top-full right-0 mt-1 bg-popover border border-border rounded-lg shadow-lg z-50 min-w-[200px]">
            {Object.entries(LANGUAGE_METADATA).filter(([code]) => code !== 'kaq').map(([code, meta]) => (
              <button
                key={code}
                onClick={() => handleLanguageChange(code as SupportedLanguage)}
                disabled={isChanging}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-accent hover:text-accent-foreground disabled:opacity-50 disabled:cursor-not-allowed first:rounded-t-lg last:rounded-b-lg transition-colors ${code === currentLang ? 'bg-primary text-primary-foreground' : 'text-popover-foreground'
                  }`}
              >
                {showFlags && (
                  <span className="text-lg" role="img" aria-label={meta.name}>
                    {meta.flag}
                  </span>
                )}
                <div className="flex-1 text-left">
                  <div className="font-medium">{meta.nativeName}</div>
                </div>
                {code === currentLang && (
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    )
  }

  if (variant === 'compact') {
    return (
      <div ref={containerRef} className={`relative ${className}`} data-language-selector>
        <button
          onClick={() => setIsOpen(!isOpen)}
          disabled={isChanging}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-background border border-border rounded-lg hover:bg-accent hover:text-accent-foreground disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-colors"
          aria-label={t('change_language')}
        >
          {showFlags && (
            <span className="text-lg" role="img" aria-label={currentMeta.name}>
              {currentMeta.flag}
            </span>
          )}
          <span className="font-medium">{currentMeta.nativeName}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 mt-1 bg-popover border border-border rounded-lg shadow-lg z-50 min-w-full">
            {Object.entries(LANGUAGE_METADATA).filter(([code]) => code !== 'kaq').map(([code, meta]) => (
              <button
                key={code}
                onClick={() => handleLanguageChange(code as SupportedLanguage)}
                disabled={isChanging}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-accent hover:text-accent-foreground disabled:opacity-50 disabled:cursor-not-allowed first:rounded-t-lg last:rounded-b-lg transition-colors ${code === currentLang ? 'bg-primary text-primary-foreground' : 'text-popover-foreground'
                  }`}
              >
                {showFlags && (
                  <span className="text-lg" role="img" aria-label={meta.name}>
                    {meta.flag}
                  </span>
                )}
                <div className="flex-1 text-left">
                  <div className="font-medium">{meta.nativeName}</div>
                  <div className="text-xs text-muted-foreground">{meta.name}</div>
                </div>
                {!meta.isComplete && (
                  <span className="text-xs text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30 px-2 py-1 rounded">
                    Parcial
                  </span>
                )}
                {code === currentLang && (
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    )
  }

  // Full variant
  return (
    <div ref={containerRef} className={`maya-card p-6 ${className}`} data-language-selector>
      <div className="flex items-center gap-2 mb-4">
        <Languages className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold">{t('change_language')}</h3>
      </div>

      <div className="space-y-2">
        {Object.entries(LANGUAGE_METADATA).filter(([code]) => code !== 'kaq').map(([code, meta]) => (
          <button
            key={code}
            onClick={() => handleLanguageChange(code as SupportedLanguage)}
            disabled={isChanging}
            className={`w-full flex items-center gap-4 p-4 rounded-lg border transition-all disabled:opacity-50 disabled:cursor-not-allowed ${code === currentLang
              ? 'border-primary/30 bg-primary/10 text-primary'
              : 'border-border hover:border-ring hover:bg-accent'
              }`}
          >
            {showFlags && (
              <span className="text-2xl" role="img" aria-label={meta.name}>
                {meta.flag}
              </span>
            )}
            <div className="flex-1 text-left">
              <div className="font-semibold text-lg">{meta.nativeName}</div>
              <div className="text-sm text-muted-foreground">{meta.name}</div>
              {code === 'kaq' && (
                <div className="text-xs text-muted-foreground mt-1">
                  Nombres maya auténticos • Authentic Maya names
                </div>
              )}
            </div>
            <div className="flex flex-col items-end gap-2">
              {!meta.isComplete && (
                <span className="text-xs text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30 px-2 py-1 rounded">
                  Parcial
                </span>
              )}
              {code === currentLang && (
                <div className="flex items-center gap-2 text-sm text-primary">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Activo
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {isChanging && (
        <div className="mt-4 p-3 bg-blue-500/10 rounded-lg">
          <div className="flex items-center gap-2 text-sm text-blue-700">
            <div className="motion-safe:animate-spin rounded-full h-4 w-4 border-b-2 border-blue-700"></div>
            <span>Cambiando idioma...</span>
          </div>
        </div>
      )}

      {/* Cultural note for Kaqchikel */}
      <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
        <div className="text-sm text-amber-800">
          <div className="font-medium mb-1">Nota Cultural • Cultural Note</div>
          <p className="text-xs">
            Los nombres en Kaqchikel preservan la autenticidad maya según validación ALMG.
            Los términos académicos mantienen precisión científica.
          </p>
        </div>
      </div>
    </div>
  )
}

// Hook for programmatic language switching
export function useLanguageSelector() {
  const { i18n } = useTranslation()

  return {
    currentLanguage: getCurrentLanguage(),
    changeLanguage,
    isLoading: i18n.isInitialized === false,
    supportedLanguages: Object.keys(LANGUAGE_METADATA) as SupportedLanguage[]
  }
}