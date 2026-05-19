import * as React from "react"
import { Check, ChevronDown, Search, X } from "lucide-react"

import { cn } from "@/lib/utils"

interface MultiSelectOption {
  label: string
  value: string
  disabled?: boolean
}

interface MultiSelectProps {
  options: MultiSelectOption[]
  values?: string[]
  onValuesChange?: (values: string[]) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyMessage?: string
  disabled?: boolean
  maxVisibleChips?: number
  "aria-invalid"?: boolean
  className?: string
  id?: string
}

const MultiSelect = React.forwardRef<HTMLButtonElement, MultiSelectProps>(
  (
    {
      options,
      values = [],
      onValuesChange,
      placeholder = "Selecione...",
      searchPlaceholder = "Buscar...",
      emptyMessage = "Nenhum resultado encontrado.",
      disabled,
      maxVisibleChips = 3,
      className,
      id,
      "aria-invalid": ariaInvalid,
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false)
    const [search, setSearch] = React.useState("")
    const [activeIndex, setActiveIndex] = React.useState(0)
    const rootRef = React.useRef<HTMLDivElement | null>(null)
    const inputRef = React.useRef<HTMLInputElement | null>(null)
    const reactId = React.useId()
    const listId = `multiselect-list-${reactId}`

    const filtered = React.useMemo(() => {
      const q = search.trim().toLowerCase()
      if (!q) return options
      return options.filter((opt) => opt.label.toLowerCase().includes(q))
    }, [options, search])

    const selectedOptions = React.useMemo(
      () =>
        values
          .map((v) => options.find((o) => o.value === v))
          .filter((o): o is MultiSelectOption => Boolean(o)),
      [values, options]
    )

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
        setActiveIndex(0)
        setSearch("")
        setTimeout(() => inputRef.current?.focus(), 0)
      }
    }, [open])

    React.useEffect(() => {
      if (activeIndex >= filtered.length) setActiveIndex(0)
    }, [filtered.length, activeIndex])

    function toggleValue(opt: MultiSelectOption) {
      if (opt.disabled) return
      const exists = values.includes(opt.value)
      const next = exists
        ? values.filter((v) => v !== opt.value)
        : [...values, opt.value]
      onValuesChange?.(next)
    }

    function removeValue(val: string, e?: React.MouseEvent) {
      e?.stopPropagation()
      onValuesChange?.(values.filter((v) => v !== val))
    }

    function onTriggerKeyDown(e: React.KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault()
        setOpen(false)
        return
      }
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        if (!open) {
          e.preventDefault()
          setOpen(true)
        }
      }
    }

    function onListKeyDown(e: React.KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault()
        setOpen(false)
        return
      }
      if (e.key === "ArrowDown") {
        e.preventDefault()
        if (filtered.length === 0) return
        let next = (activeIndex + 1) % filtered.length
        let safety = filtered.length
        while (filtered[next]?.disabled && safety-- > 0) {
          next = (next + 1) % filtered.length
        }
        setActiveIndex(next)
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        if (filtered.length === 0) return
        let prev = (activeIndex - 1 + filtered.length) % filtered.length
        let safety = filtered.length
        while (filtered[prev]?.disabled && safety-- > 0) {
          prev = (prev - 1 + filtered.length) % filtered.length
        }
        setActiveIndex(prev)
      } else if (e.key === "Home") {
        e.preventDefault()
        setActiveIndex(0)
      } else if (e.key === "End") {
        e.preventDefault()
        setActiveIndex(Math.max(0, filtered.length - 1))
      } else if (e.key === "Enter") {
        if (filtered[activeIndex]) {
          e.preventDefault()
          toggleValue(filtered[activeIndex])
        }
      }
    }

    const visibleChips = selectedOptions.slice(0, maxVisibleChips)
    const remainingCount = selectedOptions.length - visibleChips.length

    return (
      <div
        ref={rootRef}
        data-slot="multi-select"
        className={cn("relative inline-block w-full", className)}
      >
        <button
          ref={ref}
          type="button"
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-haspopup="listbox"
          aria-invalid={ariaInvalid}
          disabled={disabled}
          onClick={() => !disabled && setOpen((o) => !o)}
          onKeyDown={onTriggerKeyDown}
          data-slot="multi-select-trigger"
          data-state={open ? "open" : "closed"}
          className={cn(
            "flex min-h-11 w-full items-center justify-between gap-2 rounded-lg border px-2 py-1.5 text-sm outline-none transition-colors",
            "border-[#0B6377] bg-[#F2F2F2] text-[#090E17]",
            "hover:bg-[#DEF7F9]",
            "focus-visible:ring-2 focus-visible:ring-[#0B6377]/50",
            "dark:border-[#35BDC8] dark:bg-[#0B363C] dark:text-[#F2F2F2] dark:hover:bg-[#1A6872]/50",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "aria-invalid:border-[#C72211] aria-invalid:ring-2 aria-invalid:ring-[#C72211]/25"
          )}
        >
          <span className="flex flex-1 flex-wrap items-center gap-1 text-left">
            {selectedOptions.length === 0 ? (
              <span className="px-1 text-[#5E5E5E] dark:text-[#92DCE2]">
                {placeholder}
              </span>
            ) : (
              <>
                {visibleChips.map((opt) => (
                  <span
                    key={opt.value}
                    data-slot="multi-select-chip"
                    className={cn(
                      "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs",
                      "border-[#0B6377] bg-[#DEF7F9] text-[#0B6377]",
                      "dark:border-[#35BDC8] dark:bg-[#1A6872] dark:text-[#92DCE2]"
                    )}
                  >
                    <span className="truncate">{opt.label}</span>
                    <span
                      role="button"
                      tabIndex={-1}
                      aria-label={`Remover ${opt.label}`}
                      onClick={(e) => removeValue(opt.value, e)}
                      onMouseDown={(e) => e.stopPropagation()}
                      className={cn(
                        "ml-0.5 inline-flex size-4 cursor-pointer items-center justify-center rounded-sm",
                        "hover:bg-[#0B6377]/15 dark:hover:bg-[#35BDC8]/30"
                      )}
                    >
                      <X aria-hidden="true" className="size-3" />
                    </span>
                  </span>
                ))}
                {remainingCount > 0 && (
                  <span
                    className={cn(
                      "inline-flex items-center rounded-md px-1.5 py-0.5 font-mono text-xs",
                      "bg-[#F2F2F2] text-[#114F56]",
                      "dark:bg-transparent dark:text-[#92DCE2]"
                    )}
                  >
                    +{remainingCount} mais
                  </span>
                )}
              </>
            )}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-4 shrink-0 text-[#0B6377] transition-transform dark:text-[#92DCE2] motion-reduce:transition-none",
              open && "rotate-180"
            )}
          />
        </button>

        {open && (
          <div
            data-slot="multi-select-content"
            className={cn(
              "absolute top-full z-50 mt-1 w-full overflow-hidden rounded-lg border shadow-lg",
              "border-[#0B6377]/40 bg-white",
              "dark:border-[#1A6872] dark:bg-[#0B363C]"
            )}
          >
            <div
              data-slot="multi-select-search"
              className={cn(
                "flex h-11 items-center gap-2 border-b px-3",
                "border-[#0B6377]/40 dark:border-[#1A6872]"
              )}
            >
              <Search
                aria-hidden="true"
                className="size-4 shrink-0 text-[#114F56] dark:text-[#92DCE2]"
              />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={onListKeyDown}
                placeholder={searchPlaceholder}
                aria-controls={listId}
                aria-autocomplete="list"
                autoComplete="off"
                spellCheck={false}
                className={cn(
                  "flex h-full w-full bg-transparent text-sm outline-none",
                  "text-[#090E17] placeholder:text-[#5E5E5E]",
                  "dark:text-[#F2F2F2] dark:placeholder:text-[#92DCE2]"
                )}
              />
            </div>
            <ul
              id={listId}
              role="listbox"
              aria-multiselectable={true}
              data-slot="multi-select-list"
              className="max-h-64 overflow-y-auto p-1"
            >
              {filtered.length === 0 ? (
                <li
                  role="presentation"
                  className="py-6 text-center text-sm text-[#114F56] dark:text-[#92DCE2]"
                >
                  {emptyMessage}
                </li>
              ) : (
                filtered.map((opt, idx) => {
                  const isSelected = values.includes(opt.value)
                  const isActive = idx === activeIndex
                  return (
                    <li
                      key={opt.value}
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={opt.disabled || undefined}
                      data-slot="multi-select-item"
                      data-active={isActive || undefined}
                      data-selected={isSelected || undefined}
                      data-disabled={opt.disabled || undefined}
                      onMouseEnter={() => !opt.disabled && setActiveIndex(idx)}
                      onClick={() => toggleValue(opt)}
                      className={cn(
                        "relative flex cursor-default select-none items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none transition-colors motion-reduce:transition-none",
                        "text-[#090E17] dark:text-[#DEF7F9]",
                        isActive &&
                          "bg-[#DEF7F9] text-[#090E17] dark:bg-[#1A6872]/40 dark:text-[#F2F2F2]",
                        opt.disabled && "pointer-events-none opacity-50"
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors",
                          isSelected
                            ? "border-[#0B6377] bg-[#0B6377] text-white dark:border-[#35BDC8] dark:bg-[#35BDC8] dark:text-[#090E17]"
                            : "border-[#1A6872] bg-white dark:border-[#35BDC8] dark:bg-[#0B363C]"
                        )}
                      >
                        {isSelected && <Check className="size-3" />}
                      </span>
                      <span className="flex-1 truncate">{opt.label}</span>
                    </li>
                  )
                })
              )}
            </ul>
          </div>
        )}
      </div>
    )
  }
)
MultiSelect.displayName = "MultiSelect"

export { MultiSelect }
export type { MultiSelectProps, MultiSelectOption }
