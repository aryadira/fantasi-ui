import * as React from "react"

import { playFx, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"
import { Glyph, type GlyphName } from "@/components/fantasy/glyph"

type Attribute = {
  id: string
  name: string
  glyph?: GlyphName
  tone?: "vermilion" | "verdigris" | "lapis" | "amethyst" | "gold"
}

/** Jewel beads on fine rods. Spending a point slides one across. */
function AttributePoints({
  attributes,
  value: valueProp,
  defaultValue,
  points: pointsProp,
  defaultPoints = 5,
  max = 10,
  onValueChange,
  pointsLabel = "Points left",
  raiseLabel = (name) => `Raise ${name}`,
  lowerLabel = (name) => `Lower ${name}`,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  attributes: Attribute[]
  value?: Record<string, number>
  /** Starting levels. Points can't be taken below them. */
  defaultValue?: Record<string, number>
  /** Points left to spend. */
  points?: number
  defaultPoints?: number
  max?: number
  onValueChange?: (value: Record<string, number>, pointsLeft: number) => void
  pointsLabel?: string
  raiseLabel?: (name: string) => string
  lowerLabel?: (name: string) => string
}) {
  const [innerValue, setInnerValue] = React.useState(defaultValue ?? {})
  const [innerPoints, setInnerPoints] = React.useState(defaultPoints)
  const [floor] = React.useState(defaultValue ?? valueProp ?? {})
  const purse = React.useRef<HTMLParagraphElement>(null)
  const value = valueProp ?? innerValue
  const points = pointsProp ?? innerPoints

  function change(attribute: Attribute, step: 1 | -1, button: Element) {
    const level = value[attribute.id] ?? 0
    const blocked = step > 0 ? level >= max || points < 1 : level <= (floor[attribute.id] ?? 0)
    if (blocked) {
      playSfx("denied", button)
      shake(step > 0 && points < 1 ? purse.current : button, 4)
      return
    }
    playSfx(step > 0 ? "choose" : "tick", button)
    if (step > 0) playFx("sparks", button.parentElement?.querySelector(`[data-bead="${level}"]`), { color: attribute.tone ?? "lapis", amount: 0.5 })
    const next = { ...value, [attribute.id]: level + step }
    setInnerValue(next)
    setInnerPoints(points - step)
    onValueChange?.(next, points - step)
  }

  const button =
    "grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-metal/70 bg-card text-metal-ink outline-none transition-[background-color,color,scale] duration-150 hover:bg-button hover:text-button-ink active:scale-90 focus-visible:ring-2 focus-visible:ring-ring aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:bg-card aria-disabled:hover:text-metal-ink motion-reduce:transition-none"

  return (
    <div data-slot="fantasy-attribute-points" className={cn("w-full max-w-md", className)} {...props}>
      <p ref={purse} role="status" className="mb-4 flex items-center justify-center gap-2.5 text-lg">
        <span aria-hidden className="h-px flex-1 bg-linear-to-l from-metal-ink to-transparent" />
        {pointsLabel}
        <span className="relative grid size-11 place-items-center">
          <span aria-hidden className={cn("absolute inset-0 rotate-45 rounded-[22%] border border-metal transition-colors duration-300", points > 0 ? "bg-button" : "bg-card")} />
          <span className={cn("relative font-display text-2xl font-bold leading-none tabular-nums", points > 0 && "text-button-ink")}>{points}</span>
        </span>
        <span aria-hidden className="h-px flex-1 bg-linear-to-r from-metal-ink to-transparent" />
      </p>
      <ul className="grid gap-3">
        {attributes.map((attribute) => {
          const { id, name, glyph, tone = "lapis" } = attribute
          const level = value[id] ?? 0
          const base = floor[id] ?? 0
          return (
            <li key={id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3">
              <span className="col-span-3 flex items-baseline justify-between px-12">
                <span className="flex items-center gap-1.5 font-semibold">
                  {glyph ? <Glyph name={glyph} className="size-4.5 text-metal-ink" /> : null}
                  {name}
                </span>
                <output className="font-display text-xl font-bold leading-none tabular-nums">
                  {level}
                  <span className="sr-only"> / {max}</span>
                </output>
              </span>
              <button type="button" aria-label={lowerLabel(name)} aria-disabled={level <= base || undefined} onClick={(event) => change(attribute, -1, event.currentTarget)} className={button}>
                <svg aria-hidden viewBox="0 0 16 16" className="size-4"><path d="M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              </button>
              <span aria-hidden className="relative block h-9">
                <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-metal" />
                  {Array.from({ length: max }, (_, i) => {
                    const spent = i < level
                    return (
                      <span
                        key={i}
                        data-bead={i}
                        className="absolute top-1/2 block -translate-y-1/2 transition-[left] duration-300 ease-[cubic-bezier(.3,1.4,.5,1)] motion-reduce:transition-none"
                        // Free beads wait at the far end, one gap away.
                        style={{ width: `${100 / (max + 1.3)}%`, left: `${((i + (spent ? 0 : 1.3)) * 100) / (max + 1.3)}%` }}
                      >
                        <svg viewBox="0 0 20 28" className="block h-auto max-h-8 w-full overflow-visible">
                          <path d="M10 1l9 13-9 13L1 14Z" fill={spent ? `var(--${tone})` : "var(--muted)"} stroke={spent ? "color-mix(in oklab, var(--metal) 70%, white)" : "var(--input)"} strokeWidth="1.2" strokeLinejoin="round" className="transition-[fill,stroke] duration-300" />
                          <path d="M10 1L1 14h9Z" fill="white" fillOpacity={spent ? 0.45 : 0.15} />
                          <path d="M10 27l9-13h-9Z" fill="black" fillOpacity="0.25" />
                        </svg>
                      </span>
                    )
                  })}
              </span>
              <button type="button" aria-label={raiseLabel(name)} aria-disabled={level >= max || points < 1 || undefined} onClick={(event) => change(attribute, 1, event.currentTarget)} className={button}>
                <svg aria-hidden viewBox="0 0 16 16" className="size-4"><path d="M3 8h10M8 3v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export { AttributePoints, type Attribute }
