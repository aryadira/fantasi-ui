import * as React from "react"

import { prefersReducedMotion } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"
import { Glyph, type GlyphName } from "@/components/fantasi/glyph"

type CompassMarker = {
  id: string
  /** Degrees clockwise from north. */
  bearing: number
  label: string
  glyph: GlyphName
  tone?: "vermilion" | "verdigris" | "lapis" | "amethyst" | "gold"
}

const wrap = (degrees: number) => ((degrees % 360) + 360) % 360
/** Shortest way around, from −180 to 180. */
const turn = (from: number, to: number) => wrap(to - from + 180) - 180

function useHeading(target: number, live: boolean) {
  const [shown, setShown] = React.useState(target)
  const at = React.useRef(target)

  React.useEffect(() => {
    const from = at.current
    const by = turn(from, target)
    if (by === 0) return
    const ms = live || prefersReducedMotion() ? 0 : 350
    const begin = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const time = ms ? Math.min(Math.max(now - begin, 0) / ms, 1) : 1
      at.current = from + by * (1 - (1 - time) ** 3)
      setShown(at.current)
      if (time < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [target, live])

  return shown
}

/** A slim horizon that turns with you, with places of interest hanging from it. */
function CompassBar({
  label = "Heading",
  heading,
  onHeadingChange,
  markers = [],
  directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"],
  range = 130,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label?: string
  /** Degrees clockwise from north. */
  heading: number
  /** Lets people turn the compass by dragging or with the arrow keys. */
  onHeadingChange?: (heading: number) => void
  markers?: CompassMarker[]
  /** Eight names, clockwise from north. */
  directions?: string[]
  /** How many degrees fit across the bar. */
  range?: number
}) {
  const [dragging, setDragging] = React.useState(false)
  const grip = React.useRef({ x: 0, heading: 0, tick: 0 })
  const shown = useHeading(heading, dragging)
  const now = Math.round(wrap(heading)) % 360
  const text = `${directions[Math.round(now / 45) % 8]}, ${now}°`

  // Every point sits on a shallow bow, higher in the middle.
  const place = (bearing: number) => {
    const part = turn(shown, bearing) / range
    return { part, style: { left: `${50 + part * 100}%`, translate: `-50% ${part * part * 44}px`, opacity: Math.min(1, Math.max(0, (0.5 - Math.abs(part)) * 6)) } }
  }

  function set(next: number, element: Element) {
    const tick = Math.round(next / 15)
    if (tick !== grip.current.tick) playSfx("tick", element)
    grip.current.tick = tick
    onHeadingChange?.(wrap(next))
  }

  const slider: React.ComponentProps<"div"> = onHeadingChange
    ? {
        role: "slider",
        tabIndex: 0,
        "aria-valuemin": 0,
        "aria-valuemax": 359,
        "aria-valuenow": now,
        "aria-valuetext": text,
        onKeyDown: (event) => {
          const step = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5, PageUp: 45, PageDown: -45 }[event.key]
          if (step === undefined && event.key !== "Home") return
          event.preventDefault()
          set(step === undefined ? 0 : now + step, event.currentTarget)
        },
        onPointerDown: (event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          grip.current = { x: event.clientX, heading, tick: Math.round(heading / 15) }
          setDragging(true)
        },
        onPointerMove: (event) => {
          if (!dragging) return
          const width = event.currentTarget.clientWidth
          set(grip.current.heading - ((event.clientX - grip.current.x) / width) * range, event.currentTarget)
        },
        onPointerUp: () => setDragging(false),
        onPointerCancel: () => setDragging(false),
      }
    : { role: "img" }

  return (
    <div data-slot="fantasi-compass-bar" className={cn("w-full max-w-xl", className)} {...props}>
      <div
        aria-label={onHeadingChange ? label : `${label}: ${text}`}
        className={cn("relative h-24 touch-pan-y select-none overflow-hidden rounded-2xl text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring", onHeadingChange && (dragging ? "cursor-grabbing" : "cursor-grab"))}
        {...slider}
      >
        <svg aria-hidden viewBox="0 0 400 96" preserveAspectRatio="none" className="absolute inset-0 size-full [mask-image:linear-gradient(90deg,transparent,black_22%,black_78%,transparent)]">
          <path d="M0 23Q200 1 400 23V57Q200 35 0 57Z" fill="var(--card)" />
          <path d="M0 23Q200 1 400 23M0 57Q200 35 400 57" fill="none" stroke="color-mix(in oklab, var(--metal) 50%, var(--metal-ink))" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <div aria-hidden>
          {Array.from({ length: 24 }, (_, i) => {
            const { part, style } = place(i * 15)
            if (Math.abs(part) > 0.5) return null
            const direction = i % 3 === 0 ? directions[i / 3] : null
            return (
              <span key={i} className="absolute top-[13px] grid h-[31px] place-items-center" style={style}>
                {direction ? (
                  <span className={cn("font-display font-bold leading-none", i % 6 === 0 ? "text-2xl" : "text-sm text-muted-foreground", i === 0 && "text-vermilion-ink")}>{direction}</span>
                ) : (
                  <span className="h-2.5 w-[1.5px] rounded-full bg-metal-ink" />
                )}
              </span>
            )
          })}
          {markers.map(({ id, bearing, glyph, label: name, tone = "lapis" }) => {
            const { part, style } = place(bearing)
            if (Math.abs(part) > 0.5) return null
            const ahead = Math.abs(part * range) < 8
            return (
              <span key={id} className="absolute top-[46px] grid justify-items-center" style={style}>
                <span className={cn("grid size-6.5 place-items-center rounded-full border border-metal text-white shadow transition-[scale] duration-200 motion-reduce:transition-none", ahead && "scale-115")} style={{ background: `var(--${tone})` }}>
                  <Glyph name={glyph} className={cn("size-4", tone === "gold" && "text-ink")} />
                </span>
                {ahead ? <span className="absolute top-7.5 whitespace-nowrap text-sm font-semibold leading-none [text-shadow:0_0_6px_var(--background)]">{name}</span> : null}
              </span>
            )
          })}
          <span className="absolute left-1/2 top-0 -translate-x-1/2">
            <svg viewBox="0 0 20 20" className="size-5"><path d="M10 0c1.2 6 3 8 10 9-6 1-8 3-10 11C8 12 6 10 0 9 7 8 8.8 6 10 0Z" fill="var(--gold)" stroke="var(--ink)" strokeWidth="0.8" /></svg>
          </span>
        </div>
      </div>
      {markers.length ? (
        <ul className="sr-only">
          {markers.map(({ id, label: name, bearing }) => (
            <li key={id}>{`${name}: ${directions[Math.round(wrap(bearing) / 45) % 8]}, ${Math.round(wrap(bearing))}°`}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export { CompassBar, type CompassMarker }
