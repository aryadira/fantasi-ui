import * as React from "react"

import { playFx, pop } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const tones = { amethyst: "fill-amethyst", lapis: "fill-lapis", verdigris: "fill-verdigris", vermilion: "fill-vermilion", gold: "fill-gold" }

// Slim shards: outline, lit side, shaded side.
const shards = [
  ["M9 58L5 42l5-9 5 7 0 18z", "M9 58L5 42l5-9v25z", "M10 33l5 7v18h-5z"],
  ["M28 58l1-25 5-9 5 11-3 23z", "M28 58l1-25 5-9-1 34z", "M34 24l5 11-3 23h-3z"],
  ["M14 60l-1-41L21 1l8 18-1 41z", "M14 60l-1-41L21 1v59z", "M21 1l8 18-1 41h-7z"],
]

/** Rate something from 1 to `max` by waking crystals. */
function CrystalRating({
  label,
  value: valueProp,
  defaultValue = 0,
  max = 5,
  tone = "amethyst",
  onValueChange,
  readOnly = false,
  valueLabel = (value: number, max: number) => `${value} of ${max}`,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  label: string
  value?: number
  defaultValue?: number
  max?: number
  tone?: keyof typeof tones
  onValueChange?: (value: number) => void
  readOnly?: boolean
  valueLabel?: (value: number, max: number) => string
}) {
  const name = React.useId()
  const [inner, setInner] = React.useState(defaultValue)
  const [hover, setHover] = React.useState<number | null>(null)
  const value = valueProp ?? inner
  const lit = hover ?? value

  const crystal = (index: number) => {
    const on = index <= lit
    return (
      <svg
        aria-hidden
        viewBox="0 0 44 66"
        className={cn(
          "h-16 w-[42px] origin-bottom overflow-visible transition-[scale] duration-300 ease-[cubic-bezier(0.2,1.7,0.4,1)] motion-reduce:transition-none",
          on ? "scale-100" : "scale-[0.8]"
        )}
        style={{ transitionDelay: `${on ? index * 25 : 0}ms` }}
      >
        <path d={shards[2][0]} className={cn("blur-[8px] transition-opacity duration-300", tones[tone], on ? "opacity-90" : "opacity-0")} />
        {shards.map(([base, light, dark]) => (
          <g key={base} strokeLinejoin="round">
            <path d={base} className={cn("transition-[fill] duration-300", on ? tones[tone] : "fill-muted")} />
            <path d={light} fill="#fff" fillOpacity={on ? 0.5 : 0.1} />
            <path d={dark} fill="#000" fillOpacity={on ? 0.08 : 0.16} />
            <path d={base} fill="none" className={on ? "stroke-white/70" : "stroke-input"} strokeWidth="0.9" />
          </g>
        ))}
        <path d="M17 24l3-10" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" className={cn("transition-opacity", on ? "opacity-100" : "opacity-0")} />
        {/* A thin gold cradle */}
        <path d="M2 57c10 6 30 6 40 0-4 6-10 8-20 8S6 63 2 57z" className={on ? "fill-metal" : "fill-input"} />
        <path d="M22 58l2 4-2 4-2-4z" className={on ? "fill-metal" : "fill-input"} />
      </svg>
    )
  }

  if (readOnly)
    return (
      <div role="img" aria-label={`${label}: ${valueLabel(value, max)}`} data-slot="fantasi-crystal-rating" className={cn("inline-flex", className)} {...props}>
        {Array.from({ length: max }, (_, i) => <span key={i} className="px-0.5">{crystal(i + 1)}</span>)}
      </div>
    )

  return (
    <div
      role="radiogroup"
      aria-label={label}
      data-slot="fantasi-crystal-rating"
      className={cn("inline-flex", className)}
      onPointerLeave={() => setHover(null)}
      {...props}
    >
      {Array.from({ length: max }, (_, i) => (
        <label key={i} className="cursor-pointer px-0.5" onPointerEnter={(event) => event.pointerType === "mouse" && setHover(i + 1)}>
          <input
            type="radio"
            name={name}
            checked={value === i + 1}
            aria-label={valueLabel(i + 1, max)}
            className="peer sr-only"
            onChange={(event) => {
              const drawing = event.currentTarget.nextElementSibling
              const full = i + 1 === max
              playSfx(full ? "complete" : "chime", event.currentTarget)
              playFx(full ? "burst" : "motes", drawing, { color: tone, amount: 0.7 })
              pop(drawing)
              setInner(i + 1)
              onValueChange?.(i + 1)
            }}
          />
          <span className="block rounded-lg peer-focus-visible:outline-2 peer-focus-visible:outline-ring">{crystal(i + 1)}</span>
        </label>
      ))}
    </div>
  )
}

export { CrystalRating }
