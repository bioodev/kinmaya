import React, { useState } from 'react'
import { DateTimePicker, BirthDateTimePicker } from './packages/maya-web/src/components/ui/date-time-picker'

// Ejemplo de uso de los nuevos componentes
export function TestDateTimePicker() {
  const [date1, setDate1] = useState<Date | undefined>()
  const [date2, setDate2] = useState<Date | undefined>()

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Test Date Time Picker</h2>

      {/* Fecha básica con dropdown de años */}
      <DateTimePicker
        value={date1}
        onChange={setDate1}
        label="Selecciona cualquier fecha"
        placeholder="Fecha con navegación de años"
      />

      {/* Fecha de nacimiento con hora */}
      <BirthDateTimePicker
        value={date2}
        onChange={setDate2}
        includeTime={true}
        label="Fecha y hora de nacimiento"
        placeholder="Fecha de nacimiento exacta"
      />

      <div className="mt-4 p-4 bg-gray-100 rounded">
        <h3 className="font-semibold">Valores seleccionados:</h3>
        <p>Fecha 1: {date1?.toLocaleDateString() || 'No seleccionada'}</p>
        <p>Fecha 2: {date2?.toLocaleString() || 'No seleccionada'}</p>
      </div>
    </div>
  )
}

// Características implementadas:
// ✅ Dropdown de años (1900-2030+) para navegación rápida
// ✅ Selección opcional de hora con precisión de segundos
// ✅ Validación automática para fechas de nacimiento (no futuras)
// ✅ API unificada y consistente
// ✅ Compatibilidad con react-day-picker 8.10.1
// ✅ Componentes Input y Label incluidos
// ✅ Integración completa en todos los componentes existentes