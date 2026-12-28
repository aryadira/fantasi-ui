import * as React from "react"

import { playFx, prefersReducedMotion } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"
import { Glyph, type GlyphName } from "@/components/fantasy/glyph"

type TurnUnit = { id: string; name: string; glyph: GlyphName; side?: "ally" | "foe"; fallen?: boolean }

const SHAPES = {
  ally: "polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%)",
  foe: "polygon(0 0, 100% 0, 100% 78%, 82% 90%, 68% 80%, 50% 100%, 32% 80%, 18% 90%, 0 78%)",
}

/** Silk pennants on a rail. Whoever acts now hangs first and longest. */
function TurnOrder({
  label = "Turn order",
  units,
  active,
  sound = false,
  activeLabel = "acting now",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label?: string
  units: TurnUnit[]
  /** Id of the unit whose turn it is. The rest follow in order. */
  active: string
  sound?: boolean
  activeLabel?: string
}) {
  const list = React.useRef<HTMLOListElement>(null)
  const places = React.useRef(new Map<string, number>())
  const standing = units.filter((unit) => !unit.fallen || unit.id === active)
  const start = Math.max(0, standing.findIndex((unit) => unit.id === active))
  const order = [...standing.slice(start), ...standing.slice(0, start)]

  React.useLayoutEffect(() => {
    const seen = new Map<string, number>()
    for (const node of Array.from(list.current?.children ?? []) as HTMLElement[]) {
      const id = node.dataset.unit!
      const from = places.current.get(id)
      const to = node.offsetLeft
      seen.set(id, to)
      if (from === undefined || from === to || prefersReducedMotion()) continue
      // Going to the back of the line happens out of sight, above the rail.
      const frames =
        to > from
          ? [
              { translate: `${from - to}px 0` },
              { translate: `${from - to}px -110%`, offset: 0.4 },
              { translate: "0 -110%", offset: 0.41 },
              { translate: "0 0" },
            ]
          : [{ translate: `${from - to}px 0` }, { translate: "0 0" }]
      node.animate(frames, { duration: to > from ? 620 : 420, easing: "cubic-bezier(.3,1.2,.5,1)" })
    }
    places.current = seen
  }, [active, units])

  const mounted = React.useRef(false)
  React.useEffect(() => {
    if (mounted.current) {
      if (sound) playSfx("drum", list.current, { auto: true })
      playFx("motes", list.current?.firstElementChild, { amount: 0.4 })
    }
    mounted.current = true
  }, [active, sound])

  return (
    <div data-slot="fantasy-turn-order" className={cn("w-full min-w-0 max-w-xl", className)} {...props}>
      <div aria-hidden className="relative z-10 flex items-center">
        <span className="realm-pip size-4 shrink-0 bg-[color-mix(in_oklab,var(--metal)_50%,var(--metal-ink))]" />
        <span className="-mx-0.5 h-[2px] flex-1 bg-[color-mix(in_oklab,var(--metal)_50%,var(--metal-ink))] bg-(image:--realm-sheen)" />
        <span className="realm-pip size-4 shrink-0 bg-[color-mix(in_oklab,var(--metal)_50%,var(--metal-ink))]" />
      </div>
      <ol ref={list} aria-label={label} className="relative -mt-[7px] flex h-36 items-start gap-2 overflow-x-auto overflow-y-hidden px-6 [scrollbar-width:none]">
        {order.map((unit, index) => {
          const now = index === 0
          const shape = SHAPES[unit.side ?? "ally"]
          return (
            <li
              key={unit.id}
              data-unit={unit.id}
              aria-current={now ? "step" : undefined}
              className={cn("relative shrink-0 bg-metal transition-[width,height] duration-300 ease-out motion-reduce:transition-none", now ? "h-34 w-20" : "h-20 w-12")}
              style={{ clipPath: shape }}
            >
              <span
                className={cn(
                  "absolute inset-x-px bottom-[2px] top-0 flex flex-col items-center justify-center gap-1 pb-4 text-white",
                  unit.side === "foe"
                    ? "bg-[linear-gradient(color-mix(in_oklab,var(--vermilion)_60%,black),var(--vermilion))]"
                    : "bg-[linear-gradient(color-mix(in_oklab,var(--lapis)_60%,black),var(--lapis))]"
                )}
                style={{ clipPath: shape }}
              >
                {now ? <span aria-hidden className="absolute inset-x-0 top-0 h-1/2 animate-fantasy-glow bg-[radial-gradient(circle_at_50%_0,color-mix(in_oklab,var(--gold)_70%,transparent),transparent_70%)] motion-reduce:animate-none" /> : null}
                <Glyph name={unit.glyph} className={cn("relative text-vellum", now ? "size-10" : "size-6")} />
                <span className={cn(now ? "relative line-clamp-2 px-1.5 text-center text-sm font-bold leading-tight" : "sr-only")}>
                  {unit.name}
                  {now ? <span className="sr-only">, {activeLabel}</span> : null}
                </span>
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export { TurnOrder, type TurnUnit }
