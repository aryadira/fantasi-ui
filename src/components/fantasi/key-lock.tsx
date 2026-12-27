import * as React from "react"

import { playFx, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const KEY = 96

/** Slide the key home to confirm. Enter or Space on the key does the same. */
function KeyLock({
  label,
  unlockedLabel = "Unlocked",
  unlocked: unlockedProp,
  defaultUnlocked = false,
  onUnlock,
  disabled,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  unlockedLabel?: string
  unlocked?: boolean
  defaultUnlocked?: boolean
  onUnlock?: () => void
  disabled?: boolean
}) {
  const track = React.useRef<HTMLDivElement>(null)
  const plate = React.useRef<HTMLSpanElement>(null)
  const [inner, setInner] = React.useState(defaultUnlocked)
  const [ratio, setRatio] = React.useState(0)
  const [held, setHeld] = React.useState<number | null>(null)
  const unlocked = unlockedProp ?? inner
  const position = unlocked ? 1 : ratio

  function unlock() {
    if (unlocked || disabled) return
    playSfx("lock", plate.current)
    window.setTimeout(() => {
      playFx("burst", plate.current, { color: "gold", amount: 0.9 })
      shake(plate.current, 3)
    }, 260)
    setRatio(0)
    setHeld(null)
    setInner(true)
    onUnlock?.()
  }

  return (
    <div
      ref={track}
      data-slot="fantasi-key-lock"
      data-state={unlocked ? "unlocked" : "locked"}
      className={cn(
        "relative h-18 w-full max-w-md select-none rounded-full border border-metal bg-popover/80 bg-(image:--realm-panel) shadow-[inset_0_2px_8px_rgb(0_0_0/0.22)] transition-colors duration-500",
        disabled && "opacity-50",
        className
      )}
      {...props}
    >
      <span aria-hidden className="pointer-events-none absolute inset-1 rounded-full border border-metal/35" />
      <span
        className={cn("absolute inset-y-0 left-26 right-20 grid place-items-center text-center font-semibold leading-tight transition-opacity duration-200", unlocked && "left-6 right-46 text-verdigris-ink")}
        style={{ opacity: unlocked ? 1 : Math.max(0, 1 - ratio * 2.4) }}
        role="status"
      >
        {unlocked ? unlockedLabel : label}
      </span>
      {/* Lock plate */}
      <span ref={plate} aria-hidden className="absolute -right-1 top-1/2 size-21 -translate-y-1/2">
        <svg viewBox="0 0 84 84" className="size-full overflow-visible drop-shadow-[0_4px_8px_rgb(0_0_0/0.3)]">
          <circle cx="42" cy="42" r="40" className={cn("fill-verdigris-ink blur-[8px] transition-opacity duration-500", unlocked ? "opacity-60" : "opacity-0")} />
          <circle cx="42" cy="42" r="40" className="fill-metal stroke-metal-ink" strokeWidth="0.8" />
          <path d="M6 42A36 36 0 0 1 42 6" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="42" cy="42" r="31" className="fill-popover stroke-metal-ink" strokeWidth="0.8" />
          <path d="M42 13c2 20 9 27 29 29-20 2-27 9-29 29-2-20-9-27-29-29 20-2 27-9 29-29z" className="fill-metal" />
          <g className="transition-transform delay-150 duration-300 motion-reduce:transition-none" style={{ transformOrigin: "42px 42px", transform: unlocked ? "rotate(90deg)" : "none" }}>
            <circle cx="42" cy="38" r="8" className="fill-[color-mix(in_oklab,var(--ink)_60%,black)]" />
            <path d="M39 42h6l4 15H35z" className="fill-[color-mix(in_oklab,var(--ink)_60%,black)]" />
            <circle cx="42" cy="38" r="8" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1" />
          </g>
        </svg>
      </span>
      <button
        type="button"
        aria-label={unlocked ? unlockedLabel : label}
        aria-disabled={unlocked || undefined}
        disabled={disabled}
        onPointerDown={(event) => {
          if (unlocked || event.button !== 0) return
          event.currentTarget.setPointerCapture(event.pointerId)
          playSfx("pickup", event.currentTarget)
          setHeld(event.clientX)
        }}
        onPointerMove={(event) => {
          if (held === null) return
          const room = track.current!.clientWidth - KEY - 44
          const next = Math.min(Math.max((event.clientX - held) / room, 0), 1)
          if (Math.floor(next * 6) !== Math.floor(ratio * 6)) playSfx("tick", event.currentTarget)
          setRatio(next)
          if (next === 1) unlock()
        }}
        onPointerUp={() => {
          if (held === null) return
          if (ratio > 0.05) playSfx("drop", track.current)
          setHeld(null)
          setRatio(0)
        }}
        onPointerCancel={() => {
          setHeld(null)
          setRatio(0)
        }}
        onClick={(event) => event.detail === 0 && unlock()}
        className={cn(
          "absolute top-1/2 h-15 -translate-y-1/2 touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring",
          held === null && "transition-[left] duration-300 ease-out motion-reduce:transition-none",
          unlocked ? "cursor-default" : "cursor-grab active:cursor-grabbing"
        )}
        style={{ left: `calc(6px + ${position} * (100% - ${KEY + 44}px))`, width: KEY }}
      >
        <svg aria-hidden viewBox="0 0 96 60" className="size-full overflow-visible drop-shadow-[0_3px_5px_rgb(0_0_0/0.35)]">
          <g
            className="transition-transform delay-150 duration-300 motion-reduce:transition-none"
            style={{ transformOrigin: "48px 30px", transform: unlocked ? "scaleY(-1)" : "none" }}
          >
            {/* Bow shaped like a star in a ring */}
            <circle cx="24" cy="30" r="18" className="fill-none stroke-metal-ink" strokeWidth="6" />
            <circle cx="24" cy="30" r="18" className="fill-none stroke-metal" strokeWidth="4.5" />
            <path d="M9 24a17 17 0 0 1 12-11" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M24 15c1.5 10 5 13.5 15 15-10 1.5-13.5 5-15 15-1.5-10-5-13.5-15-15 10-1.5 13.5-5 15-15z" className="fill-metal stroke-metal-ink" strokeWidth="0.7" />
            <path d="M24 26l4 4-4 4-4-4z" className="fill-vermilion" />
            <path d="M42 27.5h52v5H86v8h-4v-5h-4v7h-5v-10H42z" className="fill-metal stroke-metal-ink" strokeWidth="0.8" strokeLinejoin="round" />
            <path d="M43 28.7h50" stroke="#fff" strokeOpacity="0.85" strokeWidth="1.2" />
            <path d="M45 25h4v10h-4z" className="fill-metal stroke-metal-ink" strokeWidth="0.7" />
          </g>
        </svg>
      </button>
    </div>
  )
}

export { KeyLock }
