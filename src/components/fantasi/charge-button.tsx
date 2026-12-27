import * as React from "react"

import { playFx, pop, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const tones = {
  lapis: "text-lapis-ink [--orb:var(--lapis)]",
  vermilion: "text-vermilion-ink [--orb:var(--vermilion)]",
  verdigris: "text-verdigris-ink [--orb:var(--verdigris)]",
  amethyst: "text-amethyst-ink [--orb:var(--amethyst)]",
}

/** Hold to gather power, let go to release it. onRelease gets 0 to 1. */
function ChargeButton({
  label,
  tone = "lapis",
  duration = 1600,
  onRelease,
  powerLabel = (percent: number) => `Released at ${percent}%`,
  disabled,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, "onClick"> & {
  label: React.ReactNode
  tone?: keyof typeof tones
  /** Milliseconds to reach full power. */
  duration?: number
  onRelease?: (power: number) => void
  powerLabel?: (percent: number) => string
}) {
  const orbId = React.useId()
  const orb = React.useRef<SVGSVGElement>(null)
  const frame = React.useRef(0)
  const since = React.useRef<number | null>(null)
  const [power, setPower] = React.useState(0)
  const [released, setReleased] = React.useState<number | null>(null)

  React.useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function begin(element: Element) {
    if (disabled || since.current !== null) return
    since.current = performance.now()
    let mark = 0
    playSfx("rune", element)
    const grow = () => {
      const next = Math.min((performance.now() - since.current!) / duration, 1)
      setPower(next)
      if (Math.floor(next * 4) > mark) {
        mark = Math.floor(next * 4)
        playSfx(mark === 4 ? "ready" : "tick", element)
        if (mark === 4) {
          playFx("ring", orb.current, { color: tone })
          pop(orb.current, 0.08)
        }
      }
      if (next < 1) frame.current = requestAnimationFrame(grow)
    }
    grow()
  }

  function end(fire: boolean) {
    if (since.current === null) return
    const reached = Math.min((performance.now() - since.current) / duration, 1)
    cancelAnimationFrame(frame.current)
    since.current = null
    setPower(0)
    if (!fire || reached < 0.08) {
      playSfx("extinguish", orb.current)
      return playFx("puff", orb.current, { amount: 0.5 })
    }
    playSfx(reached === 1 ? "thunder" : "cast", orb.current)
    playFx("burst", orb.current, { color: tone, amount: 0.3 + reached * 1.5 })
    if (reached > 0.7) shake(orb.current, 8 * reached)
    setReleased(Math.round(reached * 100))
    onRelease?.(reached)
  }

  return (
    <button
      type="button"
      data-slot="fantasi-charge-button"
      data-state={power > 0 ? "charging" : "idle"}
      disabled={disabled}
      onPointerDown={(event) => {
        if (event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        begin(event.currentTarget)
      }}
      onPointerUp={() => end(true)}
      onPointerCancel={() => end(false)}
      onBlur={() => end(false)}
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if (event.key === "Escape") return end(false)
        if (event.key !== " " && event.key !== "Enter") return
        event.preventDefault()
        if (!event.repeat) begin(event.currentTarget)
      }}
      onKeyUp={(event) => (event.key === " " || event.key === "Enter") && end(true)}
      className={cn(
        "group inline-flex cursor-pointer touch-none select-none flex-col items-center gap-3 rounded-3xl p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <span className={cn("relative grid size-40 place-items-center", tones[tone])}>
        <svg ref={orb} aria-hidden viewBox="0 0 160 160" className="absolute inset-0 size-full overflow-visible">
          <radialGradient id={orbId} cx="0.36" cy="0.28" r="0.85">
            <stop offset="0" stopColor="white" stopOpacity="0.95" />
            <stop offset="0.22" stopColor="color-mix(in oklab, var(--orb) 55%, white)" />
            <stop offset="0.7" stopColor="var(--orb)" />
            <stop offset="1" stopColor="color-mix(in oklab, var(--orb) 65%, black)" />
          </radialGradient>
          <circle cx="80" cy="80" r={34 + power * 24} fill="currentColor" className="blur-[14px]" fillOpacity={0.25 + power * 0.65} />
          <circle cx="80" cy="80" r="70" className="fill-none stroke-metal-ink/45" strokeWidth="1" />
          <circle cx="80" cy="80" r="62" className="fill-none stroke-metal-ink/40" strokeWidth="0.8" strokeDasharray="1 6" />
          <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" pathLength={1} strokeDasharray={`${power} 1`} transform="rotate(-90 80 80)" className={power === 0 ? "opacity-0" : undefined} />
          {/* Stars orbit in as the power grows */}
          <g style={{ transformOrigin: "80px 80px", transform: `rotate(${power * 300}deg)` }}>
            {[0, 90, 180, 270].map((turn) => (
              <path key={turn} d="M80 3c.9 5 2.2 6.2 7 7-4.8.8-6.1 2-7 7-.9-5-2.2-6.2-7-7 4.8-.8 6.1-2 7-7z" className={power >= (turn + 90) / 360 ? "fill-gold" : "fill-metal"} transform={`rotate(${turn} 80 80) translate(0 ${power * 14})`} />
            ))}
          </g>
          <g className="transition-transform duration-300 group-hover:scale-[1.04] motion-reduce:transition-none" style={{ transformOrigin: "80px 80px" }}>
            <circle cx="80" cy="80" r={36 + power * 9} fill={`url(#${orbId})`} stroke="#fff" strokeOpacity="0.6" strokeWidth="1" />
            <path d="M58 74a24 24 0 0 1 14-15" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Crescent holder */}
          <path d="M32 92c4 32 26 44 48 44s44-12 48-44c-8 20-24 32-48 32S40 112 32 92z" className="fill-metal stroke-metal-ink" strokeWidth="0.8" />
          <path d="M80 126l5 8-5 14-5-14z" className="fill-metal stroke-metal-ink" strokeWidth="0.8" />
        </svg>
        <span aria-hidden className="relative text-white [&_svg]:size-11">{children}</span>
      </span>
      <span className="text-lg font-semibold">{label}</span>
      <span role="status" className="sr-only">{released === null ? "" : powerLabel(released)}</span>
    </button>
  )
}

export { ChargeButton }
