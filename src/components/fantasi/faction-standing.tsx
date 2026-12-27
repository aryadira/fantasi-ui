import * as React from "react"

import { Glyph, type GlyphName } from "@/components/fantasi/glyph"
import { playFx, pop } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const defaultRanks = ["Hated", "Hostile", "Neutral", "Friendly", "Revered"]
const tones = ["vermilion", "vermilion", "metal", "verdigris", "gold"]

/** A pair of scales that tips from hatred to reverence. */
function FactionStanding({
  name,
  value,
  emblem = "crown",
  ranks = defaultRanks,
  description,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  name: string
  /** From -100, hated, to 100, revered. */
  value: number
  emblem?: GlyphName
  /** Five rank names, worst first. */
  ranks?: string[]
  description?: React.ReactNode
}) {
  const clamped = Math.min(Math.max(value, -100), 100)
  const rank = Math.min(Math.floor((clamped + 100) / 40), 4)
  const tilt = clamped * 0.16
  const badge = React.useRef<HTMLSpanElement>(null)
  const before = React.useRef({ clamped, rank })
  const good = Math.max(clamped, 0)
  const bad = Math.max(-clamped, 0)

  React.useEffect(() => {
    const last = before.current
    if (last.clamped === clamped) return
    playSfx(clamped > last.clamped ? "coin" : "chain", badge.current)
    if (rank !== last.rank) {
      playFx(rank > last.rank ? "burst" : "puff", badge.current, { color: tones[rank] as "gold" })
      pop(badge.current)
    }
    before.current = { clamped, rank }
  }, [clamped, rank])

  const pan = (side: -1 | 1, icon: GlyphName, weight: number) => (
    <g transform={`translate(${side * 74} 0)`}>
      {/* The pan turns back by the tilt of the beam, so it always hangs straight. */}
      <g className="transition-transform duration-1000 ease-[cubic-bezier(0.3,1.6,0.5,1)] motion-reduce:transition-none" style={{ transform: `rotate(${-tilt}deg)` }}>
        <path d="M0 0L-23 44M0 0L23 44M0 0V44" stroke="var(--metal)" strokeWidth="0.9" fill="none" />
        <path d="M-27 44H27C25 58 14 64 0 64S-25 58-27 44Z" fill={side > 0 ? "var(--gold)" : "var(--vermilion)"} stroke="var(--metal)" strokeWidth="1.5" />
        <path d="M0 44H27C25 58 14 64 0 64Z" fill="#000" fillOpacity="0.18" />
        <g className="transition-transform duration-700 motion-reduce:transition-none" style={{ transform: `translateY(44px) scale(${0.62 + weight / 230}) translateY(-30px)` }}>
          <Glyph name={icon} x="-15" y="0" width="30" height="30" className={cn("size-[30px]", side > 0 ? "text-gold" : "text-vellum")} />
        </g>
      </g>
      <circle r="3.5" fill="var(--metal)" />
    </g>
  )

  return (
    <div
      data-slot="fantasi-faction-standing"
      className={cn("w-full max-w-sm text-center", className)}
      {...props}
    >
      <div
        role="meter"
        aria-label={name}
        aria-valuemin={-100}
        aria-valuemax={100}
        aria-valuenow={clamped}
        aria-valuetext={`${ranks[rank]}, ${clamped}`}
      >
        <svg aria-hidden viewBox="-110 -34 220 146" className="block w-full overflow-visible" strokeLinejoin="round">
          <path d="M-86 72A86 86 0 0 1 86 72" fill="none" stroke="var(--border)" strokeWidth="0.8" strokeDasharray="1 4" />
          <path d="M-2.500 0h5l2 92h-9Z" fill="var(--metal)" />
          <path d="M0 0h2.500l2 92H0Z" fill="#000" fillOpacity="0.22" />
          <path d="M-34 104c2-8 14-12 34-12s32 4 34 12Z" fill="var(--metal)" />
          <path d="M0 92c20 0 32 4 34 12H0Z" fill="#000" fillOpacity="0.22" />
          <g className="transition-transform duration-1000 ease-[cubic-bezier(0.3,1.6,0.5,1)] motion-reduce:transition-none" style={{ transform: `rotate(${tilt}deg)` }}>
            <path d="M-74 0C-50-10-24-4 0-4S50-10 74 0C50-2 24 4 0 4S-50-2-74 0Z" fill="var(--metal)" stroke="var(--ink)" strokeOpacity="0.4" strokeWidth="0.6" />
            {pan(-1, "skull", bad)}
            {pan(1, "crown", good)}
          </g>
          <circle r="20" fill="color-mix(in oklab, var(--ink) 88%, #000)" stroke="var(--metal)" strokeWidth="1.8" />
          <circle r="16.5" fill="none" stroke="var(--metal)" strokeWidth="0.6" />
          <Glyph name={emblem} x="-12" y="-12" width="24" height="24" className="size-[24px] text-metal" />
          <path d="M0-34C.8-27 2-25.500 9-25 2-24.500.8-23 0-16-.8-23-2-24.500-9-25-2-25.500-.8-27 0-34Z" fill="var(--gold)" />
        </svg>
      </div>
      <p className="mt-2 font-display text-2xl font-semibold leading-tight">{name}</p>
      <div className="mt-2 flex items-center justify-center gap-2" aria-hidden>
        {ranks.map((label, i) => (
          <React.Fragment key={label}>
            {i ? <span className="h-px w-5 bg-metal/60" /> : null}
            {i === rank ? (
              <span ref={badge} className="mat-metal rounded-full bg-button px-4 py-0.5 font-semibold text-button-ink">
                {label}
              </span>
            ) : (
              <span className="realm-pip size-3.5" style={{ backgroundColor: `var(--${tones[i]})` }} />
            )}
          </React.Fragment>
        ))}
      </div>
      {description ? <p className="mt-2 text-muted-foreground">{description}</p> : null}
    </div>
  )
}

export { FactionStanding }
