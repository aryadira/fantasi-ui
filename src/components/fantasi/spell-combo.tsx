import * as React from "react"

import { playFx, pop, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

type Direction = "up" | "right" | "down" | "left"

const directions: Direction[] = ["up", "right", "down", "left"]
const defaultLabels: Record<Direction, string> = { up: "Up", right: "Right", down: "Down", left: "Left" }
const places: Record<Direction, string> = {
  up: "left-1/2 top-1.5 -translate-x-1/2",
  right: "right-1.5 top-1/2 -translate-y-1/2",
  down: "bottom-1.5 left-1/2 -translate-x-1/2",
  left: "left-1.5 top-1/2 -translate-y-1/2",
}

const Arrow = ({ to, className }: { to: Direction; className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={className} style={{ rotate: `${directions.indexOf(to) * 90}deg` }}>
    <path d="M12 3l7 9-4.5-1.5V21h-5V10.5L5 12z" className="fill-current" />
  </svg>
)

/** Cast by entering a sequence with the pad, or the arrow keys while it has focus. */
function SpellCombo({
  label,
  sequence,
  onCast,
  onFail,
  directionLabels = defaultLabels,
  successLabel = "Cast!",
  failLabel = "The spell unravels",
  disabled,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  label: string
  sequence: Direction[]
  onCast?: () => void
  onFail?: () => void
  directionLabels?: Record<Direction, string>
  successLabel?: string
  failLabel?: string
  disabled?: boolean
}) {
  const stones = React.useRef<HTMLOListElement>(null)
  const timer = React.useRef<number>(undefined)
  const [step, setStep] = React.useState(0)
  const [state, setState] = React.useState<"idle" | "cast" | "fail">("idle")

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  function enter(direction: Direction) {
    if (disabled || state === "cast") return
    window.clearTimeout(timer.current)
    if (sequence[step] !== direction) {
      playSfx("denied", stones.current)
      shake(stones.current, 7)
      setState("fail")
      setStep(0)
      timer.current = window.setTimeout(() => setState("idle"), 700)
      return onFail?.()
    }
    const stone = stones.current?.children[step]
    playFx("motes", stone, { color: "gold", amount: 0.4 })
    pop(stone)
    if (step + 1 < sequence.length) {
      playSfx("rune", stone)
      setState("idle")
      return setStep(step + 1)
    }
    playSfx("cast", stones.current)
    playFx("burst", stones.current, { amount: 1.4 })
    setStep(sequence.length)
    setState("cast")
    onCast?.()
    timer.current = window.setTimeout(() => {
      setStep(0)
      setState("idle")
    }, 1100)
  }

  return (
    <div
      role="group"
      aria-label={label}
      data-slot="fantasi-spell-combo"
      data-state={state}
      onKeyDown={(event) => {
        const direction = { ArrowUp: "up", ArrowRight: "right", ArrowDown: "down", ArrowLeft: "left" }[event.key] as Direction | undefined
        if (!direction) return
        event.preventDefault()
        if (!event.repeat) enter(direction)
      }}
      className={cn("inline-flex max-w-full flex-col items-center gap-6", disabled && "opacity-50", className)}
      {...props}
    >
      <div className="text-center">
        <p className="font-display text-2xl font-semibold leading-tight">{label}</p>
        {children}
      </div>
      <ol ref={stones} className="relative flex max-w-full flex-wrap justify-center gap-2 sm:gap-3">
        {sequence.map((direction, i) => {
          const lit = i < step
          const next = i === step && state !== "fail"
          return (
            <li key={i} className="relative grid size-11 place-items-center sm:size-13">
              {i > 0 && sequence.length < 7 ? <span aria-hidden className={cn("absolute right-[calc(100%-7px)] top-1/2 h-px w-[26px] transition-colors", lit ? "bg-gold-ink" : "bg-metal/45")} /> : null}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-[5px] rotate-45 rounded-[5px] border transition-[background-color,box-shadow,border-color] duration-200",
                  state === "fail"
                    ? "border-vermilion-ink bg-popover"
                    : lit
                      ? "border-gold bg-gold shadow-[0_0_18px_color-mix(in_oklab,var(--gold)_75%,transparent)]"
                      : next
                        ? "border-metal bg-accent shadow-[0_0_0_3px_color-mix(in_oklab,var(--metal)_30%,transparent)]"
                        : "border-metal/60 bg-popover"
                )}
              />
              <Arrow to={direction} className={cn("relative size-6 transition-colors", lit && state !== "fail" ? "text-ink" : next ? "text-foreground" : "text-muted-foreground")} />
              <span className="sr-only">{directionLabels[direction]}</span>
            </li>
          )
        })}
      </ol>
      <div className="relative size-40">
        <svg aria-hidden viewBox="0 0 160 160" className="absolute inset-0 size-full overflow-visible">
          <circle cx="80" cy="80" r="79" className="fill-popover/60 stroke-metal/70" strokeWidth="1" />
          <circle cx="80" cy="80" r="30" className="fill-none stroke-metal/50" strokeWidth="0.8" strokeDasharray="1 4" />
          <path d="M80 58c2.5 16 6 19.5 22 22-16 2.5-19.5 6-22 22-2.5-16-6-19.5-22-22 16-2.5 19.5-6 22-22z" className={cn("transition-[fill] duration-200", state === "fail" ? "fill-vermilion-ink" : state === "cast" ? "fill-gold" : "fill-metal")} />
        </svg>
        {directions.map((direction) => (
          <button
            key={direction}
            type="button"
            aria-label={directionLabels[direction]}
            disabled={disabled}
            onClick={() => enter(direction)}
            className={cn(
              "mat-metal absolute grid size-11 cursor-pointer place-items-center rounded-full bg-button text-button-ink outline-none transition-[scale] duration-150 hover:brightness-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-3 focus-visible:ring-offset-background active:scale-88 disabled:cursor-not-allowed motion-reduce:transition-none",
              places[direction]
            )}
          >
            <Arrow to={direction} className="size-6" />
          </button>
        ))}
      </div>
      <span role="status" className="sr-only">{state === "cast" ? successLabel : state === "fail" ? failLabel : ""}</span>
    </div>
  )
}

export { SpellCombo, type Direction }
