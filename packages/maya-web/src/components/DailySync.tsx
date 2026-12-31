import { useState, useEffect } from 'react'
import { MayaEngine } from '@kinmaya/maya-engine'
import { generateMayaInterpretation } from '@/lib/ai-client'
import { Sunrise, Moon, Calendar, Compass, RefreshCw, Bell } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { KinDisplay } from '@/components/ui/kin-display'
import useKinIcons from '@/hooks/useKinIcons'

interface DailySyncData {
  today: any
  todayInterpretation: string
  weekAhead: any[]
  moonPhase: string
  seasonalEnergy: string
  portalDays: any[]
  lastUpdated: Date
}

interface MoonPhaseInfo {
  phase: string
  illumination: number
  name: string
  energy: string
}

export function DailySync() {
  const [engine] = useState(() => new MayaEngine({ enableCache: true }))
  const [syncData, setSyncData] = useState<DailySyncData | null>(null)
  const [loading, setLoading] = useState(true)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const { createKinData, KinIcon } = useKinIcons()

  useEffect(() => {
    loadDailySync()

    if (autoRefresh) {
      // Refresh every hour
      const interval = setInterval(loadDailySync, 60 * 60 * 1000)
      return () => clearInterval(interval)
    }
  }, [autoRefresh])

  const loadDailySync = async () => {
    setLoading(true)
    try {
      const today = new Date()
      const todayMaya = engine.calculateMayaDate(today)

      // Generate week ahead
      const weekAhead = []
      for (let i = 1; i <= 7; i++) {
        const futureDate = new Date(today)
        futureDate.setDate(today.getDate() + i)
        const futureMaya = engine.calculateMayaDate(futureDate)
        weekAhead.push({
          date: futureDate,
          maya: futureMaya.result,
          dayName: futureDate.toLocaleDateString('en', { weekday: 'short' })
        })
      }

      // Calculate portal days (galactic activation portal days)
      const portalDays = calculatePortalDays(today)

      // Get today's interpretation
      const todayInterpretation = await generateMayaInterpretation(
        `Provide daily guidance for ${todayMaya.result.tzolkin.tone} ${todayMaya.result.tzolkin.nahual}`,
        {
          tone: todayMaya.result.tzolkin.tone,
          nahual: todayMaya.result.tzolkin.nahual,
          color: todayMaya.result.tzolkin.color,
          direction: todayMaya.result.tzolkin.direction
        }
      )

      setSyncData({
        today: todayMaya.result,
        todayInterpretation,
        weekAhead,
        moonPhase: calculateMoonPhase(today).name,
        seasonalEnergy: getSeasonalEnergy(today),
        portalDays,
        lastUpdated: today
      })
    } catch (error) {
      console.error('Error loading daily sync:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateMoonPhase = (date: Date): MoonPhaseInfo => {
    // Simplified moon phase calculation
    const MS_PER_DAY = 24 * 60 * 60 * 1000
    const LUNAR_CYCLE = 29.53058867 // days

    // Known new moon date (approximation)
    const knownNewMoon = new Date('2024-01-11T00:00:00Z')
    const daysSinceNewMoon = (date.getTime() - knownNewMoon.getTime()) / MS_PER_DAY
    const lunarAge = ((daysSinceNewMoon % LUNAR_CYCLE) + LUNAR_CYCLE) % LUNAR_CYCLE

    const illumination = 0.5 * (1 - Math.cos(2 * Math.PI * lunarAge / LUNAR_CYCLE))

    let phase: string
    let name: string
    let energy: string

    if (lunarAge < 1.84566) {
      phase = 'new'
      name = 'New Moon'
      energy = 'New beginnings, intention setting'
    } else if (lunarAge < 5.53699) {
      phase = 'waxing-crescent'
      name = 'Waxing Crescent'
      energy = 'Growth, building momentum'
    } else if (lunarAge < 9.22831) {
      phase = 'first-quarter'
      name = 'First Quarter'
      energy = 'Action, decision making'
    } else if (lunarAge < 12.91963) {
      phase = 'waxing-gibbous'
      name = 'Waxing Gibbous'
      energy = 'Refinement, perseverance'
    } else if (lunarAge < 16.61096) {
      phase = 'full'
      name = 'Full Moon'
      energy = 'Culmination, release, celebration'
    } else if (lunarAge < 20.30228) {
      phase = 'waning-gibbous'
      name = 'Waning Gibbous'
      energy = 'Gratitude, sharing wisdom'
    } else if (lunarAge < 23.99361) {
      phase = 'last-quarter'
      name = 'Last Quarter'
      energy = 'Release, forgiveness'
    } else {
      phase = 'waning-crescent'
      name = 'Waning Crescent'
      energy = 'Rest, reflection, preparation'
    }

    return { phase, illumination, name, energy }
  }

  const getSeasonalEnergy = (date: Date): string => {
    const month = date.getMonth()

    if (month >= 2 && month <= 4) return 'Spring - Renewal and Growth'
    if (month >= 5 && month <= 7) return 'Summer - Manifestation and Action'
    if (month >= 8 && month <= 10) return 'Autumn - Harvest and Gratitude'
    return 'Winter - Reflection and Inner Work'
  }

  const calculatePortalDays = (startDate: Date) => {
    // Galactic Activation Portal days - specific Kin numbers that are considered portal days
    const portalKins = [
      1, 20, 22, 39, 58, 60, 69, 78, 80, 89, 110, 112, 131, 150, 152, 161, 170, 172, 181, 200, 202, 221, 240, 241, 260
    ]

    const portalDays = []
    const today = new Date(startDate)

    // Check next 30 days for portal days
    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today)
      checkDate.setDate(today.getDate() + i)

      const mayaResult = engine.calculateMayaDate(checkDate)
      const kinNumber = mayaResult.result.tzolkin.kin

      if (portalKins.includes(kinNumber)) {
        portalDays.push({
          date: checkDate,
          kinNumber,
          maya: mayaResult.result,
          daysFromNow: i
        })
      }
    }

    return portalDays.slice(0, 5) // Return next 5 portal days
  }

  if (loading) {
    return (
      <div id="daily-sync-loading" lang="en" className="max-w-7xl mx-auto p-6" role="status" aria-live="polite">
        <div className="text-center">
          <div className="motion-safe:animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" aria-hidden="true"></div>
          <p className="text-muted-foreground">Synchronizing with Maya calendar...</p>
        </div>
      </div>
    )
  }

  if (!syncData) {
    return (
      <div id="daily-sync-error" lang="en" className="max-w-7xl mx-auto p-6">
        <div id="daily-sync-error-card" className="maya-card p-8 text-center">
          <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-xl font-semibold text-foreground mb-2">Sync Failed</h1>
          <p className="text-muted-foreground mb-4">Unable to load Maya calendar synchronization</p>
          <button
            id="daily-sync-retry-button"
            onClick={loadDailySync}
            className="maya-button-primary"
            aria-label="Retry Maya calendar synchronization"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div id="daily-sync-container" className="maya-container-wide" lang="en">
      <div id="daily-sync-header" className="text-center">
        <h1 id="daily-sync-title" className="page-title mb-3">
          Daily Maya Sync
        </h1>
        <p id="daily-sync-subtitle" className="page-subtitle mb-4">
          Today's energies and cosmic alignments
        </p>
        <div id="daily-sync-controls" className="flex items-center justify-center gap-4 mt-2 text-sm text-muted-foreground">
          <span id="daily-sync-last-updated">Last updated: {syncData.lastUpdated.toLocaleTimeString()}</span>
          <button
            id="daily-sync-refresh-button"
            onClick={loadDailySync}
            className="p-2.5 hover:text-primary transition-colors rounded-md hover:bg-accent"
            aria-label="Refresh daily Maya sync"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <label htmlFor="daily-sync-auto-refresh-checkbox" className="flex items-center gap-2 cursor-pointer group">
            <input
              id="daily-sync-auto-refresh-checkbox"
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="h-5 w-5 rounded border-border text-primary focus:ring-primary focus:ring-offset-0 transition-colors"
              aria-label="Enable auto-refresh hourly"
            />
            <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors">Auto-refresh hourly</span>
          </label>
        </div>
      </div>

      <div id="daily-sync-grid" className="maya-grid-main">
        {/* Main Content - 2 Columns */}
        <div id="daily-sync-main-content" className="lg:col-span-2 space-y-6">
          {/* Today's Energy */}
          <div id="daily-sync-today-energy" className="maya-card p-6 h-full">
            <div id="daily-sync-today-header" className="flex items-center gap-2 mb-4">
              <Sunrise className="w-5 h-5 text-primary" />
              <h2 className="section-title">Today's Energy</h2>
              <span id="daily-sync-today-date" className="text-sm text-muted-foreground ml-auto" role="status" aria-live="polite">
                {formatDate(syncData.lastUpdated)}
              </span>
            </div>

            <div id="daily-sync-today-content" className="mb-6">
              <div id="daily-sync-today-kin">
                <KinDisplay
                  kinData={createKinData(
                    syncData.today.tzolkin.tone,
                    syncData.today.tzolkin.nahualIndex + 1,
                    syncData.today.tzolkin.toneName,
                    syncData.today.tzolkin.nahualName,
                    syncData.today.tzolkin.kin
                  )}
                  variant="standard"
                  layout="horizontal"
                  size="lg"
                  className="mb-4"
                />
              </div>

              <div id="daily-sync-today-interpretation" className="prose prose-sm max-w-none text-foreground/90">
                {syncData.todayInterpretation}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - 1 Column */}
        <div id="daily-sync-sidebar" className="space-y-6">
          {/* Moon Phase */}
          <div id="daily-sync-moon-phase" className="maya-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Moon className="w-5 h-5 text-primary" />
              <h3 className="section-subtitle">Lunar Energy</h3>
            </div>
            <div id="daily-sync-moon-info" className="text-center">
              <div id="daily-sync-moon-name" className="text-lg font-semibold text-foreground mb-1" role="status" aria-live="polite">
                {syncData.moonPhase}
              </div>
              <div id="daily-sync-moon-energy" className="text-xs text-muted-foreground">
                {calculateMoonPhase(syncData.lastUpdated).energy}
              </div>
            </div>
          </div>

          {/* Seasonal Energy */}
          <div id="daily-sync-seasonal-energy" className="maya-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Compass className="w-5 h-5 text-primary" />
              <h3 className="section-subtitle">Seasonal Energy</h3>
            </div>
            <div id="daily-sync-seasonal-info" className="text-sm text-foreground/90" role="status" aria-live="polite">
              {syncData.seasonalEnergy}
            </div>
          </div>
        </div>

        {/* Portal Days - Full Width Bottom */}
        <div id="daily-sync-portal-days" className="lg:col-span-3 xl:col-span-2">
          <div id="daily-sync-portal-card" className="maya-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-5 h-5 text-primary" />
              <h3 className="section-subtitle">Upcoming Portal Days</h3>
            </div>
            <div id="daily-sync-portal-grid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4" role="list" aria-label="Upcoming portal days">
              {syncData.portalDays.map((portal, index) => (
                <div
                  key={index}
                  id={`daily-sync-portal-${index}`}
                  className="flex flex-col items-center justify-center p-3 bg-muted/30 rounded-lg border border-border/50"
                  role="listitem"
                >
                  <span id={`daily-sync-portal-time-${index}`} className="text-xs text-muted-foreground mb-1">
                    {portal.daysFromNow === 0 ? 'Today' :
                      portal.daysFromNow === 1 ? 'Tomorrow' :
                        `${portal.daysFromNow} days`}
                  </span>
                  <span id={`daily-sync-portal-kin-${index}`} className="font-medium text-primary">
                    Kin {portal.kinNumber}
                  </span>
                  <span id={`daily-sync-portal-date-${index}`} className="text-xs text-muted-foreground mt-1">
                    {formatDate(portal.date)}
                  </span>
                </div>
              ))}
              {syncData.portalDays.length === 0 && (
                <div id="daily-sync-portal-empty" className="col-span-full text-sm text-muted-foreground text-center py-3" role="status">
                  No portal days in the next month
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Week Ahead - Full Width */}
        <div id="daily-sync-week-ahead" className="lg:col-span-3 xl:col-span-5">
          <div id="daily-sync-week-card" className="maya-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-primary" />
              <h3 className="section-subtitle">Week Ahead</h3>
            </div>
            <div id="daily-sync-week-grid" className="grid grid-cols-4 sm:grid-cols-7 gap-2" role="list" aria-label="Week ahead Maya calendar days">
              {syncData.weekAhead.map((day, index) => (
                <div
                  key={index}
                  id={`daily-sync-week-day-${index}`}
                  className="text-center p-2 bg-muted/30 hover:bg-muted/50 rounded-lg border border-border/50 transition-colors"
                  role="listitem"
                >
                  <div id={`daily-sync-week-dayname-${index}`} className="text-[10px] font-medium text-muted-foreground mb-1">{day.dayName}</div>
                  <div id={`daily-sync-week-icon-${index}`} className="mb-1 flex justify-center">
                    <KinIcon
                      kinData={createKinData(
                        day.maya.tzolkin.tone,
                        day.maya.tzolkin.nahualIndex + 1,
                        day.maya.tzolkin.toneName,
                        day.maya.tzolkin.nahualName
                      )}
                      size="lg"
                      layout="vertical"
                      showBoth={true}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}