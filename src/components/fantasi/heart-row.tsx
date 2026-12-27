import * as React from "react"

import { playFx, pop, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

// A heart cut like a gemstone, in two halves along a jagged break.
const HEART = "M20 37L4 20 2 12l5-7 7-1 6 5 6-5 7 1 5 7-2 8Z"
const HALVES = ["M0 0H20V9l-3 5 5 5-4 5 3 4-1 12H0Z", "M40 0H20V9l-3 5 5 5-4 5 3 4-1 12H40Z"]

/** Whole and half hearts that crack when lost and knit back when healed. */
function HeartRow({
  label,
  value,
  max = 5,
  sound = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  /** Hearts left, in steps of one half. */
  value: number
  max?: number
  /** Play a sound when hearts are lost or restored. */
  sound?: boolean
}) {
  const id = React.useId()
  const hearts = React.useRef<(SVGSVGElement | null)[]>([])
  const previous = React.useRef(value)
  const amount = Math.min(Math.max(Math.round(value * 2) / 2, 0), max)

  React.useEffect(() => {
    const before = previous.current
    previous.current = value
    if (value === before) return
    const rising = value > before
    const [low, high] = rising ? [before, value] : [value, before]
    if (sound) playSfx(rising ? "heal" : "shatter", hearts.current[0], { auto: true })
    for (let i = Math.floor(low); i < Math.min(Math.ceil(high), max); i++) {
      const heart = hearts.current[i]
      playFx(rising ? "motes" : "crumble", heart, { color: "vermilion", amount: 0.5 })
      if (rising) pop(heart, 0.25)
      else shake(heart, 6)
    }
  }, [max, sound, value])

  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={amount}
      data-slot="fantasi-heart-row"
      className={cn("inline-flex flex-wrap gap-1.5", className)}
      {...props}
    >
      {Array.from({ length: max }, (_, i) => {
        const last = amount > 0 && amount <= 1 && i === 0
        return (
          <svg
            key={i}
            ref={(node) => {
              hearts.current[i] = node
            }}
            aria-hidden
            viewBox="0 1 40 38"
            className="size-10 overflow-visible"
          >
            <defs>
              {HALVES.map((d, half) => (
                <clipPath key={d} id={`${id}${i}h${half}`}><path d={d} /></clipPath>
              ))}
            </defs>
            <path d={HEART} fill="color-mix(in oklab, var(--ink) 45%, transparent)" stroke="color-mix(in oklab, var(--metal) 50%, var(--metal-ink))" strokeWidth="1.6" strokeLinejoin="round" />
            <g className="origin-center motion-reduce:animate-none!" style={last ? { animation: "fantasi-heartbeat 900ms infinite" } : undefined}>
              {HALVES.map((_, half) => (
                <g
                  key={half}
                  className="origin-center transition-[translate,rotate,opacity] duration-300 ease-out motion-reduce:transition-none"
                  style={amount >= i + (half + 1) / 2 ? undefined : { translate: `${half ? 7 : -7}px 9px`, rotate: `${half ? 24 : -24}deg`, opacity: 0 }}
                >
                  <g clipPath={`url(#${id}${i}h${half})`} className="drop-shadow-[0_0_4px_var(--vermilion)]">
                    <g transform="translate(2.8 2.6) scale(0.86)">
                      <path d={HEART} fill="var(--vermilion)" />
                      <path d="M20 9l6-5 7 1 5 7-2 8-16 17V18Z" fill="black" fillOpacity="0.2" />
                      <path d="M12 12l8 7 8-7-8-3Z" fill="white" fillOpacity="0.55" />
                      <path d="M2 12l5-7 7-1-2 8-8 8Z" fill="white" fillOpacity="0.38" />
                      <path d="M12 12L4 20l16 17V19Z" fill="white" fillOpacity="0.1" />
                    </g>
                  </g>
                </g>
              ))}
            </g>
          </svg>
        )
      })}
      <style href="fantasi-heart-row" precedence="default">
        {"@keyframes fantasi-heartbeat{0%,55%,100%{scale:1}20%,75%{scale:1.13}}"}
      </style>
    </div>
  )
}

export { HeartRow }
