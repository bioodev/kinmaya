import { useState, useEffect } from 'react'
import { MayaNatalChartCalculator, NatalChartData } from '@/lib/maya-natal-chart'
import { useNatalCharts } from '@/hooks/useDatabase'
import { Star, Heart, Shield, Eye, Compass, Info } from 'lucide-react'
import { BirthDatePicker } from '@/components/ui/birth-date-picker'
import { KinDisplay } from '@/components/ui/kin-display'
import useKinIcons from '@/hooks/useKinIcons'

interface NatalChartProps {
  birthDate?: string
  onCalculated?: (chart: NatalChartData) => void
}

export function NatalChart({ birthDate, onCalculated }: NatalChartProps) {
  const [calculator] = useState(() => new MayaNatalChartCalculator())
  const [selectedDate, setSelectedDate] = useState<Date>(
    birthDate ? new Date(birthDate) : new Date()
  )
  const [chart, setChart] = useState<NatalChartData | null>(null)
  const [loading, setLoading] = useState(false)
  const { saveChart } = useNatalCharts()
  const { createKinData } = useKinIcons()

  const calculateChart = async (date: Date) => {
    setLoading(true)
    try {
      const natalChart = calculator.calculateNatalChart(date)
      setChart(natalChart)

      // Save to database
      await saveChart({
        birthDate: date.toISOString().split('T')[0],
        centralKin: natalChart.kinNumber,
        guideKin: natalChart.guideKin.tzolkin.dayInCycle,
        challengeKin: natalChart.challengeKin.tzolkin.dayInCycle,
        hiddenKin: natalChart.hiddenKin.tzolkin.dayInCycle,
        supportKin: natalChart.supportKin.tzolkin.dayInCycle,
        chartData: natalChart
      })

      onCalculated?.(natalChart)
    } catch (error) {
      console.error('Error calculating natal chart:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (selectedDate) {
      calculateChart(selectedDate)
    }
  }, [selectedDate])

  const getWaveAndCastle = (kinNumber: number) => {
    const waveNumber = Math.floor((kinNumber - 1) / 13) + 1
    const castleNumber = Math.floor((waveNumber - 1) / 5) + 1

    const waveNames = [
      "Dragón", "Mago", "Mano", "Sol", "Caminante del Cielo",
      "Enlazador de Mundos", "Tormenta", "Humano", "Serpiente", "Espejo",
      "Mono", "Semilla", "Tierra", "Perro", "Luna",
      "Guerrero", "Águila", "Estrella", "Noche", "Viento"
    ]

    const castleNames = ["Rojo del Este", "Blanco del Norte", "Azul del Oeste", "Amarillo del Sur", "Verde del Centro"]

    return {
      wave: `Onda del ${waveNames[waveNumber - 1]}`,
      castle: `Castillo ${castleNames[castleNumber - 1]}`
    }
  }

  const KinCard = ({
    title,
    kin,
    icon: Icon,
    description,
    color = 'primary',
    className = ''
  }: {
    title: string
    kin: any
    icon: React.ComponentType<{ className?: string }>
    description: string
    color?: string
    className?: string
  }) => {
    const meaning = calculator.getKinMeaning(kin)

    return (
      <div className={`maya-card p-4 h-full ${className}`}>
        <div className="flex items-center gap-2 mb-3">
          <Icon className={`w-5 h-5 text-${color}-600`} />
          <h3 className="font-semibold text-lg">{title}</h3>
        </div>

        <KinDisplay
          kinData={createKinData(
            kin.tzolkin.tone,
            kin.tzolkin.nahualIndex + 1,
            kin.tzolkin.toneName,
            kin.tzolkin.nahualName,
            kin.tzolkin.dayInCycle
          )}
          variant="compact"
          layout="vertical"
          size="md"
          className="mb-3"
        />

        <div className="text-sm text-gray-700">
          <div className="font-medium mb-1">{description}</div>
          <div className="italic text-xs text-muted-foreground">{meaning.lifeGuidance}</div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div id="natal-chart-loading" className="max-w-7xl mx-auto p-6" role="status" aria-live="polite">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" aria-hidden="true"></div>
          <p className="text-muted-foreground">Calculando carta natal...</p>
        </div>
      </div>
    )
  }

  return (
    <div id="natal-chart-container" className="maya-container">
      <div id="natal-chart-header" className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div id="natal-chart-title">
          <h1 className="text-2xl font-bold text-foreground">Carta Natal Maya</h1>
          <p className="text-sm text-muted-foreground">Tu mapa del alma según la tradición auténtica</p>
        </div>

        <div id="natal-chart-date-selector" className="bg-card p-2 rounded-lg border border-border shadow-sm">
          <BirthDatePicker
            value={selectedDate}
            onChange={(date) => date && setSelectedDate(date)}
            label=""
            placeholder="Selecciona fecha"
            className="w-full md:w-auto"
          />
        </div>
      </div>

      {/* Natal Chart Display */}
      {chart && (
        <div id="natal-chart-grid" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Guide & Support */}
          <div id="natal-chart-left-column" className="space-y-6 flex flex-col justify-center">
            <div id="natal-chart-guide-kin">
              <KinCard
                title="Kin Guía"
                kin={chart.guideKin}
                icon={Compass}
                description="Tu fuerza para desarrollar y expresar"
                color="blue"
              />
            </div>
            <div id="natal-chart-support-kin">
              <KinCard
                title="Kin Análogo (Apoyo)"
                kin={chart.supportKin}
                icon={Heart}
                description="Tu energía de balance y soporte"
                color="green"
              />
            </div>
          </div>

          {/* Center Column: Central Kin */}
          <div id="natal-chart-center-column" className="space-y-6">
            <div id="natal-chart-central-kin" className="maya-card p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 h-full flex flex-col justify-center text-center">
              <div id="natal-chart-central-header" className="flex items-center justify-center gap-2 mb-6">
                <Star className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold">Kin Central</h2>
              </div>

              <div id="natal-chart-central-display" className="mb-8">
                <div id="natal-chart-central-kin-name" className="text-5xl font-bold text-primary mb-2" role="status" aria-live="polite">
                  {chart.centralKin.tzolkin.tone} {chart.centralKin.tzolkin.nahual}
                </div>
                <div id="natal-chart-central-kin-number" className="text-lg text-foreground/80 font-medium">
                  Kin {chart.kinNumber}
                </div>
                <div id="natal-chart-central-kin-colors" className="text-sm text-muted-foreground mt-1">
                  {chart.centralKin.tzolkin.color} • {chart.centralKin.tzolkin.direction}
                </div>
              </div>

              <div id="natal-chart-wave-castle" className="space-y-4 mb-8">
                <div id="natal-chart-wave" className="p-3 bg-background/50 rounded-lg border border-border/50">
                  <span className="block text-xs text-muted-foreground uppercase tracking-wider mb-1">Onda Encantada</span>
                  <span className="font-medium">{getWaveAndCastle(chart.kinNumber).wave}</span>
                </div>
                <div id="natal-chart-castle" className="p-3 bg-background/50 rounded-lg border border-border/50">
                  <span className="block text-xs text-muted-foreground uppercase tracking-wider mb-1">Castillo</span>
                  <span className="font-medium">{getWaveAndCastle(chart.kinNumber).castle}</span>
                </div>
              </div>

              <div id="natal-chart-central-guidance" className="text-sm text-foreground/80 italic">
                "{calculator.getKinMeaning(chart.centralKin).lifeGuidance}"
              </div>
            </div>
          </div>

          {/* Right Column: Challenge & Hidden */}
          <div id="natal-chart-right-column" className="space-y-6 flex flex-col justify-center">
            <div id="natal-chart-challenge-kin">
              <KinCard
                title="Kin Antípoda (Desafío)"
                kin={chart.challengeKin}
                icon={Shield}
                description="Tu lección y área de crecimiento"
                color="red"
              />
            </div>
            <div id="natal-chart-hidden-kin">
              <KinCard
                title="Kin Oculto"
                kin={chart.hiddenKin}
                icon={Eye}
                description="Tu talento y regalo inconsciente"
                color="purple"
              />
            </div>
          </div>

          {/* Bottom Row: Summary */}
          <div id="natal-chart-summary" className="lg:col-span-3">
            <div id="natal-chart-summary-card" className="maya-card p-6">
              <div id="natal-chart-summary-header" className="flex items-center gap-2 mb-4">
                <Info className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">Resumen de tu Carta</h3>
              </div>
              <div id="natal-chart-summary-content" className="prose prose-sm max-w-none text-muted-foreground">
                <p>
                  Tu carta natal maya revela un mapa energético único basado en el calendario sagrado Tzolk'in.
                  Tu Kin Central <strong id="natal-chart-summary-central-kin">{chart.centralKin.tzolkin.tone} {chart.centralKin.tzolkin.nahual}</strong> representa
                  tu esencia y propósito de vida.
                </p>
                <div id="natal-chart-summary-details" className="grid md:grid-cols-2 gap-4 mt-4">
                  <div id="natal-chart-summary-guide-challenge">
                    <ul className="list-disc pl-4 space-y-1">
                      <li><strong>Guía:</strong> Desarrolla las cualidades de {chart.guideKin.tzolkin.nahual} para potenciar tus fortalezas.</li>
                      <li><strong>Desafío:</strong> Aprende de la energía de {chart.challengeKin.tzolkin.nahual} para superar obstáculos.</li>
                    </ul>
                  </div>
                  <div id="natal-chart-summary-hidden-support">
                    <ul className="list-disc pl-4 space-y-1">
                      <li><strong>Oculto:</strong> Descubre tus talentos inconscientes de {chart.hiddenKin.tzolkin.nahual}.</li>
                      <li><strong>Apoyo:</strong> Encuentra balance a través de la energía de {chart.supportKin.tzolkin.nahual}.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}