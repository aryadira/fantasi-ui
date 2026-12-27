import * as React from "react"

import { playFx, prefersReducedMotion } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"
import { Glyph, type GlyphName } from "@/components/fantasi/glyph"
import { rarityGems, rarityInk, rarityPigment, type Rarity } from "@/components/fantasi/rarity-badge"

type Loot = { id: string; name: string; glyph: GlyphName; rarity?: Rarity; quantity?: number }

function Drop({ item, index, label, onTake }: { item: Loot; index: number; label: string; onTake: () => void }) {
  const { name, glyph, rarity = "common", quantity } = item
  const thing = React.useRef<HTMLSpanElement>(null)
  const beam = React.useRef<HTMLSpanElement>(null)
  const taken = React.useRef(false)
  const gems = rarityGems[rarity]
  const pigment = `var(--${rarityPigment[rarity]})`

  React.useEffect(() => {
    if (prefersReducedMotion()) return
    const delay = index * 160
    const lean = (index % 2 ? 1 : -1) * 50
    const fall = thing.current?.animate(
      [
        { translate: `${-lean}px -170px`, rotate: `${lean * 5}deg`, opacity: 0 },
        { translate: `${-lean * 0.4}px -120px`, opacity: 1, offset: 0.2, easing: "ease-in" },
        { translate: "0 0", rotate: "0deg", scale: "1.2 0.8", offset: 0.58, easing: "ease-out" },
        { translate: "0 -24px", scale: "1", offset: 0.77, easing: "ease-in" },
        { translate: "0 0" },
      ],
      { duration: 820, delay, fill: "backwards" }
    )
    const rise = beam.current?.animate([{ scale: "0.2 0", opacity: 0 }, { scale: "1.5 1", opacity: 1, offset: 0.4 }, { scale: "1" }], {
      duration: 600, delay: delay + 480, fill: "backwards", easing: "ease-out",
    })
    const land = window.setTimeout(() => {
      playSfx(gems > 3 ? "chime" : "drop", thing.current, { auto: true })
      playFx(gems > 3 ? "ring" : "puff", thing.current, { color: rarityPigment[rarity], amount: 0.5 })
    }, delay + 480)
    return () => {
      window.clearTimeout(land)
      fall?.cancel()
      rise?.cancel()
    }
    // Falls once, when it appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function take() {
    if (taken.current) return
    taken.current = true
    playSfx("pickup", thing.current)
    playFx("motes", thing.current, { color: rarityPigment[rarity] })
    if (prefersReducedMotion() || !thing.current) return onTake()
    beam.current?.animate([{ opacity: 1 }, { opacity: 0, scale: "0 1" }], { duration: 260, fill: "forwards" })
    thing.current
      .animate([{ translate: "0 0" }, { translate: "0 -70px", scale: 0.3, opacity: 0 }], { duration: 300, easing: "ease-in", fill: "forwards" })
      .finished.then(onTake, onTake)
  }

  return (
    <li>
      <button type="button" aria-label={label} onClick={take} className="group relative flex h-64 w-24 cursor-pointer flex-col items-center justify-end outline-none">
        <span ref={beam} aria-hidden className="absolute bottom-20 left-1/2 w-14 origin-bottom -translate-x-1/2" style={{ height: `${50 + gems * 24}px` }}>
          <span className="absolute inset-0 animate-fantasi-glow blur-[3px] motion-reduce:animate-none" style={{ background: `linear-gradient(to top, color-mix(in oklab, ${pigment} 75%, transparent), transparent)`, clipPath: "polygon(22% 0, 78% 0, 100% 100%, 0 100%)", opacity: 0.35 + gems * 0.1 }} />
          <span className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2" style={{ background: `linear-gradient(to top, white, ${pigment} 40%, transparent)` }} />
        </span>
        <span aria-hidden className="absolute bottom-16 left-1/2 h-6 w-22 -translate-x-1/2 rounded-[50%] border transition-[scale] duration-200 group-hover:scale-115 motion-reduce:transition-none" style={{ borderColor: pigment, background: `radial-gradient(closest-side, color-mix(in oklab, ${pigment} 60%, transparent), transparent)` }} />
        <span ref={thing} aria-hidden className="relative mb-3 block">
          <span className="grid size-13 animate-fantasi-float place-items-center transition-[scale] duration-200 group-hover:scale-115 motion-reduce:animate-none motion-reduce:transition-none">
            <svg viewBox="0 0 52 52" className="absolute inset-0 size-full overflow-visible">
              <path d="M26 0l26 26-26 26L0 26Z" fill={`color-mix(in oklab, ${pigment} 35%, color-mix(in oklab, var(--ink) 75%, black))`} stroke="var(--metal)" strokeWidth="1.5" strokeLinejoin="round" className="group-focus-visible:stroke-ring group-focus-visible:[stroke-width:4]" />
              <path d="M26 4L48 26H4Z" fill="white" fillOpacity="0.1" />
            </svg>
            <Glyph name={glyph} className="relative size-7 text-vellum" />
          </span>
        </span>
        <span aria-hidden className="flex h-16 flex-col items-center text-center">
          <span className={cn("text-sm font-bold leading-tight", rarityInk[rarity])}>
            {name}
            {quantity && quantity > 1 ? ` ×${quantity}` : ""}
          </span>
          <span className="mt-1 flex">
            {Array.from({ length: gems }, (_, i) => (
              <span key={i} className="realm-pip size-2.5 bg-gold-ink" />
            ))}
          </span>
        </span>
      </button>
    </li>
  )
}

/** Treasure that falls, bounces and calls out with a beam of light. */
function LootDrop({
  label = "Loot",
  items,
  onTake,
  takeLabel = (name, rarity) => `Take ${name}, ${rarity}`,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label?: string
  items: Loot[]
  onTake?: (id: string) => void
  takeLabel?: (name: string, rarity: Rarity) => string
}) {
  const [taken, setTaken] = React.useState<string[]>([])

  return (
    <div data-slot="fantasi-loot-drop" className={cn("min-h-64 w-full", className)} {...props}>
      <ul aria-label={label} className="flex flex-wrap items-end justify-center gap-x-1">
        {items.map((item, index) =>
          taken.includes(item.id) ? null : (
            <Drop
              key={item.id}
              item={item}
              index={index}
              label={takeLabel(item.name, item.rarity ?? "common")}
              onTake={() => {
                setTaken((ids) => [...ids, item.id])
                onTake?.(item.id)
              }}
            />
          )
        )}
      </ul>
    </div>
  )
}

export { LootDrop, type Loot }
