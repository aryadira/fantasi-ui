import * as React from "react"

import { playFx, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"
import { Glyph, type GlyphName } from "@/components/fantasi/glyph"

/** A slim boss health bar between two winged finials, with a star for each phase. */
function BossBar({
  name,
  epithet,
  level,
  value,
  max = 100,
  phases = 1,
  glyph = "skull",
  sound = false,
  phaseLabel = (phase, total) => `Phase ${phase} of ${total}`,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  name: string
  /** A line under the name, e.g. "The Drowned King". */
  epithet?: React.ReactNode
  /** Shown before the name, e.g. "Lv. 60". */
  level?: React.ReactNode
  value: number
  max?: number
  /** Splits the fight into equal phases, marked along the bar. */
  phases?: number
  glyph?: GlyphName
  sound?: boolean
  phaseLabel?: (phase: number, total: number) => string
}) {
  const nameId = React.useId()
  const bar = React.useRef<HTMLDivElement>(null)
  const root = React.useRef<HTMLDivElement>(null)
  const previous = React.useRef(value)
  const amount = Math.min(Math.max(value, 0), max)
  const ratio = max > 0 ? amount / max : 0
  const phaseOf = (part: number) => Math.min(phases, phases - Math.ceil(part * phases) + 1)
  const phase = phaseOf(ratio)
  const dead = amount === 0

  React.useEffect(() => {
    const before = previous.current
    previous.current = value
    const box = bar.current?.getBoundingClientRect()
    if (value >= before || !box) return
    const broke = phaseOf(before / max) !== phase || dead
    playFx("sparks", bar.current, { color: "vermilion", at: { x: box.left + box.width * ratio, y: box.top + box.height / 2 } })
    if (sound) playSfx(broke ? "thunder" : "hit", bar.current, { auto: true })
    if (broke) playFx("burst", bar.current, { color: "gold" })
    shake(root.current, broke ? 8 : 3)
    // Only the value should trigger this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const finial = (side?: string) => (
    <svg aria-hidden viewBox="0 0 44 32" className={cn("relative z-10 h-7 w-10 shrink-0 overflow-visible sm:h-8 sm:w-11", side)}>
      <g fill="color-mix(in oklab, var(--metal) 50%, var(--metal-ink))">
        <path d="M44 14C32 14 26 10 20 1c0 7 1 10 4 13C16 13 9 10 3 4c2 8 8 12 16 12-8 0-14 4-16 12 6-6 13-9 21-10-3 3-4 6-4 13 6-9 12-13 24-13Z" />
        <path d="M44 14C32 14 26 10 20 1c0 7 1 10 4 13C16 13 9 10 3 4c2 8 8 12 16 12h25Z" fill="white" fillOpacity="0.45" />
      </g>
    </svg>
  )

  return (
    <div ref={root} data-slot="fantasi-boss-bar" data-state={dead ? "defeated" : "alive"} className={cn("w-full text-center [text-shadow:0_1px_5px_var(--background)]", className)} {...props}>
      <p className="flex items-center justify-center gap-2.5">
        <Glyph name={glyph} className={cn("size-6 text-vermilion-ink transition-opacity duration-700", dead && "opacity-35")} />
        <span id={nameId} className={cn("font-display text-2xl font-bold leading-tight sm:text-3xl", dead && "line-through opacity-60")}>{name}</span>
        {level ? <span className="font-semibold text-metal-ink">{level}</span> : null}
      </p>
      {epithet ? <p className="text-sm text-muted-foreground">{epithet}</p> : null}
      <div className="mt-1.5 flex items-center">
        {finial("-mr-1")}
        <div
          ref={bar}
          role="meter"
          aria-labelledby={nameId}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={amount}
          aria-valuetext={phases > 1 ? `${amount} / ${max}, ${phaseLabel(phase, phases)}` : undefined}
          className="relative h-3.5 min-w-0 flex-1 rounded-full border border-metal bg-[color-mix(in_oklab,var(--ink)_70%,black)] p-[2px] shadow-[0_2px_10px_rgb(0_0_0/0.3)]"
        >
          <div className="relative size-full overflow-hidden rounded-full">
            <div className="absolute inset-y-0 left-0 bg-vellum/90 transition-[width] delay-500 duration-700 ease-out motion-reduce:transition-none" style={{ width: `${ratio * 100}%` }} />
            <div
              className="absolute inset-y-0 left-0 bg-[linear-gradient(90deg,var(--vermilion),color-mix(in_oklab,var(--vermilion)_65%,var(--gold)))] shadow-[inset_0_2px_0_rgb(255_255_255/0.35)] transition-[width] duration-200 ease-out motion-reduce:transition-none"
              style={{ width: `${ratio * 100}%` }}
            />
          </div>
          {Array.from({ length: phases - 1 }, (_, i) => (
            <span key={i} aria-hidden className="absolute inset-y-[-3px] w-px bg-metal" style={{ left: `${((i + 1) / phases) * 100}%` }} />
          ))}
        </div>
        {finial("-ml-1 -scale-x-100")}
      </div>
      {phases > 1 ? (
        <div aria-hidden className="mt-1.5 flex justify-center gap-2">
          {Array.from({ length: phases }, (_, i) => {
            const broken = dead || i < phase - 1
            return <span key={i} className={cn("realm-pip size-4 transition-[background-color,scale] duration-500", broken ? "scale-75 bg-muted-foreground/50" : "bg-gold-ink")} />
          })}
        </div>
      ) : null}
    </div>
  )
}

export { BossBar }
