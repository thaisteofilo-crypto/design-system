import * as React from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

// ─── Context ──────────────────────────────────────────────────────────────────

type NavigationMenuContextValue = {
  openItem: string | null
  setOpenItem: (value: string | null) => void
  scheduleClose: () => void
  cancelClose: () => void
  registerId: () => string
}

const NavigationMenuContext =
  React.createContext<NavigationMenuContextValue | null>(null)

function useNavigationMenu() {
  const ctx = React.useContext(NavigationMenuContext)
  if (!ctx) {
    throw new Error(
      "NavigationMenu compound components must be rendered inside <NavigationMenu>."
    )
  }
  return ctx
}

type NavigationMenuItemContextValue = {
  id: string
  isOpen: boolean
  hasContent: boolean
  setHasContent: (value: boolean) => void
}

const NavigationMenuItemContext =
  React.createContext<NavigationMenuItemContextValue | null>(null)

function useNavigationMenuItem() {
  const ctx = React.useContext(NavigationMenuItemContext)
  if (!ctx) {
    throw new Error(
      "NavigationMenuTrigger and NavigationMenuContent must be rendered inside <NavigationMenuItem>."
    )
  }
  return ctx
}

// ─── Root ─────────────────────────────────────────────────────────────────────

interface NavigationMenuProps extends React.HTMLAttributes<HTMLElement> {
  /** Delay before closing the popup after pointer leave (ms). Default 150. */
  closeDelay?: number
}

const NavigationMenu = React.forwardRef<HTMLElement, NavigationMenuProps>(
  ({ className, children, closeDelay = 150, ...props }, ref) => {
    const [openItem, setOpenItemState] = React.useState<string | null>(null)
    const closeTimerRef = React.useRef<number | null>(null)
    const idCounterRef = React.useRef(0)

    const cancelClose = React.useCallback(() => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current)
        closeTimerRef.current = null
      }
    }, [])

    const scheduleClose = React.useCallback(() => {
      cancelClose()
      closeTimerRef.current = window.setTimeout(() => {
        setOpenItemState(null)
        closeTimerRef.current = null
      }, closeDelay)
    }, [cancelClose, closeDelay])

    const setOpenItem = React.useCallback(
      (value: string | null) => {
        cancelClose()
        setOpenItemState(value)
      },
      [cancelClose]
    )

    const registerId = React.useCallback(() => {
      idCounterRef.current += 1
      return `nav-menu-item-${idCounterRef.current}`
    }, [])

    React.useEffect(() => {
      return () => {
        if (closeTimerRef.current !== null) {
          window.clearTimeout(closeTimerRef.current)
        }
      }
    }, [])

    const value = React.useMemo(
      () => ({ openItem, setOpenItem, scheduleClose, cancelClose, registerId }),
      [openItem, setOpenItem, scheduleClose, cancelClose, registerId]
    )

    return (
      <NavigationMenuContext.Provider value={value}>
        <nav
          ref={ref}
          data-slot="navigation-menu"
          aria-label={props["aria-label"] ?? "Main"}
          className={cn("relative z-10 flex max-w-max", className)}
          onMouseLeave={scheduleClose}
          onMouseEnter={cancelClose}
          {...props}
        >
          {children}
        </nav>
      </NavigationMenuContext.Provider>
    )
  }
)
NavigationMenu.displayName = "NavigationMenu"

// ─── List ─────────────────────────────────────────────────────────────────────

const NavigationMenuList = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => {
  return (
    <ul
      ref={ref}
      role="menubar"
      data-slot="navigation-menu-list"
      className={cn(
        "group flex flex-1 list-none items-center justify-center gap-1",
        className
      )}
      {...props}
    />
  )
})
NavigationMenuList.displayName = "NavigationMenuList"

// ─── Item ─────────────────────────────────────────────────────────────────────

const NavigationMenuItem = React.forwardRef<
  HTMLLIElement,
  React.HTMLAttributes<HTMLLIElement>
>(({ className, children, ...props }, ref) => {
  const { openItem, setOpenItem, scheduleClose, cancelClose, registerId } =
    useNavigationMenu()
  const idRef = React.useRef<string | null>(null)
  if (idRef.current === null) {
    idRef.current = registerId()
  }
  const id = idRef.current
  const [hasContent, setHasContent] = React.useState(false)
  const isOpen = openItem === id

  const value = React.useMemo(
    () => ({ id, isOpen, hasContent, setHasContent }),
    [id, isOpen, hasContent]
  )

  return (
    <NavigationMenuItemContext.Provider value={value}>
      <li
        ref={ref}
        role="none"
        data-slot="navigation-menu-item"
        data-state={isOpen ? "open" : "closed"}
        className={cn("relative", className)}
        onMouseEnter={() => {
          cancelClose()
          if (hasContent) setOpenItem(id)
        }}
        onMouseLeave={() => {
          if (hasContent) scheduleClose()
        }}
        {...props}
      >
        {children}
      </li>
    </NavigationMenuItemContext.Provider>
  )
})
NavigationMenuItem.displayName = "NavigationMenuItem"

// ─── Trigger ──────────────────────────────────────────────────────────────────

const navigationMenuItemBaseClass =
  "group inline-flex h-10 items-center justify-center gap-1 rounded-md px-3 text-sm font-medium text-[#090E17] hover:bg-[#DEF7F9] hover:text-[#090E17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6377] focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-[#DEF7F9] dark:text-[#DEF7F9] dark:hover:bg-[#1A6872]/30 dark:hover:text-[#F2F2F2] dark:focus-visible:ring-[#35BDC8] dark:data-[state=open]:bg-[#1A6872]/30 transition-colors motion-reduce:transition-none"

interface NavigationMenuTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const NavigationMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  NavigationMenuTriggerProps
>(({ className, children, onClick, ...props }, ref) => {
  const { openItem, setOpenItem, cancelClose } = useNavigationMenu()
  const item = useNavigationMenuItem()

  React.useEffect(() => {
    item.setHasContent(true)
    return () => item.setHasContent(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const isOpen = openItem === item.id

  return (
    <button
      ref={ref}
      type="button"
      role="menuitem"
      aria-haspopup="menu"
      aria-expanded={isOpen}
      data-slot="navigation-menu-trigger"
      data-state={isOpen ? "open" : "closed"}
      className={cn(navigationMenuItemBaseClass, className)}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented) return
        cancelClose()
        setOpenItem(isOpen ? null : item.id)
      }}
      onFocus={() => {
        cancelClose()
        setOpenItem(item.id)
      }}
      {...props}
    >
      {children}
      <ChevronDown
        aria-hidden="true"
        className={cn(
          "h-4 w-4 transition-transform duration-200 motion-reduce:transition-none",
          isOpen && "rotate-180"
        )}
      />
    </button>
  )
})
NavigationMenuTrigger.displayName = "NavigationMenuTrigger"

// ─── Content (dropdown) ───────────────────────────────────────────────────────

const NavigationMenuContentContext = React.createContext(false)

interface NavigationMenuContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  align?: "start" | "center" | "end"
}

const NavigationMenuContent = React.forwardRef<
  HTMLDivElement,
  NavigationMenuContentProps
>(({ className, align = "start", children, ...props }, ref) => {
  const item = useNavigationMenuItem()
  const { cancelClose, scheduleClose } = useNavigationMenu()

  if (!item.isOpen) return null

  const alignClass =
    align === "center"
      ? "left-1/2 -translate-x-1/2"
      : align === "end"
        ? "right-0"
        : "left-0"

  return (
    <NavigationMenuContentContext.Provider value={true}>
      <div
        ref={ref}
        role="menu"
        data-slot="navigation-menu-content"
        data-state={item.isOpen ? "open" : "closed"}
        className={cn(
          "absolute top-full mt-2 min-w-[14rem] rounded-lg border bg-white p-2 shadow-lg",
          "border-[#0B6377]/40 dark:border-[#1A6872] dark:bg-black dark:shadow-black/60",
          "animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-150",
          "motion-reduce:animate-none",
          alignClass,
          className
        )}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        {...props}
      >
        {children}
      </div>
    </NavigationMenuContentContext.Provider>
  )
})
NavigationMenuContent.displayName = "NavigationMenuContent"

// ─── Link ─────────────────────────────────────────────────────────────────────

interface NavigationMenuLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  active?: boolean
}

const NavigationMenuLink = React.forwardRef<
  HTMLAnchorElement,
  NavigationMenuLinkProps
>(({ className, active, children, ...props }, ref) => {
  const insideContent = React.useContext(NavigationMenuContentContext)

  const topLevelClass = navigationMenuItemBaseClass
  const rowClass =
    "block w-full select-none rounded-md px-3 py-2 text-sm leading-snug no-underline outline-none transition-colors motion-reduce:transition-none text-[#090E17] hover:bg-[#DEF7F9] focus-visible:bg-[#DEF7F9] dark:text-[#DEF7F9] dark:hover:bg-[#1A6872]/30 dark:focus-visible:bg-[#1A6872]/30"

  const baseClass = insideContent ? rowClass : topLevelClass

  return (
    <a
      ref={ref}
      role="menuitem"
      data-slot="navigation-menu-link"
      data-active={active || undefined}
      className={cn(
        baseClass,
        active && "text-[#0B6377] dark:text-[#35BDC8]",
        className
      )}
      {...props}
    >
      {children}
    </a>
  )
})
NavigationMenuLink.displayName = "NavigationMenuLink"

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
}
export type {
  NavigationMenuProps,
  NavigationMenuTriggerProps,
  NavigationMenuContentProps,
  NavigationMenuLinkProps,
}
