import * as React from "react"
import { Tooltip } from "radix-ui"

import { playFx, pop } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"
import { ItemCard, type ItemStat } from "@/components/fantasi/item-card"
import { rarityGems, rarityPigment, type Rarity } from "@/components/fantasi/rarity-badge"

type InventoryItem = {
  id: string
  name: string
  icon: React.ReactNode
  type?: string
  rarity?: Rarity
  rarityLabel?: string
  quantity?: number
  stats?: ItemStat[]
  description?: React.ReactNode
}

type InventorySlots = (InventoryItem | null)[]

const defaultMessages = {
  slot: (index: number, item: InventoryItem | null) =>
    item
      ? `Slot ${index}: ${item.name}${item.quantity ? `, quantity ${item.quantity}` : ""}`
      : `Slot ${index}: empty`,
  pickedUp: (item: InventoryItem) => `Picked up ${item.name}. Choose a slot.`,
  moved: (item: InventoryItem, index: number) => `Moved ${item.name} to slot ${index}.`,
  cancelled: "Move cancelled.",
}

/** Move items by dragging, by tapping two slots, or with arrows and Enter. */
function Inventory({
  label,
  slots,
  onSlotsChange,
  columns = 5,
  selected,
  onSelect,
  messages,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "onSelect"> & {
  label: string
  slots: InventorySlots
  onSlotsChange: (slots: InventorySlots) => void
  columns?: number
  /** The highlighted slot when `onSelect` is used. */
  selected?: number
  /** Turns the bag into a picker: slots select an item instead of moving it. */
  onSelect?: (index: number) => void
  messages?: Partial<typeof defaultMessages>
}) {
  const text = { ...defaultMessages, ...messages }
  const [active, setActive] = React.useState(0)
  const [held, setHeld] = React.useState<number | null>(null)
  const [over, setOver] = React.useState<number | null>(null)
  const [status, setStatus] = React.useState("")
  const buttons = React.useRef<(HTMLButtonElement | null)[]>([])

  function move(from: number, to: number) {
    const item = slots[from]
    setHeld(null)
    setOver(null)
    if (!item || from === to) return setStatus(text.cancelled)
    playSfx("drop", buttons.current[to])
    playFx("puff", buttons.current[to], { amount: 0.5 })
    pop(buttons.current[to])
    const next = [...slots]
    next[from] = slots[to]
    next[to] = item
    onSlotsChange(next)
    setStatus(text.moved(item, to + 1))
  }

  function choose(index: number) {
    const item = slots[index]
    if (onSelect) {
      if (!item) return
      playSfx("press", buttons.current[index])
      return onSelect(index)
    }
    if (held !== null) return move(held, index)
    if (!item) return
    playSfx("pickup", buttons.current[index])
    setHeld(index)
    setStatus(text.pickedUp(item))
  }

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    if (event.key === "Escape" && held !== null) {
      setHeld(null)
      setStatus(text.cancelled)
      return
    }
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns }[event.key]
    if (step === undefined) return
    event.preventDefault()
    const next = index + step
    if (next < 0 || next >= slots.length) return
    setActive(next)
    buttons.current[next]?.focus()
  }

  return (
    <Tooltip.Provider delayDuration={250}>
      <div data-slot="fantasi-inventory" className={cn("w-full", className)} {...props}>
        <div
          role="group"
          aria-label={label}
          className="grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {slots.map((item, index) => {
            const slot = (
              <button
                key={index}
                ref={(node) => {
                  buttons.current[index] = node
                }}
                type="button"
                tabIndex={index === active ? 0 : -1}
                aria-label={text.slot(index + 1, item)}
                aria-pressed={onSelect ? selected === index : held === index}
                draggable={item !== null && !onSelect}
                onFocus={() => setActive(index)}
                onClick={() => choose(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                onDragStart={(event) => {
                  event.dataTransfer.setData("text/plain", String(index))
                  event.dataTransfer.effectAllowed = "move"
                  playSfx("pickup", event.currentTarget)
                  setHeld(index)
                }}
                onDragOver={(event) => {
                  if (held === null) return
                  event.preventDefault()
                  setOver(index)
                }}
                onDrop={(event) => {
                  event.preventDefault()
                  if (held !== null) move(held, index)
                }}
                onDragEnd={() => {
                  setHeld(null)
                  setOver(null)
                }}
                style={{ "--pigment": `var(--${rarityPigment[item?.rarity ?? "common"]})` } as React.CSSProperties}
                className={cn(
                  "realm-round relative flex aspect-[5/6] flex-col overflow-hidden outline-none [--notch:4px] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  item
                    ? "cursor-grab bg-vellum text-ink shadow-[0_2px_5px_rgb(0_0_0/0.3)] transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_0_2px_var(--metal),0_6px_12px_rgb(0_0_0/0.35)] active:cursor-grabbing motion-reduce:transition-none"
                    : "mat-pit border border-border bg-muted",
                  held !== null && held !== index && "cursor-pointer hover:shadow-[0_0_0_2px_var(--metal)]",
                  onSelect && "cursor-pointer",
                  onSelect && selected === index && "shadow-[0_0_0_3px_var(--metal),0_0_16px_var(--metal)]",
                  held === index && "opacity-45",
                  over === index && held !== index && "shadow-[0_0_0_2px_var(--metal)]"
                )}
              >
                {item ? (
                  <>
                    <span
                      aria-hidden
                      className="grid w-full flex-1 place-items-center rounded-br-[34%] bg-[linear-gradient(145deg,color-mix(in_oklab,var(--pigment)_38%,var(--ink)),color-mix(in_oklab,var(--pigment)_88%,var(--ink)))] text-[color-mix(in_oklab,var(--pigment)_45%,white)] [&_svg]:size-[62%] [&_svg]:drop-shadow-[0_3px_3px_rgb(0_0_0/0.4)]"
                    >
                      {item.icon}
                    </span>
                    <span aria-hidden className="flex h-[24%] w-full items-center justify-center gap-px text-xs font-bold tabular-nums leading-none">
                      {item.quantity ??
                        Array.from({ length: rarityGems[item.rarity ?? "common"] }, (_, i) => (
                          <span key={i} className="realm-pip size-2.5 bg-[color-mix(in_oklab,var(--gold)_55%,var(--ink))]" />
                        ))}
                    </span>
                  </>
                ) : null}
              </button>
            )

            if (!item || onSelect) return slot

            return (
              <Tooltip.Root key={index} open={held === null ? undefined : false}>
                <Tooltip.Trigger asChild>{slot}</Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content side="top" sideOffset={8} collisionPadding={12} className="z-50">
                    <ItemCard
                      name={item.name}
                      type={item.type}
                      rarity={item.rarity}
                      rarityLabel={item.rarityLabel}
                      icon={item.icon}
                      stats={item.stats}
                    >
                      {item.description}
                    </ItemCard>
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            )
          })}
        </div>
        <span role="status" className="sr-only">
          {status}
        </span>
      </div>
    </Tooltip.Provider>
  )
}

export { Inventory, type InventoryItem, type InventorySlots }
