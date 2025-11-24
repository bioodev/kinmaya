"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon, Clock } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface DateTimePickerProps {
  value?: Date
  onChange?: (date: Date | undefined) => void
  includeTime?: boolean
  placeholder?: string
  className?: string
  minDate?: Date
  maxDate?: Date
  disabled?: boolean
  label?: string
  id?: string
}

export function DateTimePicker({
  value,
  onChange,
  includeTime = false,
  placeholder = "Pick a date",
  className,
  minDate,
  maxDate,
  disabled = false,
  label,
  id: customId,
}: DateTimePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [timeValue, setTimeValue] = React.useState<string>("")
  const [currentMonth, setCurrentMonth] = React.useState<Date>(value || new Date())

  // Generate unique IDs
  const baseId = customId || 'date-time-picker'
  const containerId = `${baseId}-container`
  const triggerId = `${baseId}-trigger`
  const calendarId = `${baseId}-calendar`
  const monthSelectId = `${baseId}-month-select`
  const yearSelectId = `${baseId}-year-select`
  const timeInputId = `${baseId}-time-input`
  const timeLabelId = `${baseId}-time-label`
  const doneButtonId = `${baseId}-done-button`

  // Initialize time value when date changes
  React.useEffect(() => {
    if (value && includeTime) {
      const hours = value.getHours().toString().padStart(2, "0")
      const minutes = value.getMinutes().toString().padStart(2, "0")
      const seconds = value.getSeconds().toString().padStart(2, "0")
      setTimeValue(`${hours}:${minutes}:${seconds}`)
    } else if (!value) {
      setTimeValue("12:00:00")
    }
  }, [value, includeTime])

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) {
      onChange?.(undefined)
      setOpen(false)
      return
    }

    let newDate = new Date(date)

    // If including time, preserve or apply time
    if (includeTime && timeValue) {
      const [hours, minutes, seconds] = timeValue.split(":").map(Number)
      newDate.setHours(hours || 0, minutes || 0, seconds || 0, 0)
    } else {
      // For date-only, use noon to avoid timezone issues
      newDate.setHours(12, 0, 0, 0)
    }

    onChange?.(newDate)
    if (!includeTime) {
      setOpen(false)
    }
  }

  const handleTimeChange = (timeString: string) => {
    setTimeValue(timeString)

    if (value) {
      const [hours, minutes, seconds] = timeString.split(":").map(Number)
      const newDate = new Date(value)
      newDate.setHours(hours || 0, minutes || 0, seconds || 0, 0)
      onChange?.(newDate)
    }
  }

  const formatDisplayValue = (date: Date) => {
    if (includeTime) {
      return format(date, "PPP 'at' p")
    }
    return format(date, "PPP")
  }

  // Calculate year range for birth dates (typically past dates)
  const currentYear = new Date().getFullYear()
  const fromYear = Math.max(1900, currentYear - 120)
  const toYear = currentYear + 10

  // Generate arrays for dropdowns
  const years = Array.from({ length: toYear - fromYear + 1 }, (_, i) => fromYear + i)
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]

  const handleMonthChange = (monthIndex: string) => {
    const newMonth = new Date(currentMonth)
    newMonth.setMonth(parseInt(monthIndex))
    setCurrentMonth(newMonth)
  }

  const handleYearChange = (year: string) => {
    const newMonth = new Date(currentMonth)
    newMonth.setFullYear(parseInt(year))
    setCurrentMonth(newMonth)
  }

  return (
    <div id={containerId} className="flex flex-col gap-3" role="group">
      {label && (
        <Label htmlFor={triggerId} className="px-1">
          {label}
        </Label>
      )}

      <div className={cn("flex gap-2", className)}>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              id={triggerId}
              disabled={disabled}
              className={cn(
                "justify-start text-left font-normal",
                !value && "text-muted-foreground",
                includeTime ? "min-w-[280px]" : "min-w-[240px]"
              )}
              aria-label={placeholder || "Select date and time"}
              aria-expanded={open}
              aria-haspopup="dialog"
            >
              <CalendarIcon className="mr-2 h-4 w-4" aria-hidden="true" />
              {value ? formatDisplayValue(value) : <span>{placeholder}</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <div id={calendarId} className="space-y-3 p-3" role="dialog" aria-label="Date picker calendar">
              {/* Month and Year Selectors */}
              <div className="flex gap-2 justify-center">
                <Select
                  value={currentMonth.getMonth().toString()}
                  onValueChange={handleMonthChange}
                  aria-label="Select month"
                >
                  <SelectTrigger id={monthSelectId} className="w-[130px]" aria-label="Month selection">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {months.map((month, index) => (
                      <SelectItem key={index} value={index.toString()}>
                        {month}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select
                  value={currentMonth.getFullYear().toString()}
                  onValueChange={handleYearChange}
                  aria-label="Select year"
                >
                  <SelectTrigger id={yearSelectId} className="w-[90px]" aria-label="Year selection">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {years.map((year) => (
                      <SelectItem key={year} value={year.toString()}>
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Calendar */}
              <Calendar
                mode="single"
                selected={value}
                onSelect={handleDateSelect}
                month={currentMonth}
                onMonthChange={setCurrentMonth}
                disabled={disabled}
                {...(minDate && { fromDate: minDate })}
                {...(maxDate && { toDate: maxDate })}
                initialFocus
                fixedWeeks
                aria-label="Calendar date selector"
              />

              {includeTime && (
                <div className="flex flex-col gap-2 border-t pt-3" role="group" aria-label="Time selection">
                  <Label id={timeLabelId} htmlFor={timeInputId} className="text-sm font-medium">
                    Time
                  </Label>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    <Input
                      id={timeInputId}
                      type="time"
                      step="1"
                      value={timeValue}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleTimeChange(e.target.value)}
                      className="w-full"
                      aria-labelledby={timeLabelId}
                      aria-label="Select time"
                    />
                  </div>
                  <Button
                    id={doneButtonId}
                    size="sm"
                    onClick={() => setOpen(false)}
                    className="mt-2"
                    aria-label="Confirm date and time selection"
                  >
                    Done
                  </Button>
                </div>
              )}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  )
}

// Convenience wrapper for birth date/time selection
interface BirthDateTimePickerProps extends Omit<DateTimePickerProps, 'maxDate' | 'minDate'> {
  allowFuture?: boolean
}

export function BirthDateTimePicker({
  allowFuture = false,
  ...props
}: BirthDateTimePickerProps) {
  const today = new Date()

  return (
    <DateTimePicker
      {...props}
      maxDate={allowFuture ? undefined : today}
      minDate={new Date(1900, 0, 1)}
      placeholder="Select birth date"
    />
  )
}