import * as React from "react"
import { Check, ChevronDown, Search } from "lucide-react"

import { cn } from "@/lib/utils"

interface ComboboxOption {
  label: string
  value: string
  disabled?: boolean
}

interface ComboboxProps {
  options: ComboboxOption[]
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyMessage?: string
  disabled?: boolean
  "aria-invalid"?: boolean
  className?: string
  id?: string
  name?: string
}

const Combobox = React.forwardRef<HTMLButtonElement, ComboboxProps>(
  (
    {
      options,
      value,
      onValueChange,
      placeholder = "Selecione...",
      searchPlaceholder = "Buscar...",
      emptyMessage = "Nenhum resultado encontrado.",
      disabled,
      className,
      id,
      name,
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
    const listId = `combobox-list-${reactId}`

    const filtered = React.useMemo(() => {
      const q = search.trim().toLowerCase()
      if (!q) return options
      return options.filter((opt) => opt.label.toLowerCase().includes(q))
    }, [options, search])

    const selected = React.useMemo(
      () => options.find((opt) => opt.value === value),
      [options, value]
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
        // focus input after popover opens
        setTimeout(() => inputRef.current?.focus(), 0)
      }
    }, [open])

    React.useEffect(() => {
      if (activeIndex >= filtered.length) setActiveIndex(0)
    }, [filtered.length, activeIndex])

    function selectOption(opt: ComboboxOption) {
      if (opt.disabled) return
      onValueChange?.(opt.value)
      setOpen(false)
    }

    function onKeyDown(e: React.KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault()
        setOpen(false)
        return
      }
      if (e.key === "ArrowDown") {
        e.preventDefault()
        if (!open) {
          setOpen(true)
          return
        }
        if (filtered.length === 0) return
        let next = (activeIndex + 1) % filtered.length
        // skip disabled
        let safety = filtered.length
        while (filtered[next]?.disabled && safety-- > 0) {
          next = (next + 1) % filtered.length
        }
        setActiveIndex(next)
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        if (!open) {
          setOpen(true)
          return
        }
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
        if (!open) {
          e.preventDefault()
          setOpen(true)
          return
        }
        if (filtered[activeIndex]) {
          e.preventDefault()
          selectOption(filtered[activeIndex])
        }
      }
    }

    return (
      <div
        ref={rootRef}
        data-slot="combobox"
        className={cn("relative inline-block w-full", className)}
      >
        {name ? <input type="hidden" name={name} value={value ?? ""} /> : null}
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
          onKeyDown={onKeyDown}
          data-slot="combobox-trigger"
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
              "truncate text-left",
              !selected &&
                "text-[#5E5E5E] dark:text-[#92DCE2]"
            )}
          >
            {selected ? selected.label : placeholder}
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
            data-slot="combobox-content"
            className={cn(
              "absolute top-full z-50 mt-1 w-full overflow-hidden rounded-lg border shadow-lg",
              "border-[#0B6377]/40 bg-white",
              "dark:border-[#1A6872] dark:bg-[#0B363C]"
            )}
          >
            <div
              data-slot="combobox-search"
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
                onKeyDown={onKeyDown}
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
              data-slot="combobox-list"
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
                  const isSelected = opt.value === value
                  const isActive = idx === activeIndex
                  return (
                    <li
                      key={opt.value}
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={opt.disabled || undefined}
                      data-slot="combobox-item"
                      data-active={isActive || undefined}
                      data-selected={isSelected || undefined}
                      data-disabled={opt.disabled || undefined}
                      onMouseEnter={() => !opt.disabled && setActiveIndex(idx)}
                      onClick={() => selectOption(opt)}
                      className={cn(
                        "relative flex cursor-default select-none items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none transition-colors motion-reduce:transition-none",
                        "text-[#090E17] dark:text-[#DEF7F9]",
                        isActive &&
                          "bg-[#DEF7F9] text-[#090E17] dark:bg-[#1A6872]/40 dark:text-[#F2F2F2]",
                        isSelected &&
                          "bg-[#DEF7F9] text-[#0B6377] dark:bg-[#1A6872] dark:text-[#92DCE2]",
                        opt.disabled && "pointer-events-none opacity-50"
                      )}
                    >
                      <span className="flex-1 truncate">{opt.label}</span>
                      {isSelected && (
                        <Check
                          aria-hidden="true"
                          className="size-4 shrink-0 text-[#0B6377] dark:text-[#92DCE2]"
                        />
                      )}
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
Combobox.displayName = "Combobox"

export { Combobox }
export type { ComboboxProps, ComboboxOption }
