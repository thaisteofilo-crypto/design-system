import * as React from "react"
import { Search } from "lucide-react"

import { cn } from "@/lib/utils"

// ─── Context ──────────────────────────────────────────────────────────────────

type CommandContextValue = {
  search: string
  setSearch: (value: string) => void
  registerItem: (item: RegisteredItem) => () => void
  activeId: string | null
  setActiveId: (id: string | null) => void
  visibleIds: string[]
  onItemSelect: (value: string) => void
  inputId: string
  listId: string
}

type RegisteredItem = {
  id: string
  value: string
  onSelect?: (value: string) => void
}

const CommandContext = React.createContext<CommandContextValue | null>(null)

function useCommand() {
  const ctx = React.useContext(CommandContext)
  if (!ctx) {
    throw new Error(
      "Command compound components must be rendered inside <Command>."
    )
  }
  return ctx
}

// ─── Root ─────────────────────────────────────────────────────────────────────

interface CommandProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Fires with the value of an item when selected via click or Enter. */
  onItemSelect?: (value: string) => void
  /** Controlled search input value. */
  value?: string
  /** Default search input value (uncontrolled). */
  defaultValue?: string
  onValueChange?: (value: string) => void
}

const Command = React.forwardRef<HTMLDivElement, CommandProps>(
  (
    {
      className,
      children,
      onItemSelect,
      value: controlledValue,
      defaultValue,
      onValueChange,
      ...props
    },
    ref
  ) => {
    const reactId = React.useId()
    const inputId = `cmd-input-${reactId}`
    const listId = `cmd-list-${reactId}`

    const isControlled = controlledValue !== undefined
    const [internalSearch, setInternalSearch] = React.useState(
      defaultValue ?? ""
    )
    const search = isControlled ? (controlledValue as string) : internalSearch

    const setSearch = React.useCallback(
      (next: string) => {
        if (!isControlled) setInternalSearch(next)
        onValueChange?.(next)
      },
      [isControlled, onValueChange]
    )

    const [items, setItems] = React.useState<RegisteredItem[]>([])
    const [activeId, setActiveId] = React.useState<string | null>(null)

    const registerItem = React.useCallback((item: RegisteredItem) => {
      setItems((prev) => {
        if (prev.some((p) => p.id === item.id)) {
          return prev.map((p) => (p.id === item.id ? item : p))
        }
        return [...prev, item]
      })
      return () => {
        setItems((prev) => prev.filter((p) => p.id !== item.id))
      }
    }, [])

    const visibleIds = React.useMemo(() => {
      const q = search.trim().toLowerCase()
      if (!q) return items.map((i) => i.id)
      return items
        .filter((i) => i.value.toLowerCase().includes(q))
        .map((i) => i.id)
    }, [items, search])

    // Keep activeId in sync with visible items.
    React.useEffect(() => {
      if (visibleIds.length === 0) {
        if (activeId !== null) setActiveId(null)
        return
      }
      if (!activeId || !visibleIds.includes(activeId)) {
        setActiveId(visibleIds[0])
      }
    }, [visibleIds, activeId])

    const handleItemSelect = React.useCallback(
      (value: string) => {
        onItemSelect?.(value)
        const found = items.find((i) => i.value === value)
        found?.onSelect?.(value)
      },
      [items, onItemSelect]
    )

    const value = React.useMemo<CommandContextValue>(
      () => ({
        search,
        setSearch,
        registerItem,
        activeId,
        setActiveId,
        visibleIds,
        onItemSelect: handleItemSelect,
        inputId,
        listId,
      }),
      [
        search,
        setSearch,
        registerItem,
        activeId,
        visibleIds,
        handleItemSelect,
        inputId,
        listId,
      ]
    )

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (visibleIds.length === 0) return
      if (e.key === "ArrowDown") {
        e.preventDefault()
        const currentIdx = activeId ? visibleIds.indexOf(activeId) : -1
        const next = visibleIds[(currentIdx + 1) % visibleIds.length]
        setActiveId(next)
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        const currentIdx = activeId ? visibleIds.indexOf(activeId) : 0
        const prev =
          visibleIds[
            (currentIdx - 1 + visibleIds.length) % visibleIds.length
          ]
        setActiveId(prev)
      } else if (e.key === "Home") {
        e.preventDefault()
        setActiveId(visibleIds[0])
      } else if (e.key === "End") {
        e.preventDefault()
        setActiveId(visibleIds[visibleIds.length - 1])
      } else if (e.key === "Enter") {
        if (!activeId) return
        const item = items.find((i) => i.id === activeId)
        if (item) {
          e.preventDefault()
          handleItemSelect(item.value)
        }
      }
    }

    return (
      <CommandContext.Provider value={value}>
        <div
          ref={ref}
          data-slot="command"
          onKeyDown={handleKeyDown}
          className={cn(
            "flex h-full w-full flex-col overflow-hidden rounded-lg border bg-white text-[#090E17] border-[#0B6377]/40 dark:bg-black dark:text-[#DEF7F9] dark:border-[#1A6872]",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </CommandContext.Provider>
    )
  }
)
Command.displayName = "Command"

// ─── Input ────────────────────────────────────────────────────────────────────

interface CommandInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange"> {
  value?: string
  onValueChange?: (value: string) => void
}

const CommandInput = React.forwardRef<HTMLInputElement, CommandInputProps>(
  ({ className, value, onValueChange, ...props }, ref) => {
    const { search, setSearch, activeId, listId, inputId } = useCommand()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = e.target.value
      setSearch(next)
      onValueChange?.(next)
    }

    return (
      <div
        data-slot="command-input-wrapper"
        className="flex h-12 items-center gap-2 border-b border-[#0B6377]/40 px-3 dark:border-[#1A6872]"
      >
        <Search
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-[#114F56] dark:text-[#92DCE2]"
        />
        <input
          ref={ref}
          id={inputId}
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={activeId ?? undefined}
          aria-autocomplete="list"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          data-slot="command-input"
          value={value !== undefined ? value : search}
          onChange={handleChange}
          className={cn(
            "flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-[#5E5E5E] dark:placeholder:text-[#92DCE2] disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          {...props}
        />
      </div>
    )
  }
)
CommandInput.displayName = "CommandInput"

// ─── List ─────────────────────────────────────────────────────────────────────

const CommandList = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { listId } = useCommand()
  return (
    <div
      ref={ref}
      id={listId}
      role="listbox"
      data-slot="command-list"
      className={cn("max-h-80 overflow-x-hidden overflow-y-auto p-1", className)}
      {...props}
    />
  )
})
CommandList.displayName = "CommandList"

// ─── Empty ────────────────────────────────────────────────────────────────────

const CommandEmpty = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const { visibleIds } = useCommand()
  if (visibleIds.length > 0) return null
  return (
    <div
      ref={ref}
      data-slot="command-empty"
      role="presentation"
      className={cn(
        "py-6 text-center text-sm text-[#114F56] dark:text-[#92DCE2]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
})
CommandEmpty.displayName = "CommandEmpty"

// ─── Group ────────────────────────────────────────────────────────────────────

interface CommandGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  heading?: React.ReactNode
}

const CommandGroup = React.forwardRef<HTMLDivElement, CommandGroupProps>(
  ({ className, heading, children, ...props }, ref) => {
    const { visibleIds } = useCommand()

    // Collect descendant item ids by walking children — but instead, just check
    // if at least one visible item exists in the rendered subtree using ref.
    const containerRef = React.useRef<HTMLDivElement | null>(null)
    React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement)

    const [hasVisibleItem, setHasVisibleItem] = React.useState(true)

    React.useEffect(() => {
      const node = containerRef.current
      if (!node) return
      const items = node.querySelectorAll('[data-slot="command-item"]')
      let visible = false
      items.forEach((el) => {
        const id = el.getAttribute("id")
        if (id && visibleIds.includes(id)) {
          visible = true
        }
      })
      setHasVisibleItem(visible || items.length === 0)
    }, [visibleIds, children])

    return (
      <div
        ref={containerRef}
        role="group"
        data-slot="command-group"
        hidden={!hasVisibleItem}
        className={cn(
          "overflow-hidden p-1 text-[#090E17] dark:text-[#DEF7F9]",
          className
        )}
        {...props}
      >
        {heading ? (
          <div
            data-slot="command-group-heading"
            className="px-2 py-1.5 text-xs font-mono tracking-wide text-[#114F56] dark:text-[#92DCE2]"
          >
            {heading}
          </div>
        ) : null}
        {children}
      </div>
    )
  }
)
CommandGroup.displayName = "CommandGroup"

// ─── Separator ────────────────────────────────────────────────────────────────

const CommandSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      role="separator"
      data-slot="command-separator"
      className={cn(
        "-mx-1 my-1 h-px bg-[#0B6377]/40 dark:bg-[#1A6872]",
        className
      )}
      {...props}
    />
  )
})
CommandSeparator.displayName = "CommandSeparator"

// ─── Item ─────────────────────────────────────────────────────────────────────

interface CommandItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** The value used for filtering (case-insensitive). Defaults to text content. */
  value?: string
  /** Callback fired when the item is selected. */
  onSelect?: (value: string) => void
  disabled?: boolean
}

const CommandItem = React.forwardRef<HTMLDivElement, CommandItemProps>(
  (
    {
      className,
      value: valueProp,
      onSelect,
      disabled,
      children,
      onMouseEnter,
      onClick,
      ...props
    },
    ref
  ) => {
    const reactId = React.useId()
    const id = `cmd-item-${reactId}`
    const { registerItem, visibleIds, activeId, setActiveId, onItemSelect } =
      useCommand()

    // Derive value from children if not provided.
    const derivedValue =
      valueProp ?? (typeof children === "string" ? children : "")
    const textRef = React.useRef<HTMLDivElement | null>(null)
    React.useImperativeHandle(ref, () => textRef.current as HTMLDivElement)

    const [resolvedValue, setResolvedValue] = React.useState(derivedValue)

    React.useEffect(() => {
      if (valueProp) {
        setResolvedValue(valueProp)
        return
      }
      const text = textRef.current?.textContent?.trim() ?? ""
      setResolvedValue(text)
    }, [valueProp, children])

    React.useEffect(() => {
      if (!resolvedValue) return
      const cleanup = registerItem({ id, value: resolvedValue, onSelect })
      return cleanup
    }, [id, resolvedValue, registerItem, onSelect])

    const isVisible = visibleIds.includes(id)
    const isActive = activeId === id

    if (!isVisible) {
      // Render hidden so the ref/children stay mounted; but we hide it from
      // layout. This keeps registration stable while filtering.
      return (
        <div
          ref={textRef}
          id={id}
          role="option"
          aria-hidden="true"
          aria-selected={false}
          hidden
          data-slot="command-item"
        >
          {children}
        </div>
      )
    }

    return (
      <div
        ref={textRef}
        id={id}
        role="option"
        aria-selected={isActive}
        aria-disabled={disabled || undefined}
        data-slot="command-item"
        data-active={isActive || undefined}
        data-disabled={disabled || undefined}
        onMouseEnter={(e) => {
          if (!disabled) setActiveId(id)
          onMouseEnter?.(e)
        }}
        onClick={(e) => {
          if (disabled) return
          onClick?.(e)
          if (e.defaultPrevented) return
          onItemSelect(resolvedValue)
        }}
        className={cn(
          "relative flex cursor-default select-none items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none transition-colors motion-reduce:transition-none",
          "text-[#090E17] dark:text-[#DEF7F9]",
          "data-[active]:bg-[#DEF7F9] data-[active]:text-[#090E17]",
          "dark:data-[active]:bg-[#1A6872]/40 dark:data-[active]:text-[#F2F2F2]",
          "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
          "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
CommandItem.displayName = "CommandItem"

// ─── Shortcut ─────────────────────────────────────────────────────────────────

const CommandShortcut = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => {
  return (
    <span
      ref={ref}
      data-slot="command-shortcut"
      className={cn(
        "ml-auto font-mono text-xs tracking-widest text-[#114F56] dark:text-[#92DCE2]",
        className
      )}
      {...props}
    />
  )
})
CommandShortcut.displayName = "CommandShortcut"

export {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
export type {
  CommandProps,
  CommandInputProps,
  CommandGroupProps,
  CommandItemProps,
}
