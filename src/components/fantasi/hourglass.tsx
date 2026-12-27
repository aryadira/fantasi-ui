import * as React from "react"

import { playFx, prefersReducedMotion } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const UPPER = "M52 80C51 64 30 58 30 24h50c0 34-21 40-22 56Z"
const LOWER = "M52 80c-1 16-22 22-22 56h50c0-34-21-40-22-56Z"
const STAR = "M0-10C1-3 3-1 10 0 3 1 1 3 0 10-1 3-3 1-10 0-3-1-1-3 0-10Z"

/** A countdown you can turn over to start again. */
function Hourglass({
  label = "Time left",
  turnLabel = "Turn the hourglass",
  duration = 30000,
  running = true,
  onDone,
  onTurn,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label?: string
  turnLabel?: string
  /** Milliseconds until the sand runs out. */
  duration?: number
  /** Set to false to pause the sand. */
  running?: boolean
  onDone?: () => void
  onTurn?: () => void
}) {
  const id = React.useId()
  const [elapsed, setElapsed] = React.useState(0)
  const [turning, setTurning] = React.useState(false)
  const drawing = React.useRef<SVGSVGElement>(null)
  const done = React.useRef(onDone)
  React.useEffect(() => {
    done.current = onDone
  })

  const spent = Math.min(elapsed / duration, 1)
  const flowing = running && !turning && spent < 1

  React.useEffect(() => {
    if (!flowing) return
    let last = performance.now()
    const interval = window.setInterval(() => {
      const now = performance.now()
      const step = now - last
      last = now
      setElapsed((before) => Math.min(before + step, duration))
    }, 100)
    return () => window.clearInterval(interval)
  }, [duration, flowing])

  const finished = elapsed >= duration
  React.useEffect(() => {
    if (!finished) return
    playSfx("chime", drawing.current, { auto: true })
    playFx("ring", drawing.current)
    done.current?.()
  }, [finished])

  function turn() {
    if (turning) return
    playSfx("whoosh", drawing.current)
    // Whatever has fallen is on top again after the turn.
    const next = duration - Math.min(elapsed, duration)
    const settle = () => {
      setElapsed(next)
      setTurning(false)
      onTurn?.()
    }
    if (prefersReducedMotion() || !drawing.current) return settle()
    setTurning(true)
    drawing.current
      .animate([{ rotate: "0deg" }, { rotate: "188deg", offset: 0.8 }, { rotate: "180deg" }], { duration: 650, easing: "cubic-bezier(.5,0,.3,1)" })
      .finished.then(settle, settle)
  }

  const seconds = Math.ceil((duration - Math.min(elapsed, duration)) / 1000)
  const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
  const sand = { transition: turning ? "none" : "transform 120ms linear" }

  return (
    <div data-slot="fantasi-hourglass" className={cn("inline-flex w-28 flex-col items-center gap-3", className)} {...props}>
      <button
        type="button"
        aria-label={turnLabel}
        onClick={turn}
        className="w-full cursor-pointer rounded-xl outline-none transition-[scale] duration-200 hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
      >
        <svg ref={drawing} aria-hidden viewBox="0 0 110 160" className="block h-auto w-full overflow-visible">
          <defs>
            <linearGradient id={`${id}m`}>
              <stop offset="0" stopColor="color-mix(in oklab, var(--metal) 75%, black)" />
              <stop offset="0.35" stopColor="color-mix(in oklab, var(--metal) 35%, white)" />
              <stop offset="1" stopColor="color-mix(in oklab, var(--metal) 70%, black)" />
            </linearGradient>
            <linearGradient id={`${id}s`}>
              <stop offset="0" stopColor="color-mix(in oklab, var(--gold) 55%, white)" />
              <stop offset="1" stopColor="color-mix(in oklab, var(--gold) 80%, black)" />
            </linearGradient>
            <clipPath id={`${id}t`}><path d={UPPER} /></clipPath>
            <clipPath id={`${id}b`}><path d={LOWER} /></clipPath>
          </defs>
          <ellipse cx="55" cy="112" rx="34" ry="30" fill="var(--gold)" className="animate-fantasi-glow blur-lg motion-reduce:animate-none" style={{ fillOpacity: spent * 0.35 }} />
          <path d={UPPER + LOWER} fill="color-mix(in oklab, var(--foreground) 14%, transparent)" />
          <g clipPath={`url(#${id}t)`}>
            <path d="M20 0q35 9 70 0v80H20Z" fill={`url(#${id}s)`} style={{ ...sand, transform: `translateY(${30 + spent ** 1.5 * 50}px)` }} />
          </g>
          <g clipPath={`url(#${id}b)`}>
            <path d="M12 26C34 22 44 4 55 0c11 4 21 22 43 26v60H12Z" fill={`url(#${id}s)`} style={{ ...sand, transform: `translateY(${136 - spent ** 0.7 * 44}px)` }} />
            {flowing ? (
              <path d="M55 78v58" stroke="var(--gold)" strokeWidth="2" strokeDasharray="5 1.5" className="[animation:fantasi-sand_260ms_linear_infinite] motion-reduce:animate-none" />
            ) : null}
          </g>
          <path d="M30 24c0 34 21 40 22 56-1 16-22 22-22 56M80 24c0 34-21 40-22 56 1 16 22 22 22 56" fill="none" stroke="var(--foreground)" strokeOpacity="0.75" strokeWidth="1.5" />
          <path d="M36 33c1 15 6 22 11 29M36 128c1-13 5-20 10-26" fill="none" stroke="white" strokeOpacity="0.85" strokeWidth="2.5" strokeLinecap="round" />
          <g fill={`url(#${id}m)`} stroke="color-mix(in oklab, var(--metal) 45%, black)" strokeWidth="0.8" strokeLinejoin="round">
            {/* Slim columns that curve in with the glass */}
            {["", "translate(110) scale(-1 1)"].map((transform) => (
              <path key={transform} transform={transform || undefined} d="M13 20h5c-2 22 9 42 9 60s-11 38-9 60h-5c-3-24 8-42 8-60S10 44 13 20Z" />
            ))}
            {["", "translate(0 160) scale(1 -1)"].map((transform) => (
              <g key={transform} transform={transform || undefined}>
                <path d="M8 14h94l-6 9H14ZM20 14C32 8 44 8 55 2c11 6 23 6 35 12Z" />
                <path d={STAR} transform="translate(55 13) scale(0.9)" fill="var(--vellum)" />
              </g>
            ))}
            <path d="M46 76h18v8H46Z" />
          </g>
        </svg>
      </button>
      <span role="timer" aria-label={label} className="font-display text-2xl font-semibold leading-none tabular-nums">
        {clock}
      </span>
      <style href="fantasi-hourglass" precedence="default">
        {"@keyframes fantasi-sand{to{stroke-dashoffset:-6.5}}"}
      </style>
    </div>
  )
}

export { Hourglass }
