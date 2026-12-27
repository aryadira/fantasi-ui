import * as React from "react"
import { Tooltip } from "radix-ui"

import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

/** A slip of parchment pinned next to whatever it explains. */
function ParchmentTooltip({
  content,
  title,
  side = "top",
  delay = 200,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
}: {
  content: React.ReactNode
  title?: React.ReactNode
  side?: "top" | "right" | "bottom" | "left"
  /** Milliseconds of hovering before it appears. */
  delay?: number
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
  /** The element being explained. It must be focusable and accept a ref. */
  children: React.ReactElement
}) {
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const [realm, setRealm] = React.useState<string>()
  const anchor = React.useRef<HTMLSpanElement>(null)
  const open = openProp ?? innerOpen

  // The slip leaves the page's flow, so it has to bring its realm along.
  React.useLayoutEffect(() => {
    if (open) setRealm(anchor.current?.closest("[data-realm]")?.getAttribute("data-realm") ?? undefined)
  }, [open])

  return (
    <Tooltip.Provider delayDuration={delay}>
      <span ref={anchor} hidden />
      <Tooltip.Root
        open={open}
        onOpenChange={(next) => {
          if (next) playSfx("page", anchor.current?.parentElement)
          setInnerOpen(next)
          onOpenChange?.(next)
        }}
      >
        <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            data-realm={realm}
            data-slot="fantasi-parchment-tooltip"
            side={side}
            sideOffset={8}
            collisionPadding={10}
            className={cn("z-50 max-w-72 text-center text-ink drop-shadow-[0_8px_12px_rgb(0_0_0/0.35)]", className)}
          >
            <style href="fantasi-parchment-tooltip" precedence="default">{`
              @keyframes fantasi-parchment-pin {
                0% { opacity: 0; transform: rotate(-9deg) translateY(-8px) scale(0.8) }
                45% { opacity: 1; transform: rotate(3deg) }
                75% { transform: rotate(-1.5deg) }
                100% { transform: none }
              }
            `}</style>
            <div className="relative origin-top motion-safe:[animation:fantasi-parchment-pin_360ms_ease-out]">
              <div className="realm-round relative bg-vellum bg-(image:--realm-grain) px-6 pb-4 pt-5 leading-snug [--notch:5px]">
                <span aria-hidden className="realm-round pointer-events-none absolute inset-1 border border-metal [--notch:4px]" />
                {title ? (
                  <p className="mb-1.5 border-b border-metal/70 pb-1.5 font-display text-lg font-semibold leading-tight">{title}</p>
                ) : null}
                {content}
              </div>
              <span aria-hidden className="absolute left-1/2 top-0 size-6 -translate-1/2 drop-shadow-[0_2px_1px_rgb(0_0_0/0.35)]">
                <span className="realm-pip absolute inset-0 bg-metal-ink" />
                <span className="realm-pip absolute inset-[2px] bg-gold bg-(image:--realm-sheen)" />
              </span>
            </div>
            <Tooltip.Arrow width={16} height={8} className="fill-vellum" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}

export { ParchmentTooltip }
