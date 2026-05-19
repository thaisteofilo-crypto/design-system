import * as React from "react"
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

type Locale = "pt-BR" | "en-US"

interface DatePickerProps {
  value?: Date | null
  onValueChange?: (date: Date | null) => void
  placeholder?: string
  locale?: Locale
  minDate?: Date
  maxDate?: Date
  disabled?: boolean
  disabledDate?: (date: Date) => boolean
  "aria-invalid"?: boolean
  className?: string
  id?: string
}

const MONTH_NAMES: Record<Locale, string[]> = {
  "pt-BR": [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ],
  "en-US": [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
}

const WEEKDAY_LABELS: Record<Locale, string[]> = {
  "pt-BR": ["D", "S", "T", "Q", "Q", "S", "S"],
  "en-US": ["S", "M", "T", "W", "T", "F", "S"],
}

function pad(n: number) {
  return n.toString().padStart(2, "0")
}

function formatDate(date: Date, locale: Locale): string {
  const d = pad(date.getDate())
  const m = pad(date.getMonth() + 1)
  const y = date.getFullYear()
  return locale === "pt-BR" ? `${d}/${m}/${y}` : `${m}/${d}/${y}`
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>(
  (
    {
      value,
      onValueChange,
      placeholder = "Selecione uma data",
      locale = "pt-BR",
      minDate,
      maxDate,
      disabled,
      disabledDate,
      className,
      id,
      "aria-invalid": ariaInvalid,
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false)
    const today = React.useMemo(() => startOfDay(new Date()), [])
    const [viewDate, setViewDate] = React.useState<Date>(() => {
      if (value) return new Date(value.getFullYear(), value.getMonth(), 1)
      return new Date(today.getFullYear(), today.getMonth(), 1)
    })
    const [focusedDate, setFocusedDate] = React.useState<Date>(value ?? today)
    const rootRef = React.useRef<HTMLDivElement | null>(null)
    const reactId = React.useId()
    const dialogId = `datepicker-dialog-${reactId}`

    React.useEffect(() => {
      if (!open) return
      function handler(e: MouseEvent) {
        if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
          setOpen(false)
        }
      }
      document.addEventListener("mousedown", handler)
      return () => document.removeEventListener("mousedown", handler)
    }, [open])

    React.useEffect(() => {
      if (open) {
        const base = value ?? today
        setViewDate(new Date(base.getFullYear(), base.getMonth(), 1))
        setFocusedDate(base)
      }
    }, [open, value, today])

    const isDateDisabled = React.useCallback(
      (date: Date) => {
        const d = startOfDay(date)
        if (minDate && d < startOfDay(minDate)) return true
        if (maxDate && d > startOfDay(maxDate)) return true
        if (disabledDate?.(d)) return true
        return false
      },
      [minDate, maxDate, disabledDate]
    )

    function selectDate(date: Date) {
      if (isDateDisabled(date)) return
      onValueChange?.(date)
      setOpen(false)
    }

    function changeMonth(delta: number) {
      setViewDate(
        (prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1)
      )
    }

    function moveFocus(delta: number) {
      const next = new Date(focusedDate)
      next.setDate(next.getDate() + delta)
      setFocusedDate(next)
      // adjust view if needed
      if (
        next.getMonth() !== viewDate.getMonth() ||
        next.getFullYear() !== viewDate.getFullYear()
      ) {
        setViewDate(new Date(next.getFullYear(), next.getMonth(), 1))
      }
    }

    function onGridKeyDown(e: React.KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault()
        setOpen(false)
        return
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault()
        moveFocus(-1)
      } else if (e.key === "ArrowRight") {
        e.preventDefault()
        moveFocus(1)
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        moveFocus(-7)
      } else if (e.key === "ArrowDown") {
        e.preventDefault()
        moveFocus(7)
      } else if (e.key === "PageUp") {
        e.preventDefault()
        changeMonth(-1)
      } else if (e.key === "PageDown") {
        e.preventDefault()
        changeMonth(1)
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        selectDate(focusedDate)
      }
    }

    // build grid cells
    const year = viewDate.getFullYear()
    const month = viewDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const startWeekday = firstDay.getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const daysInPrevMonth = new Date(year, month, 0).getDate()

    const cells: { date: Date; inMonth: boolean }[] = []
    // prev month tail
    for (let i = startWeekday - 1; i >= 0; i--) {
      cells.push({
        date: new Date(year, month - 1, daysInPrevMonth - i),
        inMonth: false,
      })
    }
    // current month
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ date: new Date(year, month, d), inMonth: true })
    }
    // next month head
    while (cells.length % 7 !== 0) {
      const nextIdx = cells.length - (startWeekday + daysInMonth) + 1
      cells.push({ date: new Date(year, month + 1, nextIdx), inMonth: false })
    }
    // ensure 6 rows for consistent layout
    while (cells.length < 42) {
      const last = cells[cells.length - 1].date
      const next = new Date(last)
      next.setDate(last.getDate() + 1)
      cells.push({ date: next, inMonth: false })
    }

    return (
      <div
        ref={rootRef}
        data-slot="date-picker"
        className={cn("relative inline-block w-full", className)}
      >
        <button
          ref={ref}
          type="button"
          id={id}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-invalid={ariaInvalid}
          disabled={disabled}
          onClick={() => !disabled && setOpen((o) => !o)}
          data-slot="date-picker-trigger"
          data-state={open ? "open" : "closed"}
          className={cn(
            "flex h-11 w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm outline-none transition-colors",
            "border-[#0B6377] bg-[#F2F2F2] text-[#090E17]",
            "hover:bg-[#DEF7F9]",
            "focus-visible:ring-2 focus-visible:ring-[#0B6377]/50",
            "dark:border-[#35BDC8] dark:bg-[#0B363C] dark:text-[#F2F2F2] dark:hover:bg-[#1A6872]/50",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "aria-invalid:border-[#C72211] aria-invalid:ring-2 aria-invalid:ring-[#C72211]/25"
          )}
        >
          <span
            className={cn(
              "truncate text-left font-mono",
              !value && "font-sans text-[#5E5E5E] dark:text-[#92DCE2]"
            )}
          >
            {value ? formatDate(value, locale) : placeholder}
          </span>
          <Calendar
            aria-hidden="true"
            className="size-4 shrink-0 text-[#0B6377] dark:text-[#92DCE2]"
          />
        </button>

        {open && (
          <div
            id={dialogId}
            role="dialog"
            aria-label={
              locale === "pt-BR" ? "Seletor de data" : "Date picker"
            }
            data-slot="date-picker-content"
            className={cn(
              "absolute top-full z-50 mt-1 w-[18rem] rounded-lg border p-3 shadow-lg",
              "border-[#0B6377]/40 bg-white",
              "dark:border-[#1A6872] dark:bg-[#0B363C]"
            )}
            onKeyDown={onGridKeyDown}
          >
            <div className="mb-2 flex items-center justify-between">
              <button
                type="button"
                aria-label={
                  locale === "pt-BR" ? "Mês anterior" : "Previous month"
                }
                onClick={() => changeMonth(-1)}
                className={cn(
                  "inline-flex size-8 items-center justify-center rounded-md transition-colors",
                  "text-[#0B6377] hover:bg-[#DEF7F9]",
                  "dark:text-[#92DCE2] dark:hover:bg-[#1A6872]/40",
                  "focus-visible:ring-2 focus-visible:ring-[#0B6377]/50 outline-none"
                )}
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <div
                aria-live="polite"
                className={cn(
                  "text-sm font-medium",
                  "text-[#090E17] dark:text-[#F2F2F2]"
                )}
                style={{ fontFamily: "var(--heading)" }}
              >
                {MONTH_NAMES[locale][month]} {year}
              </div>
              <button
                type="button"
                aria-label={
                  locale === "pt-BR" ? "Próximo mês" : "Next month"
                }
                onClick={() => changeMonth(1)}
                className={cn(
                  "inline-flex size-8 items-center justify-center rounded-md transition-colors",
                  "text-[#0B6377] hover:bg-[#DEF7F9]",
                  "dark:text-[#92DCE2] dark:hover:bg-[#1A6872]/40",
                  "focus-visible:ring-2 focus-visible:ring-[#0B6377]/50 outline-none"
                )}
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div
              className={cn(
                "mb-1 grid grid-cols-7 gap-1 text-center font-mono text-xs",
                "text-[#114F56] dark:text-[#92DCE2]"
              )}
            >
              {WEEKDAY_LABELS[locale].map((d, i) => (
                <div key={`${d}-${i}`} className="py-1">
                  {d}
                </div>
              ))}
            </div>

            <div
              role="grid"
              aria-label={
                locale === "pt-BR"
                  ? `Calendário ${MONTH_NAMES[locale][month]} ${year}`
                  : `Calendar ${MONTH_NAMES[locale][month]} ${year}`
              }
              className="grid grid-cols-7 gap-1"
            >
              {cells.map((cell, idx) => {
                const isCurrentMonth = cell.inMonth
                const isToday = isSameDay(cell.date, today)
                const isSelected = value
                  ? isSameDay(cell.date, value)
                  : false
                const isFocused = isSameDay(cell.date, focusedDate)
                const cellDisabled = isDateDisabled(cell.date)
                return (
                  <button
                    key={idx}
                    type="button"
                    role="gridcell"
                    tabIndex={isFocused ? 0 : -1}
                    aria-selected={isSelected}
                    aria-disabled={cellDisabled || undefined}
                    aria-current={isToday ? "date" : undefined}
                    disabled={cellDisabled}
                    onClick={() => selectDate(cell.date)}
                    onFocus={() => setFocusedDate(cell.date)}
                    data-slot="date-picker-day"
                    data-today={isToday || undefined}
                    data-selected={isSelected || undefined}
                    data-outside={!isCurrentMonth || undefined}
                    className={cn(
                      "relative inline-flex size-9 items-center justify-center rounded-md font-mono text-sm transition-colors outline-none motion-reduce:transition-none",
                      "text-[#090E17] hover:bg-[#DEF7F9]",
                      "dark:text-[#DEF7F9] dark:hover:bg-[#1A6872]/40",
                      "focus-visible:ring-2 focus-visible:ring-[#0B6377]/50 dark:focus-visible:ring-[#35BDC8]/60",
                      !isCurrentMonth &&
                        "text-[#A4A4A4] dark:text-[#5E5E5E]",
                      isToday &&
                        !isSelected &&
                        "ring-1 ring-[#0B6377] dark:ring-[#35BDC8]",
                      isSelected &&
                        "bg-[#0B6377] text-white hover:bg-[#114F56] dark:bg-[#35BDC8] dark:text-[#090E17] dark:hover:bg-[#2CA0AB]",
                      cellDisabled &&
                        "pointer-events-none opacity-30 line-through"
                    )}
                  >
                    {cell.date.getDate()}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>
    )
  }
)
DatePicker.displayName = "DatePicker"

export { DatePicker }
export type { DatePickerProps }
