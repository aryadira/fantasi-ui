import * as React from "react"

import { playFx } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

/** Wax that shrinks as a value drops, or by itself when given a duration. */
function Candle({
  label,
  value: valueProp,
  max = 100,
  duration,
  onBurnOut,
  sound = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  /** Wax left. Leave it out and set `duration` to let the candle burn by itself. */
  value?: number
  max?: number
  /** Milliseconds for a full candle to burn down. */
  duration?: number
  onBurnOut?: () => void
  sound?: boolean
}) {
  const id = React.useId()
  const [burned, setBurned] = React.useState(0)
  const flame = React.useRef<SVGGElement>(null)
  const value = valueProp ?? max * (1 - burned)
  const amount = Math.min(Math.max(value, 0), max)
  const ratio = max > 0 ? amount / max : 0
  const lit = ratio > 0
  const wasLit = React.useRef(lit)
  const burnOut = React.useRef(onBurnOut)
  React.useEffect(() => {
    burnOut.current = onBurnOut
  })

  React.useEffect(() => {
    if (valueProp !== undefined || !duration) return
    const begin = performance.now()
    const interval = window.setInterval(() => {
      const part = Math.min((performance.now() - begin) / duration, 1)
      setBurned(part)
      if (part === 1) window.clearInterval(interval)
    }, 200)
    return () => window.clearInterval(interval)
  }, [duration, valueProp])

  React.useEffect(() => {
    if (wasLit.current !== lit) {
      if (sound) playSfx(lit ? "ignite" : "extinguish", flame.current, { auto: true })
      playFx(lit ? "sparks" : "puff", flame.current, { amount: 0.8, color: lit ? "gold" : undefined })
      if (!lit) burnOut.current?.()
    }
    wasLit.current = lit
  }, [lit, sound])

  const top = 146 - ratio * 98
  const move = "transition-transform duration-500 ease-out motion-reduce:transition-none"

  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.round(amount)}
      data-slot="fantasy-candle"
      data-state={lit ? "lit" : "out"}
      className={cn("inline-block w-24", className)}
      {...props}
    >
      <svg aria-hidden viewBox="0 0 120 200" className="block h-auto w-full overflow-visible">
        <defs>
          <linearGradient id={`${id}w`}>
            <stop offset="0" stopColor="color-mix(in oklab, var(--vellum) 88%, var(--wood))" />
            <stop offset="0.3" stopColor="color-mix(in oklab, var(--vellum) 50%, white)" />
            <stop offset="1" stopColor="color-mix(in oklab, var(--vellum) 72%, var(--wood))" />
          </linearGradient>
          <linearGradient id={`${id}m`}>
            <stop offset="0" stopColor="color-mix(in oklab, var(--metal) 80%, black)" />
            <stop offset="0.35" stopColor="color-mix(in oklab, var(--metal) 35%, white)" />
            <stop offset="1" stopColor="color-mix(in oklab, var(--metal) 65%, black)" />
          </linearGradient>
          <radialGradient id={`${id}h`}>
            <stop offset="0" stopColor="var(--gold)" stopOpacity="0.7" />
            <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
          </radialGradient>
          <clipPath id={`${id}c`}><path d="M-20-60H140V150H-20Z" /></clipPath>
        </defs>
        <g clipPath={`url(#${id}c)`}>
          <g className={move} style={{ transform: `translateY(${top}px)` }}>
            <circle cx="60" cy="-18" r="52" fill={`url(#${id}h)`} className={cn("animate-fantasy-glow motion-reduce:animate-none", !lit && "hidden")} />
            <path d="M45 3c2-4 28-4 30 0v160H45Z" fill={`url(#${id}w)`} />
            <path d="M45 3c-2 5-2 13 0 18 2 4 4 2 4-2 0-6 1-8 3-8 4 0 3 6 3 16 1 6 5 6 6 0 0-8 0-16 3-16 3 0 3 4 3 9s5 5 5 0c0-4 0-8 3-9 3-2 3-6 2-8-3-6-30-6-32 0Z" fill="color-mix(in oklab, var(--vellum) 45%, white)" stroke="color-mix(in oklab, var(--wood) 30%, transparent)" strokeWidth="0.8" />
            <path d="M60 4c-1-5 2-6 0-11" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
            <g ref={flame}>
              <circle cx="60" cy="-14" r="5" fill="transparent" />
              <g className={cn("origin-[60px_-4px] transition-[scale,opacity] duration-300 motion-reduce:transition-none", !lit && "scale-0 opacity-0")}>
                <g className="origin-[60px_-4px] animate-fantasy-flame motion-reduce:animate-none">
                  <path d="M60-46c2 15 10 22 10 33 0 7-4 11-10 11s-10-4-10-11c0-11 8-18 10-33Z" fill="var(--gold)" />
                  <path d="M60-32c1 9 6 14 6 20 0 5-2 8-6 8s-6-3-6-8c0-6 5-11 6-20Z" fill="color-mix(in oklab, var(--gold) 25%, white)" />
                  <path d="M54-7c3 3 9 3 12 0-1 3-3 5-6 5s-5-2-6-5Z" fill="var(--lapis)" fillOpacity="0.6" />
                </g>
              </g>
            </g>
          </g>
        </g>
        <path
          d="M40 151c2-6 8-5 11-7 5-3 13-3 18 0 3 2 9 1 11 7Z" fill={`url(#${id}w)`}
          className="origin-[60px_151px] transition-transform duration-500 motion-reduce:transition-none"
          style={{ transform: `scaleX(${1 + (1 - ratio) * 0.45})` }}
        />
        <g fill={`url(#${id}m)`} stroke="color-mix(in oklab, var(--metal) 45%, black)" strokeWidth="0.8" strokeLinejoin="round">
          <path d="M20 149h80c-4 9-16 13-32 14h-16c-16-1-28-5-32-14Z" />
          <path d="M56 163h8c-1 8 4 9 4 13s-3 4-3 8h-10c0-4-3-4-3-8s5-5 4-13Z" />
          <path d="M36 194c6-7 14-8 19-10h10c5 2 13 3 19 10Z" />
        </g>
        <path d="M60 167c.8 5 2 6.5 6 7-4 .5-5.2 2-6 7-.8-5-2-6.5-6-7 4-.5 5.2-2 6-7Z" fill="white" fillOpacity="0.85" />
      </svg>
    </div>
  )
}

export { Candle }
