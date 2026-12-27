import * as React from "react"
import { DropdownMenu } from "radix-ui"

import { Glyph, type GlyphName } from "@/components/fantasi/glyph"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const RealmContext = React.createContext<string | undefined>(undefined)

function TavernMenu({ onOpenChange, open: openProp, defaultOpen = false, children, ...props }: React.ComponentProps<typeof DropdownMenu.Root>) {
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const [realm, setRealm] = React.useState<string>()
  const anchor = React.useRef<HTMLSpanElement>(null)
  const open = openProp ?? innerOpen

  // The menu leaves the page's flow, so it has to bring its realm along.
  React.useLayoutEffect(() => {
    if (open) setRealm(anchor.current?.closest("[data-realm]")?.getAttribute("data-realm") ?? undefined)
  }, [open])

  return (
    <RealmContext value={realm}>
      <span ref={anchor} hidden />
      <DropdownMenu.Root
        open={open}
        onOpenChange={(next) => {
          playSfx(next ? "chain" : "tick", anchor.current?.parentElement)
          setInnerOpen(next)
          onOpenChange?.(next)
        }}
        {...props}
      >
        {children}
      </DropdownMenu.Root>
    </RealmContext>
  )
}

const TavernMenuTrigger = DropdownMenu.Trigger

/** A sign that swings from two fine chains. */
function TavernMenuContent({
  title,
  glyph,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof DropdownMenu.Content>, "title"> & {
  /** Lettered across the top of the sign. */
  title?: React.ReactNode
  glyph?: GlyphName
}) {
  const realm = React.useContext(RealmContext)

  return (
    <DropdownMenu.Portal>
      <DropdownMenu.Content
        data-realm={realm}
        data-slot="fantasi-tavern-menu"
        sideOffset={4}
        collisionPadding={10}
        className={cn("z-50 w-64 max-w-[calc(100vw-20px)] text-popover-foreground outline-none data-[state=closed]:animate-fantasi-leave", className)}
        {...props}
      >
        <style href="fantasi-tavern-menu" precedence="default">{`
          @keyframes fantasi-tavern-swing {
            0% { opacity: 0; transform: rotate(6deg) translateY(-18px) }
            25% { opacity: 1; transform: rotate(-3.5deg) }
            50% { transform: rotate(2deg) }
            75% { transform: rotate(-0.8deg) }
            100% { transform: none }
          }
        `}</style>
        <div className="origin-top drop-shadow-[0_14px_18px_rgb(0_0_0/0.35)] motion-safe:[animation:fantasi-tavern-swing_800ms_ease-in-out]">
          <svg aria-hidden viewBox="0 0 256 32" className="block w-full fill-none stroke-metal">
            <path d="M14 5h228" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M14 5m-9 0l9-4 9 4-9 4zM242 5m-9 0l9-4 9 4-9 4z" className="fill-metal" strokeWidth="0" />
            {[52, 204].map((x) => (
              <g key={x} strokeWidth="1.5">
                <ellipse cx={x} cy="10" rx="2.6" ry="4.5" />
                <path d={`M${x} 13v5M${x} 23v5`} strokeWidth="2" />
                <ellipse cx={x} cy="20" rx="2.6" ry="4.5" />
                <ellipse cx={x} cy="29" rx="2.6" ry="4.5" />
              </g>
            ))}
          </svg>
          <div className="realm-round mat-panel relative border-(length:--realm-frame-w) border-metal bg-popover p-2.5 [--notch:6px]">
            <span aria-hidden className="realm-round pointer-events-none absolute inset-1 border border-metal/40 [--notch:5px]" />
            {title ? (
              <div className="mb-1 flex items-center justify-center gap-2 px-3 py-1.5 font-display text-2xl font-semibold leading-tight text-metal-ink">
                {glyph ? <Glyph name={glyph} /> : null}
                {title}
              </div>
            ) : null}
            {children}
          </div>
        </div>
      </DropdownMenu.Content>
    </DropdownMenu.Portal>
  )
}

function TavernMenuItem({
  glyph,
  hint,
  className,
  onSelect,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenu.Item> & {
  glyph?: GlyphName
  /** A price, count or shortcut at the end of the row. */
  hint?: React.ReactNode
}) {
  const row = React.useRef<HTMLSpanElement>(null)

  return (
    <DropdownMenu.Item
      data-slot="fantasi-tavern-menu-item"
      onFocus={() => playSfx("tick", row.current)}
      onSelect={(event) => {
        playSfx("choose", row.current)
        onSelect?.(event)
      }}
      className={cn(
        "group relative flex min-h-11 cursor-pointer select-none items-center gap-3 rounded-full px-4 py-1.5 font-semibold leading-tight outline-none transition-[background-color,padding] duration-200 ease-out data-disabled:cursor-not-allowed data-disabled:opacity-50 data-highlighted:bg-button data-highlighted:pl-5 data-highlighted:text-button-ink motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      {glyph ? <Glyph name={glyph} className="text-metal group-data-highlighted:text-gold" /> : null}
      <span ref={row} className="min-w-0 flex-1">{children}</span>
      {hint ? <span className="tabular-nums opacity-85">{hint}</span> : null}
    </DropdownMenu.Item>
  )
}

function TavernMenuSeparator({ className, ...props }: React.ComponentProps<typeof DropdownMenu.Separator>) {
  return (
    <DropdownMenu.Separator className={cn("mx-4 my-1.5 flex items-center gap-2", className)} {...props}>
      <span className="h-px flex-1 bg-linear-to-r from-transparent to-metal" />
      <span className="realm-pip size-3 bg-metal" />
      <span className="h-px flex-1 bg-linear-to-l from-transparent to-metal" />
    </DropdownMenu.Separator>
  )
}

export { TavernMenu, TavernMenuTrigger, TavernMenuContent, TavernMenuItem, TavernMenuSeparator }
