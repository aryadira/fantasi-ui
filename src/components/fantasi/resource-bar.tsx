import * as React from "react"

import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const tones = {
  health: "bg-vermilion",
  mana: "bg-lapis",
  stamina: "bg-verdigris",
  xp: "bg-gold",
}

function ResourceBar({
  label,
  value,
  max = 100,
  tone = "health",
  segments = 0,
  sound = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  value: number
  max?: number
  tone?: keyof typeof tones
  /** Number of equal divisions drawn over the bar. */
  segments?: number
  /** Play a sound when the value rises or falls. */
  sound?: boolean
}) {
  const bar = React.useRef<HTMLDivElement>(null)
  const previous = React.useRef(value)

  React.useEffect(() => {
    if (sound && value !== previous.current)
      playSfx(value > previous.current ? "heal" : "hit", bar.current, { auto: true })
    previous.current = value
  }, [sound, value])

  const labelId = React.useId()
  const amount = Math.min(Math.max(value, 0), max)
  const width = `${max > 0 ? (amount / max) * 100 : 0}%`

  return (
    <div data-slot="fantasi-resource-bar" className={cn("w-full", className)} {...props}>
      <div className="mb-1 flex items-baseline justify-between gap-3 leading-tight">
        <span id={labelId} className="font-semibold">
          {label}
        </span>
        <span aria-hidden className="tabular-nums text-muted-foreground">
          {amount} / {max}
        </span>
      </div>
      <div
        ref={bar}
        role="meter"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={amount}
        className="notch h-5 [--edge-w:2px] [--edge:var(--metal-ink)] [--fill:var(--muted)] [--notch:5px]"
      >
        <div className="realm-round absolute inset-[4px] overflow-hidden [--notch:4px]">
          <div
            className="absolute inset-y-0 left-0 bg-foreground/45 transition-[width] delay-300 duration-700 ease-out motion-reduce:transition-none"
            style={{ width }}
          />
          <div
            className={cn(
              "absolute inset-y-0 left-0 shadow-[inset_0_3px_0_rgb(255_255_255/0.25)] transition-[width] duration-200 ease-out motion-reduce:transition-none",
              tones[tone]
            )}
            style={{ width }}
          />
          {segments > 1 ? (
            <div className="absolute inset-0 flex">
              {Array.from({ length: segments }, (_, i) => (
                <span key={i} className="flex-1 border-r-2 border-card last:border-r-0" />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { ResourceBar }
