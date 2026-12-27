import * as React from "react"

import { playFx, pop } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const shapes = {
  flask: {
    path: "M48 24V59.6A46 46 0 1 0 72 59.6V24Z",
    top: 44,
    bottom: 150,
    shine: "M27 92a36 36 0 0 1 14-18",
  },
  vial: {
    path: "M42 24V130A18 18 0 0 0 78 130V24Z",
    top: 34,
    bottom: 148,
    shine: "M50 40v76",
  },
}

const tones = {
  health: "fill-vermilion",
  mana: "fill-lapis",
  stamina: "fill-verdigris",
  arcane: "fill-amethyst",
  gold: "fill-gold",
}

const pigments = {
  health: "vermilion",
  mana: "lapis",
  stamina: "verdigris",
  arcane: "amethyst",
  gold: "gold",
}

function Potion({
  value,
  max = 100,
  shape = "flask",
  tone = "health",
  label,
  sound = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  value: number
  max?: number
  shape?: keyof typeof shapes
  tone?: keyof typeof tones
  /** Accessible name, e.g. "Upload progress". */
  label: string
  /** Play a sound when the level rises or falls. */
  sound?: boolean
}) {
  const drawing = React.useRef<SVGSVGElement>(null)
  const previous = React.useRef(value)

  React.useEffect(() => {
    if (value !== previous.current) {
      const rising = value > previous.current
      if (sound) playSfx(rising ? "fill" : "drink", drawing.current, { auto: true })
      if (rising) playFx("motes", drawing.current, { color: pigments[tone], amount: 0.6 })
      pop(drawing.current, 0.06)
    }
    previous.current = value
  }, [sound, tone, value])

  const clipId = React.useId()
  const glassId = React.useId()
  const { path, top, bottom, shine } = shapes[shape]
  const amount = Math.min(Math.max(value, 0), max)
  const ratio = max > 0 ? amount / max : 0
  const surface = ratio === 0 ? bottom + 8 : bottom - ratio * (bottom - top)

  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={amount}
      data-slot="fantasi-potion"
      className={cn("relative inline-block w-28", className)}
      {...props}
    >
      <svg ref={drawing} aria-hidden viewBox="0 0 120 160" className="block h-auto w-full overflow-visible">
        <defs>
          <radialGradient id={glassId} cx="0.35" cy="0.3" r="0.85">
            <stop offset="0" stopColor="white" stopOpacity="0.42" />
            <stop offset="0.45" stopColor="white" stopOpacity="0" />
            <stop offset="1" stopColor="black" stopOpacity="0.45" />
          </radialGradient>
        </defs>
        <ellipse
          cx="60"
          cy="100"
          rx="64"
          ry="58"
          className={cn("animate-fantasi-glow blur-xl motion-reduce:animate-none", tones[tone])}
          style={{ fillOpacity: ratio * 0.42 }}
        />
        <clipPath id={clipId}>
          <path d={path} />
        </clipPath>
        <path d={path} className="fill-muted" />
        <g clipPath={`url(#${clipId})`}>
          <g
            className="transition-transform duration-700 ease-out motion-reduce:transition-none"
            style={{ transform: `translateY(${surface}px)` }}
          >
            <path
              d="M-60 0q15-7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0V170H-60Z"
              className={cn("animate-fantasi-wave opacity-50 [animation-direction:reverse] motion-reduce:animate-none", tones[tone])}
              transform="translate(0 -3)"
            />
            <path
              d="M-60 0q15-5 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0V170H-60Z"
              className={cn("animate-fantasi-wave motion-reduce:animate-none", tones[tone])}
            />
          </g>
          {ratio > 0.15 ? (
            <g fill="rgb(255 255 255 / 0.55)" className="motion-reduce:hidden">
              <circle cx="52" cy="140" r="2.5" className="animate-fantasi-bubble opacity-0" />
              <circle cx="66" cy="136" r="1.8" className="animate-fantasi-bubble opacity-0 [animation-delay:900ms]" />
              <circle cx="40" cy="134" r="3" className="animate-fantasi-bubble opacity-0 [animation-delay:500ms]" />
              <circle cx="76" cy="130" r="2.2" className="animate-fantasi-bubble opacity-0 [animation-delay:2200ms]" />
              <circle cx="59" cy="142" r="1.4" className="animate-fantasi-bubble opacity-0 [animation-delay:1700ms]" />
            </g>
          ) : null}
        </g>
        <path d={path} fill={`url(#${glassId})`} />
        <path d={shine} fill="none" stroke="rgb(255 255 255 / 0.75)" strokeWidth="5" strokeLinecap="round" />
        <path d={path} className="fill-none stroke-foreground" strokeWidth="3" strokeLinejoin="round" />
        <path d={shape === "vial" ? "M46 6h28v18H46z" : "M51 6h18v18H51z"} className="fill-wood" />
        <rect
          x={shape === "vial" ? 36 : 42}
          y="20"
          width={shape === "vial" ? 48 : 36}
          height="8"
          rx="2"
          className="fill-metal stroke-foreground"
          strokeWidth="2"
        />
      </svg>
    </div>
  )
}

export { Potion }
