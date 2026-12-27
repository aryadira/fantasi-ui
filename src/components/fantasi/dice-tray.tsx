import * as React from "react"

import { playFx, prefersReducedMotion, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"
import { Button } from "@/components/fantasi/button"

type Die = "d4" | "d6" | "d8" | "d10" | "d12" | "d20"
type Rolled = { die: Die; value: number }
type Facet = [points: string, shade: number]

const spoke = (step: number, radius: number) => {
  const angle = ((step * 36 - 90) * Math.PI) / 180
  return `${(60 + Math.cos(angle) * radius).toFixed(1)},${(60 + Math.sin(angle) * radius).toFixed(1)}`
}

/** Faces of each solid, lit from the upper left, and where its number goes. */
const solids: Record<Die, { color: string; at: [number, number]; facets: Facet[] }> = {
  d4: { color: "verdigris", at: [54, 92], facets: [["60,8 10,96 90,110", 0.1], ["60,8 90,110 112,82", -0.3]] },
  d6: { color: "vermilion", at: [50, 84], facets: [["14,36 36,14 106,14 84,36", 0.32], ["14,36 84,36 84,108 14,108", 0.05], ["84,36 106,14 106,86 84,108", -0.3]] },
  d8: { color: "lapis", at: [60, 74], facets: [["60,4 106,86 14,86", 0.08], ["60,4 14,86 10,38", 0.3], ["60,4 106,86 110,38", -0.2], ["14,86 106,86 60,116", -0.32]] },
  d10: { color: "amethyst", at: [60, 66], facets: [["60,4 92,66 60,84 28,66", 0.08], ["60,4 28,66 8,72 8,50", 0.3], ["60,4 92,66 112,72 112,50", -0.16], ["28,66 60,84 60,116 8,72", -0.14], ["92,66 60,84 60,116 112,72", -0.34]] },
  d12: {
    color: "gold",
    at: [60, 71],
    facets: [
      [[0, 2, 4, 6, 8].map((k) => spoke(k, 33)).join(" "), 0.18],
      ...[-0.05, -0.28, -0.34, -0.12, 0.34].map((shade, k): Facet => [[spoke(k * 2, 33), spoke(k * 2, 57), spoke(k * 2 + 1, 57), spoke(k * 2 + 2, 57), spoke(k * 2 + 2, 33)].join(" "), shade]),
    ],
  },
  d20: {
    color: "vellum",
    at: [60, 71],
    facets: [
      ["60,4 108.5,32 60,26", 0.12], ["60,4 60,26 11.5,32", 0.3], ["11.5,32 60,26 30,78", 0.16], ["108.5,32 90,78 60,26", -0.1],
      ["11.5,32 30,78 11.5,88", 0.04], ["108.5,32 108.5,88 90,78", -0.22], ["11.5,88 30,78 60,116", -0.14], ["108.5,88 60,116 90,78", -0.34],
      ["30,78 90,78 60,116", -0.2], ["60,26 30,78 90,78", 0.06],
    ],
  },
}
const kinds = Object.keys(solids) as Die[]
const sides = (die: Die) => Number(die.slice(1))
const random = (die: Die) => Math.floor(Math.random() * sides(die)) + 1

function Solid({ die, children, className, ...props }: React.ComponentProps<"svg"> & { die: Die }) {
  const { color, at, facets } = solids[die]
  const dark = color === "gold" || color === "vellum"
  return (
    <svg aria-hidden viewBox="0 0 120 120" className={cn("overflow-visible", className)} {...props}>
      {facets.map(([points, shade]) => (
        <g key={points} strokeLinejoin="round">
          <polygon points={points} fill={`var(--${color})`} />
          <polygon points={points} fill={shade > 0 ? "#fff" : "#000"} fillOpacity={Math.abs(shade)} stroke={`color-mix(in oklab, var(--${color}) 45%, ${dark ? "black" : "white"})`} strokeWidth="1.5" />
        </g>
      ))}
      {children === undefined ? null : (
        <text x={at[0]} y={at[1]} textAnchor="middle" className={cn("font-display text-[34px] font-bold", dark ? "fill-ink" : "fill-white")}>
          {children}
        </text>
      )}
    </svg>
  )
}

/** A velvet-lined tray for a handful of dice, and the sum of them. */
function DiceTray({
  defaultValue = ["d20", "d6", "d6"],
  max = 8,
  onRoll,
  labels,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  /** Dice in the tray at the start. */
  defaultValue?: Die[]
  max?: number
  onRoll?: (dice: Rolled[], total: number) => void
  labels?: Partial<{ roll: string; clear: string; total: string; empty: string; add: (die: Die) => string; remove: (die: Die) => string }>
}) {
  const text = { roll: "Roll", clear: "Clear", total: "Total", empty: "Pick some dice", add: (die: Die) => `Add a ${die}`, remove: (die: Die) => `Remove ${die}`, ...labels }
  const [dice, setDice] = React.useState(() => defaultValue.map((die, key): Rolled & { key: number } => ({ die, value: sides(die), key })))
  const [rolling, setRolling] = React.useState(false)
  const [total, setTotal] = React.useState<number | null>(null)
  const nextKey = React.useRef(defaultValue.length)
  const tray = React.useRef<HTMLDivElement>(null)
  const timers = React.useRef<number[]>([])
  React.useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), [])

  function add(die: Die, element: Element) {
    if (rolling) return
    if (dice.length >= max) {
      playSfx("denied", element)
      return shake(tray.current, 3)
    }
    playSfx("drop", element)
    setTotal(null)
    setDice([...dice, { die, value: sides(die), key: nextKey.current++ }])
  }

  function remove(key: number, element: Element) {
    if (rolling) return
    playSfx("tick", element)
    setTotal(null)
    setDice(dice.filter((entry) => entry.key !== key))
  }

  function roll() {
    if (rolling || dice.length === 0) return
    const result = dice.map((entry) => ({ ...entry, value: random(entry.die) }))
    const sum = result.reduce((all, { value }) => all + value, 0)
    const reduced = prefersReducedMotion()
    const land = () => {
      window.clearInterval(spin)
      setDice(result)
      setTotal(sum)
      setRolling(false)
      const best = result.every(({ die, value }) => value === sides(die))
      playSfx(best ? "crit" : "land", tray.current)
      playFx(best ? "fanfare" : "puff", tray.current, { color: best ? "gold" : undefined, amount: 0.6 })
      onRoll?.(result.map(({ die, value }) => ({ die, value })), sum)
    }
    setTotal(null)
    setRolling(true)
    let spin = 0
    if (reduced) return land()
    playSfx("roll", tray.current)
    spin = window.setInterval(() => setDice((now) => now.map((entry) => ({ ...entry, value: random(entry.die) }))), 80)
    tray.current?.querySelectorAll("[data-die]").forEach((node, i) => {
      const x = 90 + Math.random() * 60
      const y = (Math.random() - 0.5) * 60
      node.animate(
        [
          { translate: `${-x}px ${y - 40}px`, rotate: "-540deg", scale: 1.25 },
          { translate: `${x * 0.25}px ${-y * 0.4}px`, rotate: "60deg", scale: 1, offset: 0.65, easing: "ease-out" },
          { translate: "0 0", rotate: "0deg" },
        ],
        { duration: 720 + i * 30, easing: "cubic-bezier(.3,.6,.4,1)" }
      )
    })
    timers.current = [spin, window.setTimeout(land, 760 + dice.length * 30)]
  }

  return (
    <div data-slot="fantasi-dice-tray" className={cn("w-full max-w-md", className)} {...props}>
      <div ref={tray} className="relative isolate grid min-h-48 place-items-center rounded-[96px] border border-metal p-1.5 shadow-[0_10px_24px_rgb(0_0_0/0.28)]">
        <span aria-hidden className="absolute inset-0 -z-20 rounded-[inherit] bg-metal/25" />
        <span aria-hidden className="absolute inset-1.5 -z-10 rounded-[90px] border border-metal/70 bg-[radial-gradient(ellipse_at_50%_20%,color-mix(in_oklab,var(--verdigris)_70%,var(--ink)),color-mix(in_oklab,var(--verdigris)_35%,black))] shadow-[inset_0_8px_20px_rgb(0_0_0/0.5)]" />
        {[0, 1].map((side) => (
          <span key={side} aria-hidden className={cn("realm-pip absolute top-1/2 size-5 -translate-y-1/2 bg-metal", side ? "-right-2.5" : "-left-2.5")} />
        ))}
        <ul className="flex flex-wrap items-center justify-center gap-2 px-9 py-5">
          {dice.map(({ die, value, key }) => (
            <li key={key} data-die>
              <button type="button" aria-label={`${text.remove(die)} (${value})`} onClick={(event) => remove(key, event.currentTarget)} className="block cursor-pointer rounded-full outline-none transition-[scale] duration-150 hover:scale-108 focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none">
                <Solid die={die} className="size-15 drop-shadow-[0_5px_4px_rgb(0_0_0/0.45)]">{value}</Solid>
              </button>
            </li>
          ))}
          {dice.length === 0 ? <li className="text-lg text-white">{text.empty}</li> : null}
        </ul>
      </div>
      <p role="status" className="mt-3 flex h-11 items-baseline justify-center gap-2.5">
        <span className="text-lg text-muted-foreground">{text.total}</span>
        <span className="font-display text-4xl font-bold leading-none tabular-nums">{total ?? "–"}</span>
      </p>
      <div className="mt-1 flex justify-center gap-1.5">
        {kinds.map((die) => (
          <button key={die} type="button" aria-label={text.add(die)} onClick={(event) => add(die, event.currentTarget)} className="grid cursor-pointer justify-items-center gap-1 rounded-lg px-1 py-1.5 text-sm font-semibold leading-none outline-none transition-[translate] duration-150 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none">
            <Solid die={die} className="size-9" />
            {die}
          </button>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-2">
        <Button sfx={false} onClick={roll} aria-disabled={rolling || dice.length === 0 || undefined}>{text.roll}</Button>
        <Button variant="outline" onClick={() => { if (!rolling) { setDice([]); setTotal(null) } }}>{text.clear}</Button>
      </div>
    </div>
  )
}

export { DiceTray, type Die, type Rolled }
