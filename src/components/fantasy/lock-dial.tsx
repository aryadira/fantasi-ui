import * as React from "react"

import { playFx, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const ROW = 38

/** A combination padlock. It springs open when the wheels spell `combination`. */
function LockDial({
  label,
  symbols = "0123456789",
  length = 4,
  combination,
  value: valueProp,
  defaultValue,
  onValueChange,
  onUnlock,
  wheelLabel = (index: number) => `Wheel ${index}`,
  openLabel = "Unlocked",
  closedLabel = "Locked",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  label: string
  /** The characters on each wheel. */
  symbols?: string
  length?: number
  combination?: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onUnlock?: () => void
  wheelLabel?: (index: number) => string
  openLabel?: string
  closedLabel?: string
}) {
  const marks = Array.from(symbols)
  const size = combination?.length ?? length
  const parse = (text = "") => Array.from({ length: size }, (_, i) => Math.max(0, marks.indexOf(text[i])))
  const body = React.useRef<HTMLDivElement>(null)
  // Positions are unbounded, so 9 to 0 keeps rolling the same way.
  const [turns, setTurns] = React.useState(() => parse(valueProp ?? defaultValue))
  const [seen, setSeen] = React.useState(valueProp)
  const drag = React.useRef<{ wheel: number; y: number; from: number; moved: boolean } | null>(null)
  const at = (turn: number) => ((turn % marks.length) + marks.length) % marks.length
  const spell = (list: number[]) => list.map((turn) => marks[at(turn)]).join("")
  const open = combination !== undefined && spell(turns) === combination

  if (valueProp !== seen) {
    setSeen(valueProp)
    if (valueProp !== undefined && valueProp !== spell(turns)) setTurns(parse(valueProp))
  }

  function turnTo(wheel: number, turn: number) {
    if (turn === turns[wheel]) return
    const next = turns.map((current, i) => (i === wheel ? turn : current))
    setTurns(next)
    onValueChange?.(spell(next))
    if (combination !== undefined && spell(next) === combination) {
      playSfx("lock", body.current)
      playFx("burst", body.current, { color: "gold", amount: 0.8 })
      shake(body.current, 3)
      onUnlock?.()
    } else playSfx("tick", body.current)
  }

  return (
    <div
      ref={body}
      role="group"
      aria-label={label}
      data-slot="fantasy-lock-dial"
      data-state={open ? "open" : "closed"}
      className={cn("inline-flex flex-col items-center pt-5", className)}
      {...props}
    >
      <svg
        aria-hidden
        viewBox="0 0 120 74"
        className="-mb-2 w-38 overflow-visible transition-[translate] duration-500 ease-[cubic-bezier(0.2,1.7,0.4,1)] motion-reduce:transition-none"
        style={{ translate: open ? "0 -18px" : "0 0" }}
      >
        <g className="transition-transform duration-500 motion-reduce:transition-none" style={{ transformOrigin: "96px 60px", transform: open ? "rotate(9deg)" : "none" }} fill="none">
          <path d="M24 74V42a36 36 0 0 1 72 0v64" className="stroke-metal-ink" strokeWidth="11" />
          <path d="M24 74V42a36 36 0 0 1 72 0v64" className="stroke-metal" strokeWidth="9" />
          <path d="M22 74V42A38 38 0 0 1 60 4" stroke="#fff" strokeOpacity="0.75" strokeWidth="2" />
        </g>
      </svg>
      <div className="relative rounded-[30px_30px_110px_110px] border-(length:--realm-frame-w,2px) border-metal bg-popover bg-(image:--realm-panel) px-7 pb-8 pt-6 shadow-[0_10px_20px_rgb(0_0_0/0.3)]">
        <span aria-hidden className="pointer-events-none absolute inset-1.5 rounded-[24px_24px_104px_104px] border border-metal/45" />
        <div className="relative flex gap-2">
          {turns.map((turn, wheel) => (
            <div
              key={wheel}
              role="spinbutton"
              tabIndex={0}
              aria-label={wheelLabel(wheel + 1)}
              aria-valuenow={at(turn)}
              aria-valuemin={0}
              aria-valuemax={marks.length - 1}
              aria-valuetext={marks[at(turn)]}
              onKeyDown={(event) => {
                const typed = marks.indexOf(event.key)
                if (event.key === "ArrowUp") turnTo(wheel, turn - 1)
                else if (event.key === "ArrowDown") turnTo(wheel, turn + 1)
                else if (typed >= 0) {
                  turnTo(wheel, turn - at(turn) + typed)
                  ;(event.currentTarget.nextElementSibling as HTMLElement | null)?.focus()
                } else return
                event.preventDefault()
              }}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId)
                drag.current = { wheel, y: event.clientY, from: turn, moved: false }
              }}
              onPointerMove={(event) => {
                const held = drag.current
                if (held?.wheel !== wheel) return
                const steps = Math.round((held.y - event.clientY) / ROW)
                if (steps !== 0) held.moved = true
                if (held.moved) turnTo(wheel, held.from + steps)
              }}
              onPointerUp={(event) => {
                const held = drag.current
                drag.current = null
                if (!held || held.moved) return
                // A tap rolls toward the number that was tapped.
                const box = event.currentTarget.getBoundingClientRect()
                turnTo(wheel, turn + (event.clientY < box.top + box.height / 2 ? -1 : 1))
              }}
              onPointerCancel={() => (drag.current = null)}
              className="relative h-[114px] w-11 cursor-ns-resize touch-none select-none overflow-hidden rounded-full border border-metal bg-vellum outline-none focus-visible:ring-3 focus-visible:ring-ring"
            >
              {[-2, -1, 0, 1, 2].map((offset) => (
                <span
                  key={turn + offset}
                  aria-hidden
                  className="absolute inset-x-0 top-[37px] grid h-[38px] place-items-center font-display text-3xl font-bold leading-none text-ink transition-transform duration-200 ease-out motion-reduce:transition-none"
                  style={{ transform: `translateY(${offset * ROW}px) scale(${1 - Math.abs(offset) * 0.28})` }}
                >
                  {marks[at(turn + offset)]}
                </span>
              ))}
              <span aria-hidden className="absolute inset-0 rounded-full bg-[linear-gradient(color-mix(in_oklab,var(--ink)_85%,transparent),transparent_34%,transparent_66%,color-mix(in_oklab,var(--ink)_85%,transparent))]" />
              <span aria-hidden className="absolute inset-x-1.5 top-[36px] h-[40px] border-y border-ink/40" />
            </div>
          ))}
        </div>
        <span aria-hidden className="relative mx-auto mt-4 block size-6">
          <span className={cn("realm-pip absolute inset-0 transition-colors duration-300", open ? "bg-verdigris-ink" : "bg-metal")} />
          <span className={cn("absolute inset-0 rounded-full bg-verdigris-ink blur-md transition-opacity duration-300", open ? "opacity-90" : "opacity-0")} />
        </span>
        <span role="status" className="sr-only">{open ? openLabel : closedLabel}</span>
      </div>
    </div>
  )
}

export { LockDial }
