import * as React from "react"

import { playFx, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const tones = { health: "vermilion", mana: "lapis", stamina: "verdigris", arcane: "amethyst", gold: "gold" }
const STAR = "M0-10C1-3 3-1 10 0 3 1 1 3 0 10-1 3-3 1-10 0-3-1-1-3 0-10Z"

/** A globe of liquid held between two slender wings. */
function LifeOrb({
  label,
  value,
  max = 100,
  tone = "health",
  sound = false,
  showValue = true,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  value: number
  max?: number
  tone?: keyof typeof tones
  /** Play a sound when the level changes. */
  sound?: boolean
  showValue?: boolean
}) {
  const id = React.useId()
  const orb = React.useRef<SVGSVGElement>(null)
  const previous = React.useRef(value)
  const amount = Math.min(Math.max(value, 0), max)
  const ratio = max > 0 ? amount / max : 0
  const pigment = `var(--${tones[tone]})`
  const surface = ratio === 0 ? 160 : 152 - ratio * 124
  const low = ratio > 0 && ratio <= 0.25

  React.useEffect(() => {
    if (value !== previous.current) {
      const rising = value > previous.current
      if (sound) playSfx(rising ? "heal" : "hit", orb.current, { auto: true })
      playFx(rising ? "motes" : "sparks", orb.current, { color: tones[tone] })
      if (!rising) shake(orb.current, 6)
    }
    previous.current = value
  }, [sound, tone, value])

  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={amount}
      data-slot="fantasy-life-orb"
      className={cn("inline-block w-48 max-w-full", className)}
      {...props}
    >
      <svg ref={orb} aria-hidden viewBox="0 0 200 190" className="block h-auto w-full overflow-visible">
        <defs>
          <linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="color-mix(in oklab, var(--metal) 40%, white)" />
            <stop offset="0.5" stopColor="var(--metal)" />
            <stop offset="1" stopColor="color-mix(in oklab, var(--metal) 65%, black)" />
          </linearGradient>
          <radialGradient id={`${id}g`} cx="0.36" cy="0.24" r="0.85">
            <stop offset="0" stopColor="white" stopOpacity="0.5" />
            <stop offset="0.32" stopColor="white" stopOpacity="0.04" />
            <stop offset="0.7" stopColor="black" stopOpacity="0.04" />
            <stop offset="1" stopColor="black" stopOpacity="0.5" />
          </radialGradient>
          <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={`color-mix(in oklab, ${pigment} 55%, white)`} />
            <stop offset="0.3" stopColor={pigment} />
            <stop offset="1" stopColor={`color-mix(in oklab, ${pigment} 55%, black)`} />
          </linearGradient>
          <clipPath id={`${id}c`}><circle cx="100" cy="90" r="64" /></clipPath>
        </defs>

        <circle
          cx="100" cy="90" r="74" fill={pigment}
          className="animate-fantasy-glow blur-xl motion-reduce:animate-none"
          style={{ fillOpacity: 0.1 + ratio * 0.35, animationDuration: low ? "500ms" : undefined }}
        />
        <circle cx="100" cy="90" r="64" fill="color-mix(in oklab, var(--ink) 75%, black)" />
        <g clipPath={`url(#${id}c)`}>
          <g
            className="transition-transform duration-700 ease-out motion-reduce:transition-none"
            style={{ transform: `translateY(${surface}px)` }}
          >
            <path d="M0-1q15-9 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0V170H0Z" fill={pigment} className="animate-fantasy-wave opacity-45 [animation-direction:reverse] motion-reduce:animate-none" />
            <path d="M0 0q15-6 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0V170H0Z" fill={`url(#${id}l)`} className="animate-fantasy-wave motion-reduce:animate-none" />
          </g>
          {ratio > 0.15 ? (
            <g fill="white" fillOpacity="0.7" className="motion-reduce:hidden">
              {[[72, 146, 0.35, 0], [98, 150, 0.55, 700], [120, 142, 0.3, 1500], [86, 138, 0.25, 2100], [132, 128, 0.4, 1100]].map(([x, y, scale, delay]) => (
                <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
                  <path d={STAR} className="animate-fantasy-bubble opacity-0" style={{ animationDelay: `${delay}ms` }} />
                </g>
              ))}
            </g>
          ) : null}
        </g>
        <circle cx="100" cy="90" r="64" fill={`url(#${id}g)`} />
        <path d="M52 78c3-19 14-31 31-37-11 10-18 20-22 35-2 6-10 8-9 2Z" fill="white" fillOpacity="0.7" />

        <g fill="none" stroke={`url(#${id}m)`}>
          <circle cx="100" cy="90" r="66" strokeWidth="3" />
          <circle cx="100" cy="90" r="74" strokeWidth="1" strokeOpacity="0.7" strokeDasharray="1 5" strokeLinecap="round" />
        </g>
        <g fill={`url(#${id}m)`} stroke="color-mix(in oklab, var(--metal) 45%, black)" strokeWidth="1" strokeLinejoin="round">
          {["", "translate(200) scale(-1 1)"].map((transform) => (
            <g key={transform} transform={transform || undefined}>
              <path d="M97 174C52 172 18 140 16 92c0-22 7-40 18-52-5 16-8 32-7 50 3 38 32 64 70 72Z" />
              <path d="M22 116C8 104 4 88 8 70c3 14 8 24 18 32ZM34 138C20 130 12 120 10 106c7 10 15 16 26 20ZM54 156c-14-3-24-10-30-22 10 7 20 11 32 12Z" />
            </g>
          ))}
          <path d={STAR} transform="translate(100 14) scale(1.5)" />
          <path d="M100 152l12 15-12 17-12-17Z" />
          <path d="M100 157l8 10-8 11-8-11Z" fill={pigment} />
        </g>
        <path d="M100 157l8 10h-16Z" fill="white" fillOpacity="0.45" />
        {showValue ? (
          <text
            x="100" y="101" textAnchor="middle" fill="white" stroke="rgb(0 0 0 / 0.55)" strokeWidth="4" strokeLinejoin="round"
            className="font-display text-[32px] font-bold [paint-order:stroke]"
          >
            {amount}
          </text>
        ) : null}
      </svg>
    </div>
  )
}

export { LifeOrb }
