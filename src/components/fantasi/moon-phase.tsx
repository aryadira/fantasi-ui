import * as React from "react"

import { playFx, prefersReducedMotion } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const R = 60
const defaultNames = ["New moon", "Waxing crescent", "First quarter", "Waxing gibbous", "Full moon", "Waning gibbous", "Last quarter", "Waning crescent"]

/** Glides to the next value instead of jumping. */
function useGlide(target: number, duration = 800) {
  const [shown, setShown] = React.useState(target)
  const at = React.useRef(target)

  React.useEffect(() => {
    const from = at.current
    if (from === target) return
    const ms = prefersReducedMotion() ? 0 : duration
    const begin = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const time = ms ? Math.min(Math.max(now - begin, 0) / ms, 1) : 1
      at.current = from + (target - from) * (1 - (1 - time) ** 3)
      setShown(at.current)
      if (time < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  return shown
}

/** Progress told by the moon, from dark to full, or through a whole cycle. */
function MoonPhase({
  label,
  value,
  max = 100,
  cycle = false,
  names = defaultNames,
  showName = true,
  sound = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  value: number
  max?: number
  /** Go on past the full moon and back to dark. Otherwise `max` is the full moon. */
  cycle?: boolean
  /** Eight phase names, starting at the new moon. */
  names?: string[]
  showName?: boolean
  sound?: boolean
}) {
  const id = React.useId()
  const moon = React.useRef<SVGGElement>(null)
  const amount = Math.min(Math.max(value, 0), max)
  const target = (amount / max) * (cycle ? 1 : 0.5)
  const phase = useGlide(target)
  const waning = phase > 0.5
  const side = Math.cos(phase * Math.PI * 2)
  const light = (1 - side) / 2
  // Only the exact quarters get their own name; everything between is a crescent or gibbous.
  const step = target * 4
  const near = Math.round(step)
  const name = names[Math.abs(step - near) < 0.13 ? (near * 2) % 8 : Math.floor(step) * 2 + 1]
  const full = Math.abs(target - 0.5) < 0.001
  const wasFull = React.useRef(full)

  React.useEffect(() => {
    if (full && !wasFull.current) {
      if (sound) playSfx("chime", moon.current, { auto: true })
      playFx("ring", moon.current, { color: "gold" })
      playFx("motes", moon.current, { color: "gold" })
    }
    wasFull.current = full
  }, [full, sound])

  const orbit = (part: number) => {
    const angle = part * Math.PI * 2 - Math.PI / 2
    return `translate(${Math.cos(angle) * 80} ${Math.sin(angle) * 80})`
  }

  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={amount}
      aria-valuetext={name}
      data-slot="fantasi-moon-phase"
      className={cn("inline-block w-44 max-w-full text-center", className)}
      {...props}
    >
      <svg aria-hidden viewBox="-92 -92 184 184" className="block h-auto w-full overflow-visible">
        <defs>
          <radialGradient id={`${id}l`} cx="0.6" cy="0.35" r="0.8">
            <stop offset="0" stopColor="color-mix(in oklab, var(--vellum) 45%, white)" />
            <stop offset="0.6" stopColor="var(--vellum)" />
            <stop offset="1" stopColor="color-mix(in oklab, var(--vellum) 60%, var(--lapis))" />
          </radialGradient>
          <radialGradient id={`${id}h`}>
            <stop offset="0.6" stopColor="var(--realm-glow)" stopOpacity="0.6" />
            <stop offset="1" stopColor="var(--realm-glow)" stopOpacity="0" />
          </radialGradient>
          <mask id={`${id}m`}>
            <path
              d={`M0 ${-R}A${R} ${R} 0 0 1 0 ${R}A${Math.max(Math.abs(side) * R, 0.01)} ${R} 0 0 ${side > 0 ? 0 : 1} 0 ${-R}Z`}
              fill="white" className="blur-[1.5px]" transform={waning ? "scale(-1 1)" : undefined}
            />
          </mask>
        </defs>
        <circle r="92" fill={`url(#${id}h)`} opacity={light} />
        <circle r="80" fill="none" stroke="var(--metal)" strokeWidth="1" strokeOpacity="0.6" />
        {Array.from({ length: cycle ? 8 : 5 }, (_, i) => (
          <circle key={i} r="2" fill="var(--metal)" transform={orbit(i / 8)} />
        ))}
        <path d="M0-9C.9-2.6 2.6-.9 9 0 2.6.9.9 2.6 0 9-.9 2.6-2.6.9-9 0-2.6-.9-.9-2.6 0-9Z" fill="var(--gold)" stroke="var(--ink)" strokeWidth="0.6" transform={orbit(phase)} />
        <g ref={moon}>
          <circle r={R} fill="color-mix(in oklab, var(--ink) 80%, black)" stroke="var(--metal)" strokeWidth="1" />
          <g fill="white" fillOpacity="0.05">
            <circle cx="-20" cy="-18" r="16" /><circle cx="18" cy="14" r="22" /><circle cx="-16" cy="28" r="10" />
          </g>
          <g mask={`url(#${id}m)`}>
            <circle r={R} fill={`url(#${id}l)`} />
            <g fill="var(--lapis)" fillOpacity="0.2">
              <path d="M-34-26c4-14 22-20 32-12s6 22-6 26-30 0-26-14Z" />
              <path d="M2 0c10-10 32-8 38 6s-4 32-20 32S-8 10 2 0Z" />
              <circle cx="-22" cy="28" r="10" /><circle cx="28" cy="-28" r="7" /><circle cx="-42" cy="8" r="5" /><circle cx="6" cy="-46" r="4" />
            </g>
            <g fill="white" fillOpacity="0.4">
              <circle cx="-20" cy="30" r="7" /><circle cx="29" cy="-27" r="4.5" /><circle cx="22" cy="18" r="6" />
            </g>
          </g>
        </g>
      </svg>
      {showName ? <span className="mt-1 block font-display text-xl font-semibold leading-tight">{name}</span> : null}
    </div>
  )
}

export { MoonPhase }
