import * as React from "react"

import { playFx } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

type MapBlip = {
  id: string
  /** Offset from the hero, from -1 to 1. North is negative y. */
  x: number
  y: number
  tone?: "vermilion" | "verdigris" | "lapis" | "gold" | "amethyst"
  label?: string
}

const STAR = "M0-10C1-3.200 3.200-1 10 0 3.200 1 1 3.200 0 10-1 3.200-3.200 1-10 0-3.200-1-1-3.200 0-10Z"

/** A round map that turns with the hero. Click it to ping a spot. */
function MiniMap({
  label,
  heading = 0,
  blips = [],
  north = "N",
  onPing,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  /** Direction the hero faces, in degrees clockwise from north. */
  heading?: number
  blips?: MapBlip[]
  /** Letter on the north marker. */
  north?: string
  /** Receives the pinged spot in the same units as a blip. */
  onPing?: (spot: { x: number; y: number }) => void
  /** SVG terrain drawn on a -100 to 100 grid. */
  children?: React.ReactNode
}) {
  const shade = React.useId()
  const [ping, setPing] = React.useState<{ x: number; y: number; key: number } | null>(null)

  function send(event: React.MouseEvent<HTMLButtonElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    // Keyboard clicks have no position, so they ping the hero.
    const sx = event.detail ? ((event.clientX - box.left) / box.width) * 2 - 1 : 0
    const sy = event.detail ? ((event.clientY - box.top) / box.height) * 2 - 1 : 0
    const turn = (heading * Math.PI) / 180
    const spot = { x: sx * Math.cos(turn) - sy * Math.sin(turn), y: sx * Math.sin(turn) + sy * Math.cos(turn) }
    playSfx("chime", event.currentTarget)
    playFx("ring", event.currentTarget, {
      color: "gold",
      at: event.detail ? { x: event.clientX, y: event.clientY } : undefined,
    })
    setPing({ ...spot, key: Date.now() })
    onPing?.(spot)
  }

  const named = blips.filter((blip) => blip.label)

  return (
    <div data-slot="fantasi-mini-map" className={cn("relative size-48", className)} {...props}>
      <button
        type="button"
        aria-label={label}
        onClick={send}
        className="absolute inset-[4%] cursor-crosshair overflow-hidden rounded-full shadow-[0_8px_22px_rgb(0_0_0/0.35)] outline-none focus-visible:ring-4 focus-visible:ring-ring"
      >
        <svg aria-hidden viewBox="-100 -100 200 200" className="size-full">
          <radialGradient id={shade}>
            <stop offset="0.6" stopOpacity="0" />
            <stop offset="1" stopOpacity="0.42" />
          </radialGradient>
          <g className="transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `rotate(${-heading}deg)` }}>
            <rect x="-150" y="-150" width="300" height="300" fill="color-mix(in oklab, var(--verdigris) 42%, var(--vellum))" />
            {children ?? (
              <g strokeLinecap="round" strokeLinejoin="round">
                <path d="M-150 20c40-10 60 20 110 14s60 40 110 30 60 10 90 4v90h-310Z" fill="color-mix(in oklab, var(--verdigris) 62%, var(--vellum))" />
                <path d="M-150-40c40-20 70 10 100-10s30-60 70-80 90 0 130-20v-20h-300Z" fill="color-mix(in oklab, var(--lapis) 62%, var(--vellum))" stroke="#fff" strokeOpacity="0.6" strokeWidth="3" />
                <path d="M-120 90C-60 60-40 20 0 0s60 10 130 70" fill="none" stroke="var(--vellum)" strokeWidth="6" />
                <g fill="var(--verdigris)" fillOpacity="0.8">
                  {[[-70, 22], [-55, 36], [-82, 42], [58, -20], [72, -6], [46, 78], [62, 88], [-12, 82]].map(([x, y]) => (
                    <circle key={`${x},${y}`} cx={x} cy={y} r="8" />
                  ))}
                </g>
                <path d="M18-52h26v16H18z" fill="var(--vellum)" />
                <path d="M13-51l18-13 18 13Z" fill="var(--vermilion)" />
              </g>
            )}
            {blips.map(({ id, x, y, tone = "vermilion" }) => (
              <g key={id} transform={`translate(${x * 100} ${y * 100}) rotate(${heading})`}>
                <circle r="13" fill={`var(--${tone})`} fillOpacity="0.5" className="animate-fantasi-glow motion-reduce:animate-none" />
                <path d={STAR} fill={`var(--${tone})`} stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
              </g>
            ))}
            {ping ? (
              <g key={ping.key} transform={`translate(${ping.x * 100} ${ping.y * 100}) rotate(${heading})`}>
                <path d="M0 0L-8-12a10 10 0 1 1 16 0Z" fill="var(--gold)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
                <circle cy="-18" r="3.5" fill="var(--ink)" />
              </g>
            ) : null}
          </g>
          <path d="M0 0L-42-90A100 100 0 0 1 42-90Z" fill="#fff" fillOpacity="0.28" />
          <circle r="100" fill={`url(#${shade})`} />
          <path d="M0-14L10 10 0 5-10 10Z" fill="var(--gold)" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </button>
      <svg aria-hidden viewBox="-100 -100 200 200" className="pointer-events-none absolute inset-0 size-full overflow-visible">
        <circle r="93" fill="none" stroke="var(--metal)" strokeWidth="2.4" />
        <circle r="98" fill="none" stroke="var(--metal)" strokeWidth="0.8" strokeOpacity="0.7" />
        <g className="transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `rotate(${-heading}deg)` }}>
          {[90, 180, 270].map((angle) => (
            <path key={angle} d="M0-101l4 7-4 7-4-7Z" transform={`rotate(${angle})`} fill="var(--metal)" stroke="var(--ink)" strokeWidth="0.8" />
          ))}
          <g transform="translate(0 -95)">
            <circle r="11" fill="var(--button)" stroke="var(--metal)" strokeWidth="1.5" />
            <text y="4.8" textAnchor="middle" fill="var(--button-ink)" className="font-display text-[14px] font-bold" transform={`rotate(${heading})`}>
              {north}
            </text>
          </g>
        </g>
      </svg>
      {named.length ? <span className="sr-only">{named.map((blip) => blip.label).join(", ")}</span> : null}
    </div>
  )
}

export { MiniMap, type MapBlip }
