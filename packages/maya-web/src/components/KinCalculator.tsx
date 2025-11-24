import { useState, useEffect } from 'react'
import { MayaEngine } from '@kinmaya/maya-engine'
import { Calendar, Clock, Globe, Target } from 'lucide-react'
import { formatDate, formatLongCount } from '@/lib/utils'
import { MayaWheel } from './MayaWheel'
import { BirthDatePicker } from '@/components/ui/birth-date-picker'
import { KinDisplay } from '@/components/ui/kin-display'
import useKinIcons from '@/hooks/useKinIcons'

interface MayaCalculationResult {
  gregorianDate: Date
  mayaDate: any
  calculationTime: number
  fromCache: boolean
}

export function KinCalculator() {
  const [engine] = useState(() => new MayaEngine({ enableCache: true }))
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [result, setResult] = useState<MayaCalculationResult | null>(null)
  const [showWheel, setShowWheel] = useState(false)
  const { createKinData } = useKinIcons()

  const calculateMayaDate = async (date: Date) => {
    try {
      const mayaResult = engine.calculateMayaDate(date)

      setResult({
        gregorianDate: date,
        mayaDate: mayaResult.result,
        calculationTime: mayaResult.calculationTime,
        fromCache: mayaResult.fromCache
      })
    } catch (error) {
      console.error('Error calculating Maya date:', error)
    }
  }

  useEffect(() => {
    calculateMayaDate(selectedDate)
  }, [selectedDate])

  return (
    <div id="kin-calculator-container" className="maya-container">
      <div id="kin-calculator-header" className="text-center">
        <h1 id="kin-calculator-title" className="text-3xl font-bold text-gray-900 mb-2">
          Explorador del Calendario Maya
        </h1>
        <p id="kin-calculator-description" className="text-gray-600">
          Descubre el sistema de calendario maya con cálculos culturalmente respetuosos
        </p>
      </div>

      {/* Date Input */}
      <div id="kin-date-selector" className="maya-card p-6">
        <div id="kin-date-selector-header" className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-primary-600" />
          <h2 className="text-xl font-semibold">Seleccionar Fecha</h2>
        </div>
        
        <div id="kin-date-input-controls" className="flex gap-4 items-end">
          <div id="kin-date-input-wrapper" className="flex-1">
            <BirthDatePicker
              value={selectedDate}
              onChange={(date) => date && setSelectedDate(date)}
              label="Fecha"
              placeholder="Selecciona una fecha"
              className="w-full"
            />
          </div>

          <button
            id="kin-today-button"
            onClick={() => setSelectedDate(new Date())}
            className="maya-button-primary"
            aria-label="Establecer fecha de hoy"
          >
            Hoy
          </button>

          <button
            id="kin-wheel-toggle"
            onClick={() => setShowWheel(!showWheel)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-colors ${
              showWheel
                ? 'bg-primary-600 text-white hover:bg-primary-700'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            aria-label={showWheel ? "Ocultar rueda calendárica maya" : "Mostrar rueda calendárica maya"}
            aria-expanded={showWheel}
          >
            <Target className="w-4 h-4" />
            {showWheel ? 'Ocultar' : 'Mostrar'} Rueda
          </button>
        </div>
      </div>

      {/* Maya Wheel */}
      {showWheel && result && (
        <div id="kin-wheel-container" className="flex justify-center">
          <MayaWheel
            selectedDate={result.gregorianDate}
            highlightKin={result.mayaDate.tzolkin.dayInCycle}
            size={500}
          />
        </div>
      )}

      {/* Results */}
      {result && (
        <div id="kin-results-container" className="space-y-6">
          {/* Main Kin Display */}
          <div id="kin-main-display">
            <KinDisplay
              kinData={createKinData(
                result.mayaDate.tzolkin.tone,
                result.mayaDate.tzolkin.nahualIndex + 1,
                result.mayaDate.tzolkin.toneName,
                result.mayaDate.tzolkin.nahualName,
                result.mayaDate.tzolkin.dayInCycle
              )}
              variant="detailed"
              layout="card"
              size="xl"
              className="maya-card"
            />
          </div>

          <div id="kin-calendars-grid" className="maya-two-column">
            {/* Tzolk'in & Haab */}
            <div id="kin-sacred-solar-calendars" className="maya-card p-6 maya-two-column-main">
              <div id="kin-calendars-header" className="flex items-center gap-2 mb-4">
                <Globe className="w-5 h-5 text-primary-600" />
                <h2 className="text-xl font-semibold">Calendarios Sagrado y Solar</h2>
              </div>

              <div className="space-y-4">
                <div id="kin-tzolkin-section">
                  <h3 className="font-medium text-gray-700 mb-2">Tzolk'in (Calendario Sagrado)</h3>
                  <div id="kin-tzolkin-display" className="text-2xl font-bold text-primary-700" role="status" aria-live="polite">
                    {result.mayaDate.tzolkin.tone} {result.mayaDate.tzolkin.nahual}
                  </div>
                  <div id="kin-tzolkin-cycle-info" className="text-sm text-gray-600 mt-1">
                    Día {result.mayaDate.tzolkin.dayInCycle} de 260
                  </div>
                  <div id="kin-tzolkin-attributes" className="flex gap-2 mt-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium bg-${result.mayaDate.tzolkin.color.toLowerCase()}-100 text-${result.mayaDate.tzolkin.color.toLowerCase()}-800`}>
                      {result.mayaDate.tzolkin.color}
                    </span>
                    <span className="px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800">
                      {result.mayaDate.tzolkin.direction}
                    </span>
                  </div>
                </div>

                <div id="kin-haab-section">
                  <h3 className="font-medium text-gray-700 mb-2">Haab (Calendario Solar)</h3>
                  <div id="kin-haab-display" className="text-2xl font-bold text-green-700" role="status" aria-live="polite">
                    {result.mayaDate.haab.day} {result.mayaDate.haab.month}
                  </div>
                  <div id="kin-haab-cycle-info" className="text-sm text-gray-600 mt-1">
                    Día {result.mayaDate.haab.dayInYear} de 365
                    {result.mayaDate.haab.isWayeb && ' (período Wayeb)'}
                  </div>
                </div>
              </div>
            </div>

            {/* Long Count */}
            <div id="kin-long-count" className="maya-card p-6 maya-two-column-sidebar">
              <div id="kin-long-count-header" className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-primary-600" />
                <h2 className="text-xl font-semibold">Cuenta Larga</h2>
              </div>

              <div className="space-y-4">
                <div id="kin-long-count-main">
                  <div id="kin-long-count-display" className="text-2xl font-bold text-blue-700 font-mono" role="status" aria-live="polite">
                    {formatLongCount(result.mayaDate.longCount)}
                  </div>
                  <div id="kin-long-count-days" className="text-sm text-gray-600 mt-1">
                    {result.mayaDate.longCount.totalDays.toLocaleString()} días desde la creación
                  </div>
                </div>

                <div id="kin-long-count-units" className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                  <div id="kin-baktun-unit">
                    <div className="font-medium">Bak'tun</div>
                    <div className="text-lg">{result.mayaDate.longCount.baktun}</div>
                  </div>
                  <div id="kin-katun-unit">
                    <div className="font-medium">K'atun</div>
                    <div className="text-lg">{result.mayaDate.longCount.katun}</div>
                  </div>
                  <div id="kin-tun-unit">
                    <div className="font-medium">Tun</div>
                    <div className="text-lg">{result.mayaDate.longCount.tun}</div>
                  </div>
                  <div id="kin-winal-unit">
                    <div className="font-medium">Winal</div>
                    <div className="text-lg">{result.mayaDate.longCount.winal}</div>
                  </div>
                  <div id="kin-kin-unit">
                    <div className="font-medium">K'in</div>
                    <div className="text-lg">{result.mayaDate.longCount.kin}</div>
                  </div>
                  <div id="kin-lord-night-unit">
                    <div className="font-medium">Señor G{result.mayaDate.lordOfNight.gNumber}</div>
                    <div className="text-xs">{result.mayaDate.lordOfNight.deity}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Performance Info */}
      {result && (
        <div id="kin-performance-info" className="maya-card p-4">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span id="kin-calculation-time">
              Calculado en {result.calculationTime.toFixed(2)}ms
              {result.fromCache && ' (cache)'}
            </span>
            <span id="kin-gregorian-date">
              {formatDate(result.gregorianDate)}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}