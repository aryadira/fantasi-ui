import * as React from "react"

import { playFx, pop } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const RUNES = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ".split("")
const STAR = "M0-10C.8-2.600 2.600-.8 10 0 2.600.8.8 2.600 0 10-.8 2.600-2.600.8-10 0-2.600-.8-.8-2.600 0-10Z"

function polygon(points: number, step: number, radius: number) {
  let path = ""
  for (let start = 0; start < points; start++) {
    const at = (i: number) => {
      const angle = ((i % points) / points) * Math.PI * 2 - Math.PI / 2
      return `${(Math.cos(angle) * radius).toFixed(2)} ${(Math.sin(angle) * radius).toFixed(2)}`
    }
    path += `M${at(start)}L${at(start + step)}`
  }
  return path
}

/** A turning sigil. Give it a value to charge it, or leave it out for a loader. */
function MagicCircle({
  label = "Loading",
  value,
  max = 100,
  tone = "gold",
  points = 6,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  label?: string
  value?: number
  max?: number
  tone?: "gold" | "vermilion" | "verdigris" | "lapis" | "amethyst"
  /** Corners of the star in the middle, from 5 to 9. */
  points?: number
}) {
  const id = React.useId()
  const root = React.useRef<HTMLDivElement>(null)
  const share = value === undefined ? undefined : Math.min(Math.max(value / max, 0), 1)
  const full = share === 1
  const wasFull = React.useRef(full)

  React.useEffect(() => {
    if (full && !wasFull.current) {
      playSfx("cast", root.current, { auto: true })
      playFx("ring", root.current, { color: tone })
      playFx("burst", root.current, { color: tone, amount: 1.6 })
      pop(root.current, 0.06)
    }
    wasFull.current = full
  }, [full, tone])

  return (
    <div
      ref={root}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      data-slot="fantasi-magic-circle"
      className={cn("relative grid size-56 place-items-center", className)}
      style={{ "--sigil": `var(--${tone}-ink)`, "--sigil-fill": `var(--${tone})` } as React.CSSProperties}
      {...props}
    >
      <svg aria-hidden viewBox="-110 -110 220 220" fill="none" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <radialGradient id={id}>
            <stop offset="0.1" stopColor="var(--sigil-fill)" stopOpacity="0.42" />
            <stop offset="0.6" stopColor="var(--sigil-fill)" stopOpacity="0.1" />
            <stop offset="1" stopColor="var(--sigil-fill)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle r="110" fill={`url(#${id})`} className="animate-fantasi-glow motion-reduce:animate-none" />
        <g stroke="var(--sigil)">
          <circle r="103" strokeWidth="0.8" />
          <circle r="80" strokeWidth="0.8" />
          <circle r="54" strokeWidth="1.2" />
          <circle r="50" strokeWidth="0.5" />
        </g>
        <circle r="98.5" stroke="var(--sigil)" strokeOpacity="0.25" strokeWidth="3" />
        <circle
          r="98.5"
          pathLength={1}
          stroke="var(--sigil)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={share === undefined ? "0.18 0.82" : `${share} 1`}
          className={cn(
            "[filter:drop-shadow(0_0_4px_var(--sigil-fill))]",
            share === undefined
              ? "origin-[0_0] animate-fantasi-turn [animation-duration:2.4s]"
              : "origin-[0_0] -rotate-90 transition-[stroke-dasharray] duration-500 ease-out motion-reduce:transition-none",
            share === 0 && "opacity-0"
          )}
        />
        <g className="origin-[0_0] animate-fantasi-turn motion-reduce:animate-none" fill="var(--sigil)">
          {RUNES.map((rune, i) => (
            <text
              key={rune}
              transform={`rotate(${i * 15}) translate(0 -87)`}
              textAnchor="middle"
              className="text-[12px] transition-[fill-opacity] duration-500"
              fillOpacity={share === undefined || i / 24 < share ? 1 : 0.3}
            >
              {rune}
            </text>
          ))}
        </g>
        <g className="origin-[0_0] animate-fantasi-turn [animation-direction:reverse] motion-reduce:animate-none">
          <path d={polygon(points, 2, 79)} stroke="var(--sigil)" strokeWidth="1.2" strokeLinejoin="round" />
          {Array.from({ length: points }, (_, i) => (
            <path key={i} d={STAR} fill="var(--sigil)" transform={`rotate(${(i * 360) / points}) translate(0 -79) scale(0.75)`} />
          ))}
        </g>
        <g className="origin-[0_0] animate-fantasi-turn [animation-duration:14s] motion-reduce:animate-none">
          <circle r="44" stroke="var(--sigil)" strokeWidth="2.5" strokeDasharray="0.500 5.260" strokeLinecap="round" />
        </g>
      </svg>
      <div className="relative grid max-w-[44%] place-items-center text-center font-display text-2xl font-bold leading-none">
        {children ?? (share === undefined ? null : `${Math.round(share * 100)}%`)}
      </div>
    </div>
  )
}

export { MagicCircle }
