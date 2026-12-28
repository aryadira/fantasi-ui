import * as React from "react"

import { playFx, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const HILT = 84

/** A native range input in armor: drag the hilt to draw the blade. */
function SwordSlider({
  label,
  value: valueProp,
  defaultValue = 0,
  min = 0,
  max = 100,
  step = 1,
  formatValue = String,
  onValueChange,
  disabled,
  className,
  id,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "value" | "defaultValue" | "min" | "max" | "step"> & {
  label: React.ReactNode
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  formatValue?: (value: number) => string
  onValueChange?: (value: number) => void
}) {
  const fallbackId = React.useId()
  const inputId = id ?? fallbackId
  const hilt = React.useRef<HTMLSpanElement>(null)
  const [inner, setInner] = React.useState(defaultValue)
  const value = Math.min(Math.max(valueProp ?? inner, min), max)
  const ratio = max > min ? (value - min) / (max - min) : 0
  const left = `calc(22px + ${ratio} * (100% - ${HILT + 22}px))`

  return (
    <div data-slot="fantasy-sword-slider" className={cn("w-full", disabled && "opacity-50", className)}>
      <div className="flex items-baseline justify-between gap-4 text-lg">
        <label htmlFor={inputId} className="font-semibold">{label}</label>
        <output htmlFor={inputId} className="font-display text-2xl font-semibold leading-none tabular-nums text-metal-ink">
          {formatValue(value)}
        </output>
      </div>
      <div className="relative h-14">
        <div aria-hidden>
          <span className="absolute left-6 right-3 top-1/2 h-px bg-metal-ink/45" />
          <span className="absolute left-8 right-4 top-1/2 flex -translate-y-1/2 items-center justify-between">
            {Array.from({ length: 11 }, (_, i) => (
              <span key={i} className={i % 5 ? "h-1.5 w-px bg-metal-ink/60" : "realm-pip size-2.5 bg-metal-ink/80"} />
            ))}
          </span>
          {/* Blade with a lit upper bevel */}
          <span
            className="absolute left-3 top-1/2 h-3 -translate-y-1/2 bg-[linear-gradient(#fff,color-mix(in_oklab,var(--lapis)_22%,#eef4f8)_46%,color-mix(in_oklab,var(--lapis)_38%,#aebbc8)_50%,color-mix(in_oklab,var(--lapis)_30%,#7f8ea0))] drop-shadow-[0_0_6px_color-mix(in_oklab,var(--realm-glow)_60%,transparent)]"
            style={{ width: `calc(${left} + 2px)` }}
          >
            <span className="absolute inset-0 animate-fantasy-gleam bg-[linear-gradient(110deg,transparent_40%,#fff_50%,transparent_60%)] bg-[length:50%_100%] bg-no-repeat motion-reduce:hidden" />
          </span>
          {/* Mouth of the scabbard */}
          <svg viewBox="0 0 30 40" className="absolute left-0 top-1/2 h-10 w-[30px] -translate-y-1/2 overflow-visible">
            <path d="M24 9H8C2 11 0 16 0 20s2 9 8 11h16z" className="fill-lapis stroke-metal" strokeWidth="1.4" />
            <path d="M22 11H9c-4 1-6 4-6.5 7H22z" fill="#fff" fillOpacity="0.28" />
            <path d="M21 5h7c-2 10-2 20 0 30h-7z" className="fill-metal" />
            <path d="M22.5 6h2v28h-2z" fill="#fff" fillOpacity="0.55" />
          </svg>
        </div>
        <input
          id={inputId}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          aria-valuetext={formatValue(value)}
          onChange={(event) => {
            const next = Number(event.target.value)
            if (next === value) return
            if (next === max) {
              playSfx("clash", event.currentTarget)
              const box = hilt.current?.getBoundingClientRect()
              playFx("sparks", hilt.current, { at: box && { x: box.left, y: box.top + box.height / 2 } })
              shake(hilt.current, 3)
            } else playSfx(next === min ? "lock" : "tick", event.currentTarget)
            setInner(next)
            onValueChange?.(next)
          }}
          className="peer absolute inset-0 z-10 h-full w-full cursor-grab touch-pan-y appearance-none bg-transparent opacity-0 active:cursor-grabbing disabled:cursor-not-allowed [&::-moz-range-thumb]:h-14 [&::-moz-range-thumb]:w-[84px] [&::-webkit-slider-thumb]:h-14 [&::-webkit-slider-thumb]:w-[84px] [&::-webkit-slider-thumb]:appearance-none"
          {...props}
        />
        <span
          ref={hilt}
          aria-hidden
          className="pointer-events-none absolute top-1/2 h-14 -translate-y-1/2 rounded-full outline-ring drop-shadow-[0_3px_4px_rgb(0_0_0/0.35)] transition-[scale] duration-200 peer-hover:scale-105 peer-focus-visible:outline-2 motion-reduce:transition-none"
          style={{ left, width: HILT }}
        >
          <svg viewBox="0 0 84 56" className="size-full overflow-visible">
            <path d="M18 24.5h48v7H18z" className="fill-lapis stroke-metal" strokeWidth="1" />
            <path d="M24 24.5l4 7m4-7 4 7m4-7 4 7m4-7 4 7m4-7 4 7" className="stroke-metal" strokeWidth="1.3" />
            {/* Winged guard */}
            <path d="M2 28C8 24 9 12 5 2c8 4 13 13 15 26-2 13-7 22-15 26 4-10 3-22-3-26z" className="fill-metal stroke-metal-ink" strokeWidth="0.8" strokeLinejoin="round" />
            <path d="M5 2c5 6 8 15 9 26H2C8 24 9 12 5 2z" fill="#fff" fillOpacity="0.45" />
            <path d="M12 21l3 7-3 7-3-7z" className="fill-vermilion" stroke="#fff" strokeOpacity="0.7" strokeWidth="0.8" />
            <path d="M73 17c1.2 7 3.5 9.5 11 11-7.5 1.5-9.8 4-11 11-1.2-7-3.5-9.5-11-11 7.5-1.5 9.8-4 11-11z" className="fill-metal stroke-metal-ink" strokeWidth="0.8" />
            <path d="M73 17c-1.2 7-3.5 9.5-11 11h11z" fill="#fff" fillOpacity="0.5" />
          </svg>
        </span>
      </div>
    </div>
  )
}

export { SwordSlider }
