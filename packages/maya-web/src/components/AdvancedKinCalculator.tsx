import { useState, useEffect } from 'react'
import { Calendar, Sparkles, Eye } from 'lucide-react'
import { getMayaFromDate, AdvancedMayaData } from '@/lib/advanced-maya-calculations'
import { BirthDatePicker } from '@/components/ui/birth-date-picker'
import { AdvancedKinDisplay } from './AdvancedKinDisplay'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function AdvancedKinCalculator() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [mayaData, setMayaData] = useState<AdvancedMayaData | null>(null)
  const [loading, setLoading] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(true)

  const calculateAdvancedMaya = async (date: Date) => {
    setLoading(true)
    try {
      const advanced = getMayaFromDate(date)
      setMayaData(advanced)
    } catch (error) {
      console.error('Error calculating advanced Maya data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    calculateAdvancedMaya(selectedDate)
  }, [selectedDate])

  return (
    <div className="maya-container-wide">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
          <Sparkles className="w-8 h-8 text-primary" />
          Calculadora Maya Avanzada
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explora las profundas conexiones del calendario Maya con cálculos avanzados 
          de Guía, Análogo, Antípoda y Oculto basados en el sistema TZKM
        </p>
      </div>

      {/* Date Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Seleccionar Fecha
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1">
              <BirthDatePicker
                value={selectedDate}
                onChange={(date) => date && setSelectedDate(date)}
                label="Fecha"
                placeholder="Selecciona una fecha"
                className="w-full"
              />
            </div>
            
            <div className="flex gap-2">
              <Button
                onClick={() => setSelectedDate(new Date())}
                variant="outline"
              >
                Hoy
              </Button>
              
              <Button
                onClick={() => setShowAdvanced(!showAdvanced)}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                {showAdvanced ? 'Ocultar' : 'Mostrar'} Avanzado
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Loading State */}
      {loading && (
        <Card>
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <div className="maya-spinner w-8 h-8 mx-auto"></div>
              <p className="text-muted-foreground">Calculando datos Maya avanzados...</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results */}
      {mayaData && !loading && (
        <div className="space-y-6">
          {showAdvanced ? (
            <AdvancedKinDisplay mayaData={mayaData} />
          ) : (
            <Card>
              <CardContent className="p-8">
                <div className="text-center space-y-4">
                  <h2 className="text-3xl font-bold">
                    Kin {mayaData.kin}
                  </h2>
                  <div className="text-xl">
                    {mayaData.toneName} {mayaData.sealName}
                  </div>
                  <div className="text-muted-foreground">
                    {mayaData.color} • {mayaData.direction} • Onda {mayaData.wave}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Info Panel */}
      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle className="text-lg">Información del Sistema</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="maya-two-column gap-4 text-sm">
            <div>
              <div className="font-medium">Sistema de Cálculo</div>
              <div className="text-muted-foreground">
                Basado en los algoritmos TZKM con correlación GMT (584,283)
              </div>
            </div>
            <div>
              <div className="font-medium">Elementos Calculados</div>
              <div className="text-muted-foreground">
                Kin principal, Guía, Análogo, Antípoda, Oculto, Familia, Chakra, Planeta
              </div>
            </div>
            <div>
              <div className="font-medium">Castillos y Ondas</div>
              <div className="text-muted-foreground">
                4 Castillos direccionales, 20 Ondas Encantadas de 13 posiciones
              </div>
            </div>
            <div>
              <div className="font-medium">Precisión</div>
              <div className="text-muted-foreground">
                Cálculos exactos basados en el ciclo sagrado de 260 días
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}