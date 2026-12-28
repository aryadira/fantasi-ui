import * as React from "react"

import { Glyph, type GlyphName } from "@/components/fantasy/glyph"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

type SignpostItem = {
  label: React.ReactNode
  href: string
  glyph?: GlyphName
  /** How far it is, or any short note. */
  distance?: React.ReactNode
  current?: boolean
}

const RIGHT = "[clip-path:polygon(0_0,calc(100%-20px)_0,100%_50%,calc(100%-20px)_100%,0_100%,9px_50%)]"
const LEFT = "[clip-path:polygon(20px_0,100%_0,calc(100%-9px)_50%,100%_100%,20px_100%,0_50%)]"

/** Links on arrow boards that point left and right of a slender pole. */
function Signpost({
  label,
  items,
  onNavigate,
  className,
  ...props
}: Omit<React.ComponentProps<"nav">, "children"> & {
  label: string
  items: SignpostItem[]
  /** Runs on every click. Call preventDefault to route it yourself. */
  onNavigate?: (item: SignpostItem, event: React.MouseEvent) => void
}) {
  return (
    <nav aria-label={label} data-slot="fantasy-signpost" className={cn("relative w-full max-w-xs pb-8 pt-9", className)} {...props}>
      <style href="fantasy-signpost" precedence="default">{`
        @keyframes fantasy-signpost-swing {
          30% { transform: rotate(-2.6deg) }
          60% { transform: rotate(1.5deg) }
          80% { transform: rotate(-0.6deg) }
        }
      `}</style>
      <span aria-hidden className="mat-metal absolute bottom-3 left-1/2 top-4 w-1.5 -translate-x-1/2 rounded-full bg-metal" />
      <span aria-hidden className="realm-pip absolute left-1/2 top-0 size-9 -translate-x-1/2 bg-gold drop-shadow-[0_0_8px_var(--gold)]" />
      <svg aria-hidden viewBox="0 0 120 20" className="absolute bottom-0 left-1/2 w-32 -translate-x-1/2 fill-none stroke-metal" strokeWidth="1.5" strokeLinecap="round">
        <path d="M4 17h112M60 4c-8 0-12 13-26 13M60 4c8 0 12 13 26 13" />
        <path d="M22 17c0-6 3-9 7-10M98 17c0-6-3-9-7-10" />
      </svg>
      <ul className="relative grid gap-3">
        {items.map((item, index) => {
          const right = index % 2 === 0
          const shape = right ? RIGHT : LEFT
          return (
            <li key={item.href} className={cn("drop-shadow-[0_5px_6px_rgb(0_0_0/0.28)]", right ? "pl-6" : "pr-6")}>
              <a
                href={item.href}
                aria-current={item.current ? "page" : undefined}
                onPointerEnter={(event) => event.pointerType === "mouse" && playSfx("tick", event.currentTarget)}
                onClick={(event) => {
                  playSfx("choose", event.currentTarget)
                  onNavigate?.(item, event)
                }}
                className={cn(
                  "group/board relative flex min-h-12 items-center gap-3 rounded-sm font-display text-lg font-semibold leading-tight outline-none hover:[animation:fantasy-signpost-swing_700ms_ease-in-out] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring motion-reduce:animate-none!",
                  right ? "origin-[42%_50%] pl-6 pr-8" : "origin-[58%_50%] pl-8 pr-6",
                  item.current ? "text-button-ink" : "text-card-foreground"
                )}
              >
                <span aria-hidden className={cn("absolute inset-0 bg-metal", shape)} />
                <span
                  aria-hidden
                  className={cn(
                    "mat-panel absolute inset-[1.5px] transition-colors duration-200",
                    shape,
                    item.current ? "bg-button bg-none" : "bg-card group-hover/board:bg-accent"
                  )}
                />
                {item.glyph ? <Glyph name={item.glyph} className="relative text-metal" /> : null}
                <span className="relative min-w-0 flex-1 py-2">{item.label}</span>
                {item.distance ? <span className="relative font-sans text-sm font-semibold opacity-85">{item.distance}</span> : null}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export { Signpost, type SignpostItem }
