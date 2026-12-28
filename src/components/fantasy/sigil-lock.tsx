import * as React from "react"

import { playFx, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

// Eight stars on a ring and one in the middle, numbered like a phone pad.
const nodes = [
  [46, 46], [100, 24], [154, 46],
  [24, 100], [100, 100], [176, 100],
  [46, 154], [100, 176], [154, 154],
] as const

type SigilState = "idle" | "drawing" | "correct" | "wrong"

/**
 * Draw a line through the stars. Tapping stars one by one, or Enter on a
 * focused star, works too; choose the last star again to finish early.
 */
function SigilLock({
  label,
  pattern,
  minLength = 3,
  onComplete,
  nodeLabel = (index: number) => `Star ${index}`,
  correctLabel = "The sigil answers",
  wrongLabel = "The sigil fades",
  disabled,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  /** Expected stars, 1 to 9. Leave it out to accept any drawing. */
  pattern?: number[]
  minLength?: number
  onComplete?: (stars: number[], correct: boolean) => void
  nodeLabel?: (index: number) => string
  correctLabel?: string
  wrongLabel?: string
  disabled?: boolean
}) {
  const board = React.useRef<HTMLDivElement>(null)
  const gesture = React.useRef<{ dragged: boolean; x: number; y: number } | null>(null)
  const [path, setPath] = React.useState<number[]>([])
  const [state, setState] = React.useState<SigilState>("idle")
  const [tip, setTip] = React.useState<{ x: number; y: number } | null>(null)
  // Pointer events can outrun renders.
  const current = React.useRef<number[]>([])

  function place(event: React.PointerEvent) {
    const box = board.current!.getBoundingClientRect()
    return { x: ((event.clientX - box.left) / box.width) * 200, y: ((event.clientY - box.top) / box.height) * 200 }
  }
  const near = ({ x, y }: { x: number; y: number }) => nodes.findIndex(([nx, ny]) => Math.hypot(nx - x, ny - y) < 19)

  function update(next: number[], nextState: SigilState) {
    current.current = next
    setPath(next)
    setState(nextState)
  }

  function add(star: number) {
    if (current.current.includes(star)) return
    const node = board.current?.querySelector(`[data-star="${star}"]`)
    playSfx("rune", node)
    playFx("motes", node, { amount: 0.3 })
    update([...current.current, star], "drawing")
  }

  function finish() {
    const drawn = current.current.map((star) => star + 1)
    setTip(null)
    if (drawn.length < (pattern?.length ?? minLength) && !pattern) return update([], "idle")
    const correct = !pattern || (pattern.length === drawn.length && pattern.every((star, i) => star === drawn[i]))
    playSfx(correct ? "complete" : "denied", board.current)
    if (correct) playFx("burst", board.current)
    else shake(board.current, 7)
    setState(correct ? "correct" : "wrong")
    onComplete?.(drawn, correct)
  }

  function choose(star: number) {
    if (disabled) return
    if (state !== "drawing") update([], "idle")
    if (current.current.at(-1) === star && current.current.length > 1) return finish()
    add(star)
    if (pattern && current.current.length === pattern.length) finish()
  }

  const line = path.map((star) => nodes[star].join(",")).join(" ")
  const ink = state === "wrong" ? "text-vermilion-ink" : state === "correct" ? "text-verdigris-ink" : "text-gold-ink"

  return (
    <div
      ref={board}
      role="group"
      aria-label={label}
      data-slot="fantasy-sigil-lock"
      data-state={state}
      className={cn("relative aspect-square w-full max-w-64 touch-none select-none", disabled ? "opacity-50" : "cursor-pointer", className)}
      onPointerDown={(event) => {
        if (disabled || event.button !== 0) return
        const point = place(event)
        const star = near(point)
        if (star < 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        gesture.current = { dragged: false, ...point }
        // Finishing on a tap is decided on release.
        if (state === "drawing" && current.current.at(-1) === star) return
        if (state !== "drawing") update([], "idle")
        add(star)
      }}
      onPointerMove={(event) => {
        const held = gesture.current
        if (!held) return
        const point = place(event)
        setTip(point)
        // Walk the gap since the last event, so a fast stroke skips no star.
        const steps = Math.ceil(Math.hypot(point.x - held.x, point.y - held.y) / 8)
        for (let i = 1; i <= steps; i++) {
          const star = near({ x: held.x + ((point.x - held.x) * i) / steps, y: held.y + ((point.y - held.y) * i) / steps })
          if (star < 0 || current.current.includes(star)) continue
          held.dragged = true
          add(star)
        }
        held.x = point.x
        held.y = point.y
      }}
      onPointerUp={(event) => {
        const held = gesture.current
        gesture.current = null
        setTip(null)
        if (!held) return
        const again = current.current.length > 1 && near(place(event)) === current.current.at(-1) && !held.dragged
        if (held.dragged || (pattern && current.current.length === pattern.length)) finish()
        else if (again && event.detail !== 0) finish()
      }}
      onPointerCancel={() => {
        gesture.current = null
        update([], "idle")
        setTip(null)
      }}
      {...props}
    >
      <svg aria-hidden viewBox="0 0 200 200" className={cn("absolute inset-0 size-full overflow-visible transition-colors duration-300", ink)}>
        <circle cx="100" cy="100" r="98" className="fill-popover" fillOpacity="0.85" />
        <circle cx="100" cy="100" r="98" className="fill-none stroke-metal" strokeWidth="1.6" />
        <circle cx="100" cy="100" r="92" className="fill-none stroke-metal-ink/45" strokeWidth="0.7" />
        <g className="origin-center animate-fantasy-turn motion-reduce:animate-none">
          <circle cx="100" cy="100" r="58" className="fill-none stroke-metal-ink/55" strokeWidth="0.8" strokeDasharray="1 5" />
          <path d="M100 42l58 58-58 58-58-58zM59 59h82v82H59z" className="fill-none stroke-metal-ink/30" strokeWidth="0.8" />
        </g>
        {[0, 90, 180, 270].map((turn) => (
          <path key={turn} d="M100-6l2.5 5.5L100 5l-2.5-5.5z" className="fill-metal" transform={`rotate(${turn} 100 100)`} />
        ))}
        {path.length > 0 ? (
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <polyline points={tip ? `${line} ${tip.x},${tip.y}` : line} strokeWidth="9" className="opacity-40 blur-[4px]" />
            <polyline points={tip ? `${line} ${tip.x},${tip.y}` : line} strokeWidth="2.4" />
          </g>
        ) : null}
      </svg>
      {nodes.map(([x, y], star) => {
        const order = path.indexOf(star)
        const on = order >= 0
        return (
          <button
            key={star}
            type="button"
            data-star={star}
            disabled={disabled}
            aria-label={nodeLabel(star + 1)}
            aria-pressed={on}
            onClick={(event) => {
              // Pointer taps are already handled by the board.
              if (event.detail === 0) choose(star)
            }}
            onKeyDown={(event) => event.key === "Escape" && update([], "idle")}
            className={cn("group absolute grid size-[17%] -translate-x-1/2 -translate-y-1/2 cursor-[inherit] place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring", ink)}
            style={{ left: `${x / 2}%`, top: `${y / 2}%` }}
          >
            <span className={cn("absolute inset-1 rounded-full border transition-colors duration-300", on ? "border-current" : "border-metal-ink/45 group-hover:border-metal-ink")} />
            <span className={cn("realm-pip transition-[width,height,background-color] duration-300 ease-out motion-reduce:transition-none", on ? "size-[80%] bg-current" : "size-[42%] bg-metal-ink/75")} />
          </button>
        )
      })}
      <span role="status" className="sr-only">{state === "correct" ? correctLabel : state === "wrong" ? wrongLabel : ""}</span>
    </div>
  )
}

export { SigilLock }
