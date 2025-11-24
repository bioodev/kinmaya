"use client"

import * as React from "react"
import { DateTimePicker, BirthDateTimePicker } from "./date-time-picker"

interface Calendar24Props {
  value?: Date
  onChange?: (date: Date | undefined) => void
  includeTime?: boolean
  isBirthDate?: boolean
  label?: string
  className?: string
  disabled?: boolean
}

export function Calendar24({
  value,
  onChange,
  includeTime = false,
  isBirthDate = false,
  label = "Date",
  className,
  disabled = false,
}: Calendar24Props) {
  if (isBirthDate) {
    return (
      <BirthDateTimePicker
        value={value}
        onChange={onChange}
        includeTime={includeTime}
        label={label}
        className={className}
        disabled={disabled}
      />
    )
  }

  return (
    <DateTimePicker
      value={value}
      onChange={onChange}
      includeTime={includeTime}
      label={label}
      className={className}
      disabled={disabled}
    />
  )
}

// Example component showing different use cases
export function DateTimePickerExamples() {
  const [birthDate, setBirthDate] = React.useState<Date | undefined>()
  const [birthDateTime, setBirthDateTime] = React.useState<Date | undefined>()
  const [eventDate, setEventDate] = React.useState<Date | undefined>()

  return (
    <div className="space-y-6 p-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Date & Time Picker Examples</h3>

        {/* Birth Date Only */}
        <Calendar24
          value={birthDate}
          onChange={setBirthDate}
          isBirthDate={true}
          label="Birth Date"
        />

        {/* Birth Date with Time */}
        <Calendar24
          value={birthDateTime}
          onChange={setBirthDateTime}
          includeTime={true}
          isBirthDate={true}
          label="Birth Date & Time"
        />

        {/* Future Event Date */}
        <Calendar24
          value={eventDate}
          onChange={setEventDate}
          includeTime={true}
          label="Event Date & Time"
        />
      </div>

      {/* Display Selected Values */}
      <div className="space-y-2 text-sm text-muted-foreground">
        <p>Birth Date: {birthDate?.toLocaleDateString() || "Not selected"}</p>
        <p>Birth Date & Time: {birthDateTime?.toLocaleString() || "Not selected"}</p>
        <p>Event Date & Time: {eventDate?.toLocaleString() || "Not selected"}</p>
      </div>
    </div>
  )
}