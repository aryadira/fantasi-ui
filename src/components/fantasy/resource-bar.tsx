import * as React from "react"

import { playFx, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const tones = {
  health: "bg-vermilion",
  mana: "bg-lapis",
  stamina: "bg-verdigris",
  xp: "bg-gold",
}

const pigments = { health: "vermilion", mana: "lapis", stamina: "verdigris", xp: "gold" }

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
    if (value !== previous.current && bar.current) {
      const gained = value > previous.current
      if (sound) playSfx(gained ? "heal" : "hit", bar.current, { auto: true })
      const box = bar.current.getBoundingClientRect()
      const at = { x: box.left + box.width * Math.min(Math.max(value / max, 0), 1), y: box.top + box.height / 2 }
      playFx(gained ? "motes" : "sparks", bar.current, { color: pigments[tone], amount: 0.8, at })
      if (!gained) shake(bar.current, 4)
    }
    previous.current = value
  }, [max, sound, tone, value])

  const labelId = React.useId()
  const amount = Math.min(Math.max(value, 0), max)
  const low = tone === "health" && max > 0 && amount > 0 && amount / max <= 0.25
  const width = `${max > 0 ? (amount / max) * 100 : 0}%`

  return (
    <div data-slot="fantasy-resource-bar" className={cn("w-full", className)} {...props}>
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
        className="notch mat-metal notch-pit h-6 [--edge-w:var(--realm-frame-w,4px)] [--edge:var(--metal)] [--fill:var(--muted)] [--notch:7px]"
      >
        <div className="realm-round absolute inset-[calc(var(--realm-frame-w,4px)+1px)] overflow-hidden [--notch:4px]">
          <div
            className="absolute inset-y-0 left-0 bg-foreground/45 transition-[width] delay-300 duration-700 ease-out motion-reduce:transition-none"
            style={{ width }}
          />
          <div
            className={cn(
              "absolute inset-y-0 left-0 overflow-hidden shadow-[inset_0_4px_0_rgb(255_255_255/0.28),inset_0_-5px_4px_rgb(0_0_0/0.25),inset_-2px_0_0_rgb(255_255_255/0.6)] transition-[width] duration-200 ease-out motion-reduce:transition-none",
              tones[tone]
            )}
            style={{ width }}
          >
            <span
              className={cn(
                "absolute inset-0 animate-fantasy-gleam bg-[linear-gradient(100deg,transparent_30%,rgb(255_255_255/0.45)_50%,transparent_70%)] bg-[length:40%_100%] bg-no-repeat motion-reduce:hidden",
                low && "animate-fantasy-glow bg-none bg-white/40"
              )}
            />
          </div>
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
