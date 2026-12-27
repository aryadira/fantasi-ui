import * as React from "react"

import { playFx, pop, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const VISIBLE = 12

/** A number field that pays out: coins pile up and slide away with the amount. */
function CoinStepper({
  label,
  value: valueProp,
  defaultValue = 1,
  min = 0,
  max = 99,
  step = 1,
  onValueChange,
  decreaseLabel = "Remove a coin",
  increaseLabel = "Add a coin",
  unit,
  disabled,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  label: string
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  onValueChange?: (value: number) => void
  decreaseLabel?: string
  increaseLabel?: string
  unit?: React.ReactNode
  disabled?: boolean
}) {
  const pile = React.useRef<SVGSVGElement>(null)
  const [inner, setInner] = React.useState(defaultValue)
  const [draft, setDraft] = React.useState<string | null>(null)
  const value = valueProp ?? inner
  // One coin each while they fit; after that the pile stands for the share of max.
  const share = Math.max(Math.round((value / max) * VISIBLE), Math.min(value, 4))
  const shown = Math.min(Math.max(Math.round(max <= VISIBLE ? value : share), 0), VISIBLE)

  function change(next: number, element: Element) {
    const clamped = Math.min(Math.max(Number.isFinite(next) ? next : min, min), max)
    if (clamped === value) {
      playSfx("denied", element)
      return shake(pile.current, 4)
    }
    playSfx(clamped > value ? "coin" : "spend", element)
    if (clamped > value) playFx("sparks", pile.current, { color: "gold", amount: 0.4 })
    pop(pile.current, 0.08)
    setInner(clamped)
    onValueChange?.(clamped)
  }

  const button = (direction: 1 | -1) => (
    <button
      type="button"
      tabIndex={-1}
      aria-label={direction > 0 ? increaseLabel : decreaseLabel}
      disabled={disabled || (direction > 0 ? value >= max : value <= min)}
      onClick={(event) => change(value + direction * step, event.currentTarget)}
      className="mat-metal relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-button text-button-ink outline-1 outline-offset-3 outline-metal/70 transition-[scale,outline-offset] duration-200 ease-out hover:outline-offset-5 active:scale-90 disabled:cursor-not-allowed disabled:opacity-45 motion-reduce:transition-none"
    >
      <svg aria-hidden viewBox="0 0 16 16" className="size-4 stroke-current stroke-[2.4]" strokeLinecap="round">
        <path d={direction > 0 ? "M8 2v12M2 8h12" : "M2 8h12"} />
      </svg>
    </button>
  )

  return (
    <div role="group" aria-label={label} data-slot="fantasi-coin-stepper" className={cn("inline-flex items-end gap-4", disabled && "opacity-60", className)} {...props}>
      <span className="pb-1">{button(-1)}</span>
      <div className="flex flex-col items-center gap-1">
        <svg ref={pile} aria-hidden viewBox="0 0 96 100" className="h-26 w-24 origin-bottom overflow-visible">
          <ellipse cx="48" cy="95" rx="40" ry="6" className="fill-none stroke-metal/60" strokeWidth="1" />
          <ellipse cx="48" cy="95" rx="32" ry="5" fill="#000" fillOpacity="0.2" />
          {Array.from({ length: shown }, (_, i) => {
            const x = 48 + Math.sin(i * 2.3) * 3
            const y = 89 - i * 6
            return (
              <g key={i} className="animate-fantasi-arrive motion-reduce:animate-none" style={{ transformOrigin: `${x}px ${y}px` }}>
                <path d={`M${x - 26} ${y}v4a26 8 0 0 0 52 0v-4z`} className="fill-gold stroke-gold-ink" strokeWidth="0.7" />
                <path d={`M${x - 26} ${y}v4a26 8 0 0 0 52 0v-4z`} fill="#8a5a10" fillOpacity="0.38" />
                <ellipse cx={x} cy={y} rx="26" ry="8" className="fill-gold stroke-gold-ink" strokeWidth="0.7" />
                <path d={`M${x - 24} ${y - 1}a25 7 0 0 1 24-6`} fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="1.5" strokeLinecap="round" />
                {i === shown - 1 ? (
                  <>
                    <ellipse cx={x} cy={y} rx="19" ry="5.5" fill="none" stroke="#8a5a10" strokeOpacity="0.7" strokeWidth="0.9" />
                    <path transform={`translate(${x} ${y}) scale(9 3.4)`} d="M0-1C.12-.32.32-.12 1 0 .32.12.12.32 0 1-.12.32-.32.12-1 0-.32-.12-.12-.32 0-1Z" fill="#8a5a10" />
                  </>
                ) : null}
              </g>
            )
          })}
        </svg>
        <div className="flex items-baseline rounded-full border border-metal bg-popover px-3 focus-within:ring-2 focus-within:ring-ring">
          <input
            role="spinbutton"
            inputMode="numeric"
            aria-label={label}
            aria-valuenow={value}
            aria-valuemin={min}
            aria-valuemax={max}
            disabled={disabled}
            value={draft ?? value}
            onChange={(event) => setDraft(event.target.value.replace(/[^0-9-]/g, ""))}
            onBlur={(event) => {
              if (draft !== null && Number(draft) !== value) change(parseInt(draft, 10), event.currentTarget)
              setDraft(null)
            }}
            onKeyDown={(event) => {
              const jump = { ArrowUp: step, ArrowDown: -step, PageUp: step * 10, PageDown: -step * 10 }[event.key]
              if (event.key === "Enter") return event.currentTarget.blur()
              if (jump === undefined) return
              event.preventDefault()
              setDraft(null)
              change(value + jump, event.currentTarget)
            }}
            className="h-10 w-14 bg-transparent text-center font-display text-2xl font-bold tabular-nums outline-none"
          />
          {unit ? <span className="text-muted-foreground">{unit}</span> : null}
        </div>
      </div>
      <span className="pb-1">{button(1)}</span>
    </div>
  )
}

export { CoinStepper }
