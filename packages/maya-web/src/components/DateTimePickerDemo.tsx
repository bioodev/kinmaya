import React, { useState } from 'react'
import { DateTimePicker, BirthDateTimePicker } from '@/components/ui/date-time-picker'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function DateTimePickerDemo() {
  const [basicDate, setBasicDate] = useState<Date | undefined>()
  const [birthDate, setBirthDate] = useState<Date | undefined>()
  const [birthDateTime, setBirthDateTime] = useState<Date | undefined>()
  const [eventDateTime, setEventDateTime] = useState<Date | undefined>()

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">
          Date & Time Picker Demo
        </h1>
        <p className="text-muted-foreground">
          Nueva funcionalidad mejorada para selección de fechas y horas
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Basic Date Picker */}
        <Card>
          <CardHeader>
            <CardTitle>Selector de Fecha Básico</CardTitle>
          </CardHeader>
          <CardContent>
            <DateTimePicker
              value={basicDate}
              onChange={setBasicDate}
              label="Fecha"
              placeholder="Selecciona una fecha"
            />
            <p className="text-sm text-muted-foreground mt-2">
              Fecha seleccionada: {basicDate?.toLocaleDateString() || "Ninguna"}
            </p>
          </CardContent>
        </Card>

        {/* Birth Date Picker */}
        <Card>
          <CardHeader>
            <CardTitle>Fecha de Nacimiento</CardTitle>
          </CardHeader>
          <CardContent>
            <BirthDateTimePicker
              value={birthDate}
              onChange={setBirthDate}
              label="Fecha de Nacimiento"
              placeholder="Selecciona tu fecha de nacimiento"
            />
            <p className="text-sm text-muted-foreground mt-2">
              Nacimiento: {birthDate?.toLocaleDateString() || "No seleccionado"}
            </p>
          </CardContent>
        </Card>

        {/* Birth Date & Time */}
        <Card>
          <CardHeader>
            <CardTitle>Fecha y Hora de Nacimiento</CardTitle>
          </CardHeader>
          <CardContent>
            <BirthDateTimePicker
              value={birthDateTime}
              onChange={setBirthDateTime}
              includeTime={true}
              label="Fecha y Hora de Nacimiento"
              placeholder="Fecha y hora exacta"
            />
            <p className="text-sm text-muted-foreground mt-2">
              Nacimiento completo: {birthDateTime?.toLocaleString() || "No seleccionado"}
            </p>
          </CardContent>
        </Card>

        {/* Event Date & Time */}
        <Card>
          <CardHeader>
            <CardTitle>Evento Futuro</CardTitle>
          </CardHeader>
          <CardContent>
            <DateTimePicker
              value={eventDateTime}
              onChange={setEventDateTime}
              includeTime={true}
              label="Fecha y Hora del Evento"
              placeholder="Programa un evento"
              minDate={new Date()}
            />
            <p className="text-sm text-muted-foreground mt-2">
              Evento: {eventDateTime?.toLocaleString() || "No programado"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Features Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Características Implementadas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>Navegación por años con dropdown (1900-2030+)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>Selección opcional de hora precisa</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>Validación automática para fechas de nacimiento</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>Componente unificado con API consistente</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>Soporte para fechas mínimas y máximas</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}