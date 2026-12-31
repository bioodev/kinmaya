import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { MayaEngine } from '@kinmaya/maya-engine'
import { Star, Bot, User, Sunrise, Heart, Sparkles, AlertTriangle, Calendar } from 'lucide-react'
import { ThemeProvider } from './components/theme-provider'
import { Navbar } from './components/layout/Navbar'
import { NavigationItem } from './types/navigation'
import { useHashView } from './hooks/useHashView'

// Cada vista se descarga solo al visitarla (code-splitting).
const DailySync = lazy(() => import('./components/DailySync').then((m) => ({ default: m.DailySync })))
const KinCalculator = lazy(() => import('./components/KinCalculator').then((m) => ({ default: m.KinCalculator })))
const AdvancedKinCalculator = lazy(() =>
  import('./components/AdvancedKinCalculator').then((m) => ({ default: m.AdvancedKinCalculator }))
)
const NatalChart = lazy(() => import('./components/NatalChart').then((m) => ({ default: m.NatalChart })))
const Compatibility = lazy(() => import('./components/Compatibility').then((m) => ({ default: m.Compatibility })))
const AIChat = lazy(() => import('./components/AIChat').then((m) => ({ default: m.AIChat })))
const UserProfile = lazy(() => import('./components/UserProfile').then((m) => ({ default: m.UserProfile })))
const DreamspellCalculator = lazy(() =>
  import('./components/DreamspellCalculator').then((m) => ({ default: m.DreamspellCalculator }))
)

function ViewSkeleton({ label }: { label: string }) {
  return (
    <div className="maya-container min-h-[70vh]" role="status" aria-busy="true">
      <span className="sr-only">{label}</span>
      <div className="mx-auto h-9 w-2/3 max-w-md rounded-md bg-muted" aria-hidden="true" />
      <div className="mx-auto h-5 w-1/2 max-w-sm rounded-md bg-muted" aria-hidden="true" />
      <div className="h-64 rounded-lg bg-muted/60" aria-hidden="true" />
    </div>
  )
}

function App() {
  const { t } = useTranslation('common', { keyPrefix: 'navigation' })
  const [currentView] = useHashView()
  const [mayaEngine] = useState(() => new MayaEngine({ enableCache: true }))
  const mainRef = useRef<HTMLElement>(null)
  const firstRender = useRef(true)

  const navigation: NavigationItem[] = [
    { id: 'sync', name: t('dailySync'), icon: Sunrise },
    { id: 'calculator', name: t('calculator'), icon: Calendar },
    { id: 'advanced', name: t('advanced'), icon: Sparkles },
    { id: 'chart', name: t('natalChart'), icon: Star },
    { id: 'compatibility', name: t('compatibility'), icon: Heart },
    { id: 'ai', name: t('aiGuide'), icon: Bot },
    { id: 'profile', name: t('profiles'), icon: User },
    { id: 'dreamspell', name: t('dreamspell'), icon: AlertTriangle, warning: true },
  ]

  const currentName = navigation.find((item) => item.id === currentView)?.name

  // Título por vista; al cambiar de vista el foco pasa al contenido para anunciar el cambio.
  useEffect(() => {
    document.title = currentName ? `${currentName} | Kinmaya` : 'Kinmaya'
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    mainRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }, [currentView, currentName])

  const skipToContent = (event: React.MouseEvent) => {
    event.preventDefault()
    mainRef.current?.focus()
  }

  return (
    <ThemeProvider defaultTheme="dark" storageKey="kinmaya-ui-theme">
      <div className="min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
        <a
          href="#contenido"
          onClick={skipToContent}
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          {t('skip')}
        </a>
        <Navbar currentView={currentView} navigation={navigation} />

        <main
          id="contenido"
          ref={mainRef}
          tabIndex={-1}
          className="outline-none motion-safe:animate-in motion-safe:fade-in duration-500"
          key={currentView}
        >
          <Suspense fallback={<ViewSkeleton label={t('loading')} />}>
            {currentView === 'sync' && <DailySync />}
            {currentView === 'calculator' && <KinCalculator />}
            {currentView === 'advanced' && <AdvancedKinCalculator />}
            {currentView === 'chart' && <NatalChart />}
            {currentView === 'compatibility' && <Compatibility />}
            {currentView === 'ai' && <AIChat />}
            {currentView === 'profile' && <UserProfile />}
            {currentView === 'dreamspell' && <DreamspellCalculator mayaEngine={mayaEngine} />}
          </Suspense>
        </main>
      </div>
    </ThemeProvider>
  )
}

export default App
