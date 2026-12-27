import * as React from "react"

import { playFx, pop, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const BLOB =
  "M50 4C62 3 70 10 79 14c11 5 15 16 16 28 2 10 1 21-6 31-5 11-14 15-23 20-11 5-22 3-32 1-12-3-20-10-25-20C3 64 4 54 5 44c0-12 5-22 15-29C29 8 38 5 50 4Z"

/** Press and hold to confirm. Works with pointer, Space and Enter. */
function WaxSeal({
  label,
  sealedLabel = label,
  glyph = "F",
  duration = 1200,
  sealed: sealedProp,
  defaultSealed = false,
  onSeal,
  disabled,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & {
  /** Text under the seal, e.g. "Hold to sign". */
  label: string
  sealedLabel?: string
  /** One letter or a short symbol stamped into the wax. */
  glyph?: string
  duration?: number
  sealed?: boolean
  defaultSealed?: boolean
  onSeal?: () => void
}) {
  const [innerSealed, setInnerSealed] = React.useState(defaultSealed)
  const [holding, setHolding] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  const stopMelting = React.useRef<() => void>(undefined)
  const sealed = sealedProp ?? innerSealed

  React.useEffect(
    () => () => {
      window.clearTimeout(timer.current)
      stopMelting.current?.()
    },
    []
  )

  function start(element: Element) {
    if (sealed || disabled || holding) return
    setHolding(true)
    stopMelting.current = playSfx("melt", element)
    timer.current = window.setTimeout(() => {
      stopMelting.current?.()
      playSfx("stamp", element)
      const seal = element.querySelector("svg")
      playFx("sparks", seal, { color: "vermilion" })
      playFx("puff", seal)
      pop(seal, 0.1)
      shake(element, 3)
      setHolding(false)
      setInnerSealed(true)
      onSeal?.()
    }, duration)
  }

  function cancel() {
    window.clearTimeout(timer.current)
    stopMelting.current?.()
    setHolding(false)
  }

  const melted = holding || sealed
  const wax = React.useId()

  return (
    <button
      type="button"
      data-slot="fantasi-wax-seal"
      data-state={sealed ? "sealed" : holding ? "holding" : "idle"}
      disabled={disabled}
      aria-disabled={sealed || undefined}
      onPointerDown={(event) => event.button === 0 && start(event.currentTarget)}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onBlur={cancel}
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if (event.key !== " " && event.key !== "Enter") return
        event.preventDefault()
        if (!event.repeat) start(event.currentTarget)
      }}
      onKeyUp={(event) => {
        if (event.key === " " || event.key === "Enter") cancel()
      }}
      className={cn(
        "group inline-flex touch-none select-none flex-col items-center gap-2 rounded-md p-2 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
        sealed ? "cursor-default" : "cursor-pointer",
        className
      )}
      {...props}
    >
      <svg aria-hidden viewBox="0 0 100 100" className="size-32 overflow-visible drop-shadow-[0_5px_5px_rgb(0_0_0/0.35)]">
        <radialGradient id={wax} cx="0.32" cy="0.24" r="0.9">
          <stop offset="0" stopColor="color-mix(in oklab, var(--vermilion) 60%, white)" />
          <stop offset="0.35" stopColor="var(--vermilion)" />
          <stop offset="1" stopColor="color-mix(in oklab, var(--vermilion) 55%, black)" />
        </radialGradient>
        <circle
          cx="50"
          cy="50"
          r="44"
          className={cn(
            "fill-none stroke-input transition-opacity",
            sealed && "opacity-0"
          )}
          strokeWidth="1.5"
          strokeDasharray="3 5"
        />
        <path
          d={BLOB}
          fill={`url(#${wax})`}
          className="origin-center transition-transform ease-in"
          style={{
            transform: melted ? "scale(1)" : "scale(0.22)",
            transitionDuration: holding ? `${duration}ms` : "260ms",
          }}
        />
        <g
          className={cn(
            "origin-center transition-[opacity,scale] duration-200 ease-out motion-reduce:transition-none",
            sealed ? "scale-100 opacity-100" : "scale-150 opacity-0"
          )}
        >
          <circle cx="50" cy="50" r="33" fill="rgb(0 0 0 / 0.16)" />
          <circle cx="50" cy="51.5" r="33" fill="none" stroke="rgb(255 255 255 / 0.35)" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="33" fill="none" stroke="rgb(0 0 0 / 0.35)" strokeWidth="1.5" />
          <text x="50" y="69.5" textAnchor="middle" fill="rgb(255 255 255 / 0.4)" className="font-display text-[54px] font-bold">
            {glyph}
          </text>
          <text x="50" y="68" textAnchor="middle" fill="rgb(70 12 2 / 0.85)" className="font-display text-[54px] font-bold">
            {glyph}
          </text>
        </g>
      </svg>
      <span aria-live="polite">{sealed ? sealedLabel : label}</span>
    </button>
  )
}

export { WaxSeal }
