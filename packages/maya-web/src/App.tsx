import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { MayaEngine } from '@kinmaya/maya-engine'
import { KinCalculator } from './components/KinCalculator'
import { AdvancedKinCalculator } from './components/AdvancedKinCalculator'
import { NatalChart } from './components/NatalChart'
import { AIChat } from './components/AIChat'
import { UserProfile } from './components/UserProfile'
import { DailySync } from './components/DailySync'
import { Compatibility } from './components/Compatibility'
import { DreamspellCalculator } from './components/DreamspellCalculator'
import { Star, Bot, User, Sunrise, Heart, Sparkles, AlertTriangle, Calendar } from 'lucide-react'
import { ThemeProvider } from './components/theme-provider'
import { Navbar } from './components/layout/Navbar'
import { ViewMode, NavigationItem } from './types/navigation'

function App() {
  const { t } = useTranslation('common', { keyPrefix: 'navigation' })
  const [currentView, setCurrentView] = useState<ViewMode>('sync')
  const [mayaEngine] = useState(() => new MayaEngine({ enableCache: true }))

  const navigation: NavigationItem[] = [
    { id: 'sync', name: t('dailySync'), icon: Sunrise, shortName: 'Sync' },
    { id: 'calculator', name: 'Explorador', icon: Calendar, warning: true },
    { id: 'advanced', name: t('advanced'), icon: Sparkles, shortName: 'Avanzado' },
    { id: 'chart', name: t('natalChart'), icon: Star, shortName: 'Carta' },
    { id: 'compatibility', name: t('compatibility'), icon: Heart, shortName: 'Compat' },
    { id: 'ai', name: t('aiGuide'), icon: Bot, shortName: 'IA' },
    { id: 'profile', name: t('profiles'), icon: User, shortName: 'Perfiles' },
    { id: 'dreamspell', name: t('dreamspell'), icon: AlertTriangle, warning: true },
  ]

  return (
    <ThemeProvider defaultTheme="dark" storageKey="kinmaya-ui-theme">
      <div className="min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
        <Navbar
          currentView={currentView}
          onViewChange={setCurrentView}
          navigation={navigation}
        />

        {/* Main Content */}
        <main className="animate-in fade-in duration-500">
          {currentView === 'sync' && <DailySync />}
          {currentView === 'calculator' && <KinCalculator />}
          {currentView === 'advanced' && <AdvancedKinCalculator />}
          {currentView === 'chart' && <NatalChart />}
          {currentView === 'compatibility' && <Compatibility />}
          {currentView === 'ai' && <AIChat />}
          {currentView === 'profile' && <UserProfile />}
          {currentView === 'dreamspell' && <DreamspellCalculator mayaEngine={mayaEngine} />}
        </main>
      </div>
    </ThemeProvider>
  )
}

export default App