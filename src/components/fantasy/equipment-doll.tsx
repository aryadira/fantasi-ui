import * as React from "react"

import { Glyph, type GlyphName } from "@/components/fantasy/glyph"
import { rarityPigment, type Rarity } from "@/components/fantasy/rarity-badge"
import { playFx, pop } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

type EquipmentSlot = "head" | "weapon" | "ring" | "relic" | "body" | "shield" | "cloak" | "feet"
type EquipmentItem = { name: string; icon: React.ReactNode; rarity?: Rarity }
type Equipment = Partial<Record<EquipmentSlot, EquipmentItem | null>>

const left: EquipmentSlot[] = ["head", "weapon", "ring", "relic"]
const right: EquipmentSlot[] = ["cloak", "body", "shield", "feet"]
const ghosts: Record<EquipmentSlot, GlyphName> = {
  head: "helm", weapon: "sword", ring: "ring", relic: "gem", cloak: "wing", body: "armor", shield: "shield", feet: "boots",
}
const defaultLabels: Record<EquipmentSlot | "empty", string> = {
  head: "Head", weapon: "Weapon", ring: "Ring", relic: "Relic", cloak: "Cloak", body: "Body", shield: "Shield", feet: "Feet", empty: "empty",
}
// Where the thread from each slot meets the figure.
const anchors: Record<EquipmentSlot, [number, number]> = {
  head: [90, 34], weapon: [58, 120], ring: [66, 148], relic: [97, 84], cloak: [126, 90], body: [110, 104], shield: [142, 146], feet: [114, 246],
}

/** A hero who visibly wears what is in the slots. Pass `figure` to show something else in the middle. */
function EquipmentDoll({
  label,
  equipment,
  value: valueProp,
  defaultValue,
  onValueChange,
  labels,
  figure: center,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  label: string
  equipment: Equipment
  /** The selected slot. */
  value?: EquipmentSlot
  defaultValue?: EquipmentSlot
  onValueChange?: (slot: EquipmentSlot) => void
  labels?: Partial<typeof defaultLabels>
  /** Replaces the drawn hero, for example with an emblem or your own picture. */
  figure?: React.ReactNode
}) {
  const names = { ...defaultLabels, ...labels }
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp ?? inner
  const figure = React.useRef<SVGSVGElement>(null)
  const worn = Object.entries(equipment).map(([slot, item]) => slot + (item?.name ?? "")).join()
  const before = React.useRef(worn)

  React.useEffect(() => {
    if (before.current === worn) return
    before.current = worn
    playFx("motes", figure.current)
    pop(figure.current, 0.03)
  }, [worn])

  const color = (slot: EquipmentSlot) => {
    const item = equipment[slot]
    return item ? `var(--${rarityPigment[item.rarity ?? "common"]})` : undefined
  }

  const column = (slots: EquipmentSlot[]) => (
    <div className="relative flex flex-col justify-between gap-3">
      {slots.map((slot) => {
        const item = equipment[slot]
        return (
          <button
            key={slot}
            type="button"
            aria-label={`${names[slot]}: ${item?.name ?? names.empty}`}
            aria-pressed={value === slot}
            onClick={(event) => {
              playSfx(item ? "pickup" : "tick", event.currentTarget)
              pop(event.currentTarget, 0.08)
              setInner(slot)
              onValueChange?.(slot)
            }}
            style={{ "--pigment": color(slot) ?? "var(--border)" } as React.CSSProperties}
            className="group flex cursor-pointer flex-col items-center gap-1.5 text-(--pigment) outline-none"
          >
            <span
              className={cn(
                "relative grid size-14 place-items-center rounded-full border border-metal shadow-[inset_0_0_0_3px_var(--card),0_4px_10px_rgb(0_0_0/0.22)] transition-[scale,box-shadow] duration-200 ease-out group-hover:scale-105 group-focus-visible:ring-3 group-focus-visible:ring-ring group-aria-pressed:shadow-[inset_0_0_0_3px_var(--card),0_0_0_2px_var(--gold),0_0_18px_color-mix(in_oklab,var(--gold)_65%,transparent)] motion-reduce:transition-none sm:size-16 [&_svg]:size-8 sm:[&_svg]:size-9",
                item
                  ? "bg-[linear-gradient(145deg,color-mix(in_oklab,var(--pigment)_26%,var(--ink)),color-mix(in_oklab,var(--pigment)_62%,var(--ink)))]"
                  : "border-dashed bg-muted"
              )}
            >
              {item ? item.icon : <Glyph name={ghosts[slot]} className="text-muted-foreground opacity-35 grayscale" />}
            </span>
            <span aria-hidden className="text-sm font-semibold leading-none text-foreground">{names[slot]}</span>
          </button>
        )
      })}
    </div>
  )

  return (
    <div
      role="group"
      aria-label={label}
      data-slot="fantasy-equipment-doll"
      className={cn("relative isolate flex w-full max-w-md justify-between", className)}
      {...props}
    >
      <svg ref={figure} aria-hidden viewBox="0 0 200 290" className="absolute inset-x-[15%] top-0 -z-10 h-full w-[70%] overflow-visible" strokeLinejoin="round" strokeLinecap="round">
        <g fill="none" stroke="var(--metal)">
          <circle cx="100" cy="128" r="84" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="100" cy="128" r="78" strokeWidth="1.5" strokeOpacity="0.5" strokeDasharray="0.500 5" />
          {center ? null : (
            <>
              <ellipse cx="100" cy="266" rx="62" ry="12" strokeWidth="1" fill="var(--card)" />
              <ellipse cx="100" cy="264" rx="48" ry="8" strokeWidth="0.6" fill="color-mix(in oklab, var(--gold) 28%, var(--card))" />
            </>
          )}
        </g>
        {[...left, ...right].map((slot, i) => {
          const [x, y] = center ? [i < 4 ? 40 : 160, 92 + (i % 4) * 24] : anchors[slot]
          const start = i < 4 ? `-14 ${30 + i * 73}` : `214 ${30 + (i - 4) * 73}`
          const on = value === slot
          return (
            <g key={slot} opacity={on ? 1 : 0.4}>
              <path d={`M${start}L${x} ${y}`} stroke={on ? "var(--gold)" : "var(--metal)"} strokeWidth={on ? 1.6 : 0.7} />
            </g>
          )
        })}
        {center ? null : <g stroke="var(--ink)" strokeWidth="1.3">
          {equipment.cloak ? (
            <g fill={color("cloak")}>
              <path d="M82 66C64 104 54 170 44 236c16-2 24 8 38 4s20 8 36 0 24 4 38 0C148 172 136 106 118 66Z" />
              <path d="M118 66c18 40 30 106 38 170-14 4-22-4-38 0ZM74 110L60 236M128 110l12 126" fill="#000" fillOpacity="0.2" stroke="none" />
            </g>
          ) : null}
          <path d="M86 28c-6 14-8 34-14 48 10 2 14-4 16-12h24c2 8 6 14 16 12-6-14-8-34-14-48Z" fill="var(--wood)" />
          <g fill="color-mix(in oklab, var(--vellum) 80%, var(--vermilion))">
            <path d="M94 54h12v14H94Z" />
            <path d="M84 72c-7 3-10 10-12 22l-8 50c-1 6 6 7 8 2l14-44ZM116 72c7 3 10 10 12 22l8 50c1 6-6 7-8 2l-14-44Z" />
            <path d="M100 20c10 0 16 8 15 19-1 10-7 18-15 18s-14-8-15-18c-1-11 5-19 15-19Z" />
          </g>
          <path d="M84 146h32l1 60-4 48h-9l-3-50-1-24-1 24-3 50h-9l-4-48Z" fill="color-mix(in oklab, var(--ink) 80%, var(--muted-foreground))" />
          <path d="M84 70c10 5 22 5 32 0l6 26-6 22 10 44c-16 7-36 7-52 0l10-44-6-22Z" fill="var(--vellum)" />
          <path d="M100 74v90M84 118c10 4 22 4 32 0" fill="none" stroke="var(--metal-ink)" strokeWidth="0.9" />
          <path d="M84 40C80 20 90 12 100 12s20 8 16 28c-2-8-6-12-10-14-6 6-14 6-18 4-2 3-3 6-4 10Z" fill="var(--wood)" />
          <path d="M90 41c2-1.500 4-1.500 6 0M104 41c2-1.500 4-1.500 6 0M97 50c2 1.200 4 1.200 6 0" fill="none" strokeWidth="1.6" />
          {equipment.body ? (
            <g fill={color("body")}>
              <path d="M82 68c11 6 25 6 36 0l7 27-7 21 3 14c-13 6-29 6-42 0l3-14-7-21Z" />
              <path d="M100 73c7 0 12-2 18-5l7 27-7 21 3 14c-6 3-14 4.500-21 4.500Z" fill="#000" fillOpacity="0.2" stroke="none" />
              <path d="M88 88c8 5 16 5 24 0M83 116c11 5 23 5 34 0M100 74v60" fill="none" strokeOpacity="0.5" />
              <path d="M70 80c2-11 10-14 16-10-1 9-6 14-16 16ZM130 80c-2-11-10-14-16-10 1 9 6 14 16 16Z" />
            </g>
          ) : null}
          {equipment.head ? (
            <g fill={color("head")}>
              <path d="M82 36C80 16 90 6 100 6s20 10 18 30l-6-6c-8 3-16 3-24 0Z" />
              <path d="M100 6c10 0 20 10 18 30l-6-6c-4 1.500-8 2.200-12 2.200Z" fill="#000" fillOpacity="0.2" stroke="none" />
              <path d="M82 28C72 24 68 14 70 4c6 6 14 10 16 16ZM118 28c10-4 14-14 12-24-6 6-14 10-16 16Z" fill="var(--vellum)" />
              <path d="M100 16l4 6-4 8-4-8Z" fill="var(--vermilion)" />
            </g>
          ) : null}
          {equipment.feet ? (
            <g fill={color("feet")}>
              <path d="M85 214h14l-2 42c-1 5-14 6-18 3 0-5 5-6 6-11ZM101 214h14l0 34c1 5 6 6 6 11-4 3-17 2-18-3Z" />
              <path d="M85 222h14M101 222h14" fill="none" />
            </g>
          ) : null}
          {equipment.relic ? (
            <g>
              <path d="M90 68l10 14 10-14" fill="none" stroke="var(--metal)" strokeWidth="1.8" />
              <circle cx="100" cy="88" r="11" fill={color("relic")} fillOpacity="0.35" stroke="none" className="animate-fantasy-glow motion-reduce:animate-none" />
              <path d="M100 80l5 7-5 9-5-9Z" fill={color("relic")} />
            </g>
          ) : null}
          {equipment.weapon ? (
            <g transform="rotate(-14 66 146)">
              <path d="M66 40l4 10v86h-8V50Z" fill={color("weapon")} />
              <path d="M66 40l4 10v86h-4Z" fill="#fff" fillOpacity="0.45" stroke="none" />
              <path d="M54 134c8 4 16 4 24 0l-3 7c-6 2-12 2-18 0Z" fill="var(--metal)" />
              <path d="M64 141h4v18h-4Z" fill="var(--ink)" />
              <path d="M66 157l4 5-4 5-4-5Z" fill="var(--metal)" />
            </g>
          ) : null}
          {equipment.shield ? (
            <g>
              <path d="M140 114c8 6 16 6 24 6 0 28-6 46-24 58-18-12-24-30-24-58 8 0 16 0 24-6Z" fill={color("shield")} />
              <path d="M140 114c8 6 16 6 24 6 0 28-6 46-24 58Z" fill="#000" fillOpacity="0.2" stroke="none" />
              <path d="M140 122c6 4 11 5 17 5-1 20-6 33-17 42-11-9-16-22-17-42 6 0 11-1 17-5Z" fill="none" stroke="var(--metal)" strokeWidth="1.5" />
              <path d="M140 132c1 8 3 10 9 11-6 1-8 3-9 13-1-10-3-12-9-13 6-1 8-3 9-11Z" fill="var(--metal)" />
            </g>
          ) : null}
          {equipment.ring ? <circle cx="67" cy="147" r="3" fill="none" stroke={color("ring")} strokeWidth="2.4" /> : null}
        </g>}
      </svg>
      {center ? <div className="pointer-events-none absolute left-1/2 top-[44%] -z-10 -translate-1/2">{center}</div> : null}
      {column(left)}
      {column(right)}
    </div>
  )
}

export { EquipmentDoll, type Equipment, type EquipmentItem, type EquipmentSlot }
