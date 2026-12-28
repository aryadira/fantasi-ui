import * as React from "react"

import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const wrap = (degrees: number) => ((Math.round(degrees) % 360) + 360) % 360

/** A rotary knob in the shape of a pocket compass. The value is 0 to 359. */
function CompassDial({
  label,
  value: valueProp,
  defaultValue = 0,
  step = 5,
  onValueChange,
  cardinals = ["N", "E", "S", "W"],
  formatValue = (degrees: number) => `${degrees}°`,
  disabled,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  label: string
  value?: number
  defaultValue?: number
  step?: number
  onValueChange?: (degrees: number) => void
  /** Letters for north, east, south and west. */
  cardinals?: [string, string, string, string] | string[]
  formatValue?: (degrees: number) => string
  disabled?: boolean
}) {
  const face = React.useId()
  const [inner, setInner] = React.useState(defaultValue)
  const value = wrap(valueProp ?? inner)
  // The needle takes the short way round instead of spinning back past north.
  const [angle, setAngle] = React.useState(value)
  if (wrap(angle) !== value) setAngle(angle + ((((value - angle) % 360) + 540) % 360) - 180)

  function change(degrees: number, element: Element) {
    const next = wrap(Math.round(degrees / step) * step)
    if (next === value || disabled) return
    playSfx(next % 90 === 0 ? "lock" : "tick", element)
    setInner(next)
    onValueChange?.(next)
  }

  function aim(event: React.PointerEvent) {
    const box = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - box.left - box.width / 2
    const y = event.clientY - box.top - box.height / 2
    if (Math.hypot(x, y) > 8) change((Math.atan2(x, -y) * 180) / Math.PI, event.currentTarget)
  }

  return (
    <div data-slot="fantasy-compass-dial" className={cn("inline-flex flex-col items-center gap-3", disabled && "opacity-50", className)} {...props}>
      <div className="relative pt-7">
        {/* Crown and loop */}
        <svg aria-hidden viewBox="0 0 40 34" className="absolute left-1/2 top-0 h-8.5 w-10 -translate-x-1/2 overflow-visible">
          <circle cx="20" cy="10" r="8.5" className="fill-none stroke-metal" strokeWidth="2.4" />
          <path d="M15 18h10l2 14H13z" className="fill-metal stroke-metal-ink" strokeWidth="0.8" />
          <path d="M17 19v12M20 19v12M23 19v12" className="stroke-metal-ink" strokeOpacity="0.5" strokeWidth="0.8" />
        </svg>
        <div
          role="slider"
          tabIndex={disabled ? -1 : 0}
          aria-label={label}
          aria-disabled={disabled || undefined}
          aria-valuemin={0}
          aria-valuemax={359}
          aria-valuenow={value}
          aria-valuetext={formatValue(value)}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            aim(event)
          }}
          onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && aim(event)}
          onKeyDown={(event) => {
            const turn = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: 45, PageDown: -45 }[event.key]
            if (event.key === "Home") change(0, event.currentTarget)
            else if (turn !== undefined) change(value + turn, event.currentTarget)
            else return
            event.preventDefault()
          }}
          className="relative size-48 cursor-grab touch-none select-none rounded-full outline-none drop-shadow-[0_8px_14px_rgb(0_0_0/0.3)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background active:cursor-grabbing"
        >
          <svg aria-hidden viewBox="0 0 200 200" className="size-full overflow-visible">
            <radialGradient id={face} cx="0.35" cy="0.25" r="0.95">
              <stop offset="0" stopColor="color-mix(in oklab, var(--popover) 82%, white)" />
              <stop offset="0.6" stopColor="var(--popover)" />
              <stop offset="1" stopColor="color-mix(in oklab, var(--popover) 78%, var(--lapis))" />
            </radialGradient>
            <circle cx="100" cy="100" r="98" className="fill-metal" />
            <path d="M8 100a92 92 0 0 1 92-92" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="100" cy="100" r="90" fill={`url(#${face})`} className="stroke-metal-ink" strokeWidth="0.8" />
            {Array.from({ length: 72 }, (_, i) => (
              <path
                key={i}
                d={i % 9 === 0 ? "M100 13v9" : i % 3 === 0 ? "M100 13v6" : "M100 13v3"}
                className={cn("stroke-metal-ink", i * 5 === value && "stroke-vermilion-ink")}
                strokeWidth={i % 9 === 0 ? 1.8 : 1}
                transform={`rotate(${i * 5} 100 100)`}
              />
            ))}
            {/* Wind rose */}
            <g className="fill-metal/45">
              <path d="M100 48c3 34 15 46 52 52-37 6-49 18-52 52-3-34-15-46-52-52 37-6 49-18 52-52z" />
              <path d="M100 66c2 22 12 32 34 34-22 2-32 12-34 34-2-22-12-32-34-34 22-2 32-12 34-34z" transform="rotate(45 100 100)" className="fill-metal/30" />
            </g>
            <circle cx="100" cy="100" r="56" className="fill-none stroke-metal/55" strokeWidth="0.8" />
            {cardinals.map((mark, i) => (
              <text
                key={i}
                x={100 + [0, 68, 0, -68][i]}
                y={109 + [-68, 0, 68, 0][i]}
                textAnchor="middle"
                className={cn("fill-foreground font-display text-[23px] font-bold", Math.round(value / 90) % 4 === i && "fill-metal-ink")}
              >
                {mark}
              </text>
            ))}
            <g
              className="transition-transform duration-500 ease-[cubic-bezier(0.2,1.9,0.4,1)] motion-reduce:transition-none"
              style={{ transformOrigin: "100px 100px", transform: `rotate(${angle}deg)` }}
            >
              <path d="M102 50l8 50-8 48-8-48z" fill="#000" fillOpacity="0.22" transform="translate(2 4)" />
              <path d="M100 47l8 53h-16z" className="fill-vermilion" />
              <path d="M100 47v53h-8z" fill="#fff" fillOpacity="0.35" />
              <path d="M100 153l8-53h-16z" className="fill-lapis" />
              <path d="M100 153v-53h-8z" fill="#fff" fillOpacity="0.35" />
            </g>
            <circle cx="100" cy="100" r="7" className="fill-metal stroke-metal-ink" strokeWidth="0.8" />
            <circle cx="98" cy="98" r="2" fill="#fff" fillOpacity="0.85" />
            <path d="M34 62a78 78 0 0 1 58-40c-28 8-46 26-52 52z" fill="#fff" fillOpacity="0.16" />
          </svg>
        </div>
      </div>
      <p className="text-center leading-tight">
        <span className="font-semibold">{label}</span>
        <span className="block font-display text-2xl font-semibold tabular-nums text-metal-ink">{formatValue(value)}</span>
      </p>
    </div>
  )
}

export { CompassDial }
