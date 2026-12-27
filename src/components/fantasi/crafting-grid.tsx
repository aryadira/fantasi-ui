import * as React from "react"

import { playFx, pop, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

type CraftingIngredient = { id: string; name: string; icon: React.ReactNode; className?: string }
type CraftingRecipe = {
  /** Nine ingredient ids, row by row. The shape may sit anywhere on the grid. */
  pattern: (string | null)[]
  result: { id: string; name: string; icon: React.ReactNode; className?: string }
}
type Cells = (string | null)[]

const defaultMessages = {
  tray: "Ingredients",
  grid: "Forge circle",
  slot: (index: number, name?: string) => `Slot ${index}: ${name ?? "empty"}`,
  craft: "Forge",
  empty: "No recipe yet",
  crafted: (name: string) => `Forged ${name}`,
}

/** Slides the shape to the top left so position does not matter. */
function normalize(cells: Cells) {
  const used = cells.flatMap((id, i) => (id ? [i] : []))
  if (!used.length) return ""
  const top = Math.min(...used.map((i) => Math.floor(i / 3)))
  const left = Math.min(...used.map((i) => i % 3))
  return used.map((i) => `${Math.floor(i / 3) - top}${(i % 3) - left}${cells[i]}`).join()
}

/** Nine sockets on a forge circle. The right shape calls up a result. */
function CraftingGrid({
  ingredients,
  recipes,
  onCraft,
  messages,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  ingredients: CraftingIngredient[]
  recipes: CraftingRecipe[]
  onCraft?: (result: CraftingRecipe["result"]) => void
  messages?: Partial<typeof defaultMessages>
}) {
  const text = { ...defaultMessages, ...messages }
  const [cells, setCells] = React.useState<Cells>(() => Array(9).fill(null))
  const [held, setHeld] = React.useState(ingredients[0]?.id)
  const [crafted, setCrafted] = React.useState("")
  const orb = React.useRef<HTMLSpanElement>(null)
  const byId = (id: string | null) => ingredients.find((item) => item.id === id)
  const shape = normalize(cells)
  const match = shape ? recipes.find((recipe) => normalize(recipe.pattern) === shape) : undefined

  function place(index: number, id: string | null, element: Element) {
    playSfx(id ? "drop" : "pickup", element)
    if (id) playFx("ring", element, { color: "gold" })
    pop(element, 0.08)
    setCrafted("")
    setCells((current) => current.map((cell, i) => (i === index ? id : cell)))
  }

  function craft(element: Element) {
    if (!match) {
      playSfx("denied", element)
      return shake(element)
    }
    playSfx("crit", element)
    playFx("sparks", orb.current, { color: "gold" })
    playFx("burst", orb.current, { amount: 1.4 })
    pop(orb.current)
    setCrafted(text.crafted(match.result.name))
    setCells(Array(9).fill(null))
    onCraft?.(match.result)
  }

  return (
    <div data-slot="fantasi-crafting-grid" className={cn("w-full max-w-sm", className)} {...props}>
      <div className="relative mx-auto grid aspect-square w-full max-w-80 place-items-center">
        <svg aria-hidden viewBox="-100 -100 200 200" className="absolute inset-0 size-full overflow-visible" fill="none" stroke="var(--metal)">
          <circle r="97" fill="var(--card)" fillOpacity="0.92" strokeWidth="1.4" />
          <circle r="92" strokeWidth="0.5" />
          <g className="origin-[0_0] animate-fantasi-turn motion-reduce:animate-none">
            <circle r="87" strokeWidth="2.2" strokeDasharray="0.500 5" strokeOpacity="0.8" />
            {[0, 90, 180, 270].map((angle) => (
              <path key={angle} transform={`rotate(${angle})`} d="M0-94C.5-89 2-87.500 7-87 2-86.500.5-85 0-80-.5-85-2-86.500-7-87-2-87.500-.5-89 0-94Z" fill="var(--metal)" stroke="none" />
            ))}
          </g>
          <path d="M0-80L80 0 0 80-80 0Z" strokeWidth="0.5" strokeOpacity="0.6" />
          <circle r="66" strokeWidth="0.4" strokeOpacity="0.6" />
        </svg>
        <div role="group" aria-label={text.grid} className="relative grid grid-cols-3 gap-2">
          {cells.map((id, i) => {
            const item = byId(id)
            return (
              <button
                key={i}
                type="button"
                aria-label={text.slot(i + 1, item?.name)}
                onClick={(event) => place(i, id ? null : (held ?? null), event.currentTarget)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault()
                  const dropped = event.dataTransfer.getData("text/plain")
                  if (byId(dropped)) place(i, dropped, event.currentTarget)
                }}
                className={cn(
                  "mat-pit grid size-14 cursor-pointer place-items-center rounded-full border bg-muted outline-none transition-[border-color] hover:border-gold focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-9",
                  item ? "border-gold bg-[radial-gradient(color-mix(in_oklab,var(--gold)_45%,var(--muted)),var(--muted)_80%)]" : "border-border",
                  item?.className
                )}
              >
                {item ? <span className="animate-fantasi-arrive motion-reduce:animate-none">{item.icon}</span> : null}
              </button>
            )
          })}
        </div>
      </div>
      <button
        type="button"
        aria-disabled={!match}
        onClick={(event) => craft(event.currentTarget)}
        className="group relative z-10 mx-auto -mt-7 flex cursor-pointer items-center outline-none aria-disabled:cursor-default"
      >
        <span
          ref={orb}
          className={cn(
            "z-10 grid size-18 shrink-0 place-items-center rounded-full border-2 border-metal bg-popover transition-shadow duration-300 group-focus-visible:ring-3 group-focus-visible:ring-ring [&_svg]:size-11",
            match && "bg-[linear-gradient(145deg,color-mix(in_oklab,var(--gold)_35%,var(--ink)),var(--gold))] shadow-[0_0_24px_var(--gold)]",
            match?.result.className
          )}
        >
          {match ? (
            <span key={match.result.id} className="animate-fantasi-arrive motion-reduce:animate-none">{match.result.icon}</span>
          ) : (
            <span className="realm-pip size-6 bg-border" />
          )}
        </span>
        <span
          className={cn(
            "notch -ml-5 py-1.5 pl-8 pr-6 text-left font-semibold leading-tight [--edge-w:1px] [--edge:var(--metal)] [--notch:7px] group-focus-visible:[--edge:var(--ring)]",
            match ? "notch-metal text-button-ink [--fill:var(--button)] group-hover:brightness-105" : "text-muted-foreground [--fill:var(--card)]"
          )}
        >
          {match ? `${text.craft} ${match.result.name}` : text.empty}
        </span>
      </button>
      <div role="group" aria-label={text.tray} className="mt-6 flex flex-wrap justify-center gap-3">
        {ingredients.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={held === item.id}
            draggable
            onDragStart={(event) => {
              event.dataTransfer.setData("text/plain", item.id)
              setHeld(item.id)
            }}
            onClick={(event) => {
              playSfx("pickup", event.currentTarget)
              pop(event.currentTarget, 0.08)
              setHeld(item.id)
            }}
            className={cn("group flex w-16 cursor-grab flex-col items-center text-sm font-semibold leading-tight outline-none", item.className)}
          >
            <span className="grid size-14 place-items-center rounded-full border border-metal bg-[linear-gradient(145deg,var(--secondary),var(--popover))] shadow-[0_4px_8px_rgb(0_0_0/0.2)] transition-[translate,box-shadow] duration-200 ease-out group-hover:-translate-y-1 group-focus-visible:ring-3 group-focus-visible:ring-ring group-aria-pressed:-translate-y-1.5 group-aria-pressed:border-2 group-aria-pressed:border-gold group-aria-pressed:shadow-[0_0_16px_color-mix(in_oklab,var(--gold)_70%,transparent)] motion-reduce:transition-none [&_svg]:size-9">
              {item.icon}
            </span>
            <span className="mt-1.5 text-foreground">{item.name}</span>
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{crafted}</p>
    </div>
  )
}

export { CraftingGrid, type CraftingIngredient, type CraftingRecipe }
