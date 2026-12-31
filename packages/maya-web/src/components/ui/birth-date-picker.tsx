/**
 * @fileoverview Unified Birth Date Picker Component
 * @description Simple and consistent date picker for birth dates across the app
 */

import * as React from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BirthDatePickerProps {
  value?: Date | string;
  onChange?: (date: Date | null) => void;
  label?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  error?: string;
  required?: boolean;
  id?: string;
}

export function BirthDatePicker({
  value,
  onChange,
  label = "Fecha de Nacimiento",
  placeholder = "Selecciona una fecha",
  className = "",
  disabled = false,
  error,
  required = false,
  id
}: BirthDatePickerProps) {
  // Convert value to string format for input
  const dateValue = React.useMemo(() => {
    if (!value) return '';

    if (typeof value === 'string') {
      // If it's already a string, validate and use it
      const date = new Date(value);
      if (isNaN(date.getTime())) return '';
      return format(date, 'yyyy-MM-dd');
    }

    if (value instanceof Date && !isNaN(value.getTime())) {
      return format(value, 'yyyy-MM-dd');
    }

    return '';
  }, [value]);

  // Get max date (today)
  const maxDate = format(new Date(), 'yyyy-MM-dd');

  // Handle date change
  const handleChange = React.useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const dateString = event.target.value;

    if (!dateString) {
      onChange?.(null);
      return;
    }

    // Create date at noon to avoid timezone issues
    const selectedDate = new Date(dateString + 'T12:00:00');

    if (isNaN(selectedDate.getTime())) {
      onChange?.(null);
      return;
    }

    onChange?.(selectedDate);
  }, [onChange]);

  const inputId = id || 'birth-date-picker';
  const hasError = Boolean(error);

  const containerId = `${inputId}-container`;
  const errorId = `${inputId}-error`;
  const helpId = `${inputId}-help`;
  const iconId = `${inputId}-icon`;

  return (
    <div id={containerId} className={cn("space-y-2", className)} role="group">
      {label && (
        <label
          htmlFor={inputId}
          className={cn(
            "block text-sm font-medium transition-colors",
            hasError
              ? "text-red-600 dark:text-red-400"
              : "text-foreground dark:text-gray-300"
          )}
        >
          {label}
          {required && <span className="text-red-500 ml-1" aria-label="Required field">*</span>}
        </label>
      )}

      <div className="relative">
        <input
          type="date"
          id={inputId}
          value={dateValue}
          onChange={handleChange}
          max={maxDate}
          disabled={disabled}
          required={required}
          placeholder={placeholder}
          aria-label={placeholder || label}
          aria-describedby={cn(
            hasError && errorId,
            !hasError && !disabled && helpId
          )}
          aria-invalid={hasError}
          className={cn(
            // Base styles
            "w-full px-4 py-2 pr-10 rounded-lg border transition-all duration-200",
            "focus:ring-2 focus:ring-offset-0 focus:border-transparent",
            "dark:bg-gray-700 dark:text-gray-200",
            "placeholder:text-gray-400 dark:placeholder:text-gray-500",

            // Hide browser calendar icon and use custom one
            "[&::-webkit-calendar-picker-indicator]:opacity-0",
            "[&::-webkit-calendar-picker-indicator]:absolute",
            "[&::-webkit-calendar-picker-indicator]:right-0",
            "[&::-webkit-calendar-picker-indicator]:w-8",
            "[&::-webkit-calendar-picker-indicator]:h-8",
            "[&::-webkit-calendar-picker-indicator]:cursor-pointer",

            // Normal state
            !hasError && !disabled && [
              "border-border dark:border-gray-600",
              "focus:ring-blue-500 focus:ring-opacity-50",
              "hover:border-gray-400 dark:hover:border-gray-500"
            ],

            // Error state
            hasError && [
              "border-red-300 dark:border-red-600",
              "focus:ring-red-500 focus:ring-opacity-50",
              "bg-red-50 dark:bg-red-900/20"
            ],

            // Disabled state
            disabled && [
              "bg-muted dark:bg-gray-800",
              "border-border dark:border-gray-700",
              "text-muted-foreground dark:text-gray-400",
              "cursor-not-allowed"
            ]
          )}
        />

        {/* Custom calendar icon that overlays the hidden browser icon */}
        <CalendarIcon
          id={iconId}
          className={cn(
            "absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-colors pointer-events-none",
            hasError
              ? "text-red-400"
              : disabled
                ? "text-muted-foreground"
                : "text-muted-foreground dark:text-gray-400"
          )}
          aria-hidden="true"
        />
      </div>

      {error && (
        <p id={errorId} className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1" role="alert" aria-live="polite">
          <span className="text-red-500" aria-hidden="true">⚠</span>
          {error}
        </p>
      )}

      {!error && !disabled && (
        <p id={helpId} className="text-xs text-muted-foreground dark:text-gray-400">
          Selecciona tu fecha de nacimiento para calcular tu Kin Maya
        </p>
      )}
    </div>
  );
}

export default BirthDatePicker;