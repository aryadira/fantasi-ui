import * as React from "react"

import { playFx, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const facets: [points: string, shade: number][] = [
  ["60,4 108.5,32 60,26", 0.12],
  ["60,4 60,26 11.5,32", 0.26],
  ["11.5,32 60,26 30,78", 0.14],
  ["108.5,32 90,78 60,26", -0.08],
  ["11.5,32 30,78 11.5,88", 0.04],
  ["108.5,32 108.5,88 90,78", -0.2],
  ["11.5,88 30,78 60,116", -0.12],
  ["108.5,88 60,116 90,78", -0.3],
  ["30,78 90,78 60,116", -0.18],
  ["60,26 30,78 90,78", 0],
]

const ROLL_MS = 900

function D20({
  label = "Roll a d20",
  defaultValue = 20,
  onRoll,
  disabled,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children" | "defaultValue" | "onClick"> & {
  label?: string
  defaultValue?: number
  /** Called with 1–20 once the die lands. */
  onRoll?: (value: number) => void
}) {
  const [face, setFace] = React.useState(defaultValue)
  const [turns, setTurns] = React.useState(0)
  const [rolling, setRolling] = React.useState(false)
  const [landed, setLanded] = React.useState<number | null>(null)
  const drawing = React.useRef<SVGSVGElement>(null)
  const timers = React.useRef<{ spin?: number; land?: number }>({})

  React.useEffect(
    () => () => {
      window.clearInterval(timers.current.spin)
      window.clearTimeout(timers.current.land)
    },
    []
  )

  const random = () => Math.floor(Math.random() * 20) + 1

  function roll() {
    if (rolling || disabled) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const result = random()
    setRolling(true)
    setLanded(null)
    setTurns((t) => t + 1)
    if (!reduced) {
      playSfx("roll", drawing.current)
      drawing.current?.parentElement?.animate(
        [
          { translate: "0 0", scale: "1" },
          { translate: "0 -46px", scale: "1.12", offset: 0.35, easing: "ease-in" },
          { translate: "0 0", scale: "1.06 0.92", offset: 0.68, easing: "ease-out" },
          { translate: "0 -12px", scale: "1", offset: 0.82, easing: "ease-in" },
          { translate: "0 0", scale: "1" },
        ],
        { duration: ROLL_MS, easing: "ease-out" }
      )
    }
    if (!reduced) timers.current.spin = window.setInterval(() => setFace(random()), 70)
    timers.current.land = window.setTimeout(
      () => {
        window.clearInterval(timers.current.spin)
        playSfx(result === 20 ? "crit" : result === 1 ? "fumble" : "land", drawing.current)
        if (result === 20) playFx("burst", drawing.current, { color: "gold", amount: 1.6 })
        else if (result === 1) shake(drawing.current, 9)
        else playFx("puff", drawing.current, { amount: 0.6 })
        setFace(result)
        setLanded(result)
        setRolling(false)
        onRoll?.(result)
      },
      reduced ? 0 : ROLL_MS
    )
  }

  const crit = landed === 20
  const fumble = landed === 1

  return (
    <button
      type="button"
      data-slot="fantasy-d20"
      data-state={rolling ? "rolling" : crit ? "crit" : fumble ? "fumble" : "idle"}
      aria-label={label}
      aria-disabled={rolling || undefined}
      disabled={disabled}
      onClick={roll}
      className={cn(
        "relative inline-block size-32 cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <svg
        ref={drawing}
        aria-hidden
        viewBox="0 0 120 120"
        className={cn(
          "size-full overflow-visible drop-shadow-[0_8px_6px_rgb(0_0_0/0.35)] transition-transform ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none",
          crit ? "fill-gold" : fumble ? "fill-vermilion" : "fill-verdigris"
        )}
        style={{ transform: `rotate(${turns * 720}deg)`, transitionDuration: `${ROLL_MS}ms` }}
      >
        <path d="M60 4l48.5 28v56L60 116 11.5 88V32z" />
        {facets.map(([points, shade]) => (
          <polygon
            key={points}
            points={points}
            fill={shade >= 0 ? "#fff" : "#000"}
            fillOpacity={Math.abs(shade)}
            stroke="rgb(8 16 18 / 0.55)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        ))}
        <text
          x="60"
          y="70"
          textAnchor="middle"
          className={cn("font-display text-[30px] font-bold", crit ? "fill-ink" : "fill-white")}
        >
          {face}
        </text>
      </svg>
      <span role="status" className="sr-only">
        {landed}
      </span>
    </button>
  )
}

export { D20 }
