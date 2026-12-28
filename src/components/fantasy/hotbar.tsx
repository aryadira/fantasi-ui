import * as React from "react"

import { playFx, pop, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"
import { Glyph, type GlyphName } from "@/components/fantasy/glyph"

type HotbarSlot = {
  id: string
  label: string
  glyph: GlyphName
  tone?: "vermilion" | "verdigris" | "lapis" | "amethyst" | "gold"
  /** Milliseconds before it can be used again. */
  cooldown?: number
  /** How many are left. At 0 the slot goes dark. */
  quantity?: number
  /** Draws the slot larger, with a turning star ring. */
  ultimate?: boolean
}

function Slot({ slot, hotkey, onUse }: { slot: HotbarSlot; hotkey?: string; onUse?: (id: string) => void }) {
  const { id, label, glyph, tone = "lapis", cooldown = 0, quantity, ultimate } = slot
  const [readyAt, setReadyAt] = React.useState(0)
  const [remaining, setRemaining] = React.useState(0)
  const button = React.useRef<HTMLButtonElement>(null)
  const cooling = remaining > 0
  const empty = quantity === 0

  React.useEffect(() => {
    if (!readyAt) return
    const interval = window.setInterval(() => {
      const left = Math.max(0, readyAt - Date.now())
      setRemaining(left)
      if (left > 0) return
      window.clearInterval(interval)
      playSfx("ready", button.current, { auto: true })
      playFx("ring", button.current, { color: tone })
      pop(button.current, 0.12)
    }, 100)
    return () => window.clearInterval(interval)
  }, [readyAt, tone])

  function use() {
    if (cooling || empty) {
      playSfx("denied", button.current)
      return shake(button.current, 3)
    }
    playSfx(ultimate ? "crit" : "cast", button.current)
    playFx("burst", button.current, { color: tone, amount: ultimate ? 1.6 : 0.6 })
    pop(button.current, 0.15)
    onUse?.(id)
    if (cooldown > 0) {
      setReadyAt(Date.now() + cooldown)
      setRemaining(cooldown)
    }
  }

  const latest = React.useRef(use)
  React.useEffect(() => {
    latest.current = use
  })

  React.useEffect(() => {
    if (!hotkey) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key.toLowerCase() !== hotkey!.toLowerCase()) return
      const target = event.target
      if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return
      latest.current()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [hotkey])

  return (
    <button
      ref={button}
      type="button"
      aria-label={quantity === undefined ? label : `${label}, ×${quantity}`}
      aria-disabled={cooling || empty || undefined}
      aria-keyshortcuts={hotkey}
      onClick={use}
      className={cn(
        "relative block shrink-0 rounded-full outline-none transition-[translate,filter] duration-200 focus-visible:ring-3 focus-visible:ring-ring motion-reduce:transition-none",
        ultimate ? "size-18" : "size-13",
        cooling || empty ? "cursor-default" : "cursor-pointer hover:-translate-y-1 hover:brightness-110"
      )}
    >
      <svg aria-hidden viewBox="0 0 64 64" className="absolute inset-0 size-full overflow-visible">
        {ultimate && !cooling ? (
          <g className="origin-center animate-fantasy-turn [animation-duration:14s] motion-reduce:animate-none" fill="var(--gold)">
            <circle cx="32" cy="32" r="35.5" fill="none" stroke="var(--metal)" strokeWidth="0.8" />
            {[0, 90, 180, 270].map((turn) => (
              <path key={turn} d="M32-9c.6 3.5 1.9 4.9 5.5 5.5C33.9-2.9 32.6-1.5 32 2c-.6-3.5-1.9-4.9-5.5-5.5C30.1-4.1 31.4-5.5 32-9Z" transform={`rotate(${turn} 32 32)`} />
            ))}
          </g>
        ) : null}
        <circle cx="32" cy="32" r="30" fill={`color-mix(in oklab, var(--${tone}) ${empty ? 25 : 88}%, var(--ink))`} />
        <path d="M2 32a30 30 0 0 1 60 0c-16-8-44-8-60 0Z" fill="white" fillOpacity="0.16" />
        <circle cx="32" cy="32" r="30" fill="none" stroke="color-mix(in oklab, var(--metal) 80%, white)" strokeWidth="1.8" />
        <circle cx="32" cy="32" r="26.5" fill="none" stroke="white" strokeOpacity="0.28" strokeWidth="0.8" />
      </svg>
      <Glyph name={glyph} className={cn("absolute left-1/2 top-1/2 -translate-1/2", ultimate ? "size-10" : "size-7", tone === "gold" ? "text-ink" : "text-white", (cooling || empty) && "opacity-35")} />
      {cooling ? (
        <span aria-hidden className="absolute inset-[2px] overflow-hidden rounded-full">
          <svg key={readyAt} viewBox="0 0 40 40" className="absolute inset-0 size-full -rotate-90">
            <circle cx="20" cy="20" r="10" pathLength={1} fill="none" stroke="rgb(8 14 24 / 0.68)" strokeWidth="20" strokeDasharray="1 1" className="animate-fantasy-cooldown" style={{ animationDuration: `${cooldown}ms` }} />
          </svg>
          <span className="absolute inset-0 grid place-items-center text-lg font-bold tabular-nums text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.8)]">
            {remaining >= 1000 ? Math.ceil(remaining / 1000) : (remaining / 1000).toFixed(1)}
          </span>
        </span>
      ) : null}
      {quantity === undefined ? null : (
        <span aria-hidden className="absolute -right-1 -top-1 min-w-5.5 rounded-full bg-button px-1 text-xs font-bold leading-5.5 tabular-nums text-button-ink shadow">
          {quantity}
        </span>
      )}
    </button>
  )
}

/** Round skills on a shallow arc, light enough to float over a scene. */
function Hotbar({
  label = "Action bar",
  slots,
  keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
  onUse,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label?: string
  /** Use null for an empty slot. */
  slots: (HotbarSlot | null)[]
  /** Keys that use each slot from anywhere on the page. Pass [] for none. */
  keys?: string[]
  onUse?: (id: string) => void
}) {
  return (
    <div role="group" aria-label={label} data-slot="fantasy-hotbar" className={cn("inline-flex max-w-full flex-wrap items-end justify-center gap-x-2.5 gap-y-3 pt-3", className)} {...props}>
      {slots.map((slot, i) => {
        const middle = (slots.length - 1) / 2
        return (
          <span
            key={slot?.id ?? `empty-${i}`}
            className="grid justify-items-center gap-1.5"
            style={{ translate: `0 ${middle ? -9 * (1 - ((i - middle) / middle) ** 2) : 0}px` }}
          >
            {slot ? (
              <Slot slot={slot} hotkey={keys[i]} onUse={onUse} />
            ) : (
              <span className="grid size-13 place-items-center rounded-full border border-dashed border-metal/60 bg-card/50">
                <span className="realm-pip size-3 bg-metal/60" />
              </span>
            )}
            {keys[i] ? (
              <kbd aria-hidden className="min-w-5.5 rounded-full bg-[color-mix(in_oklab,var(--ink)_70%,black)] px-1.5 text-center font-sans text-xs font-bold uppercase leading-5 text-white">
                {keys[i]}
              </kbd>
            ) : null}
          </span>
        )
      })}
    </div>
  )
}

export { Hotbar, type HotbarSlot }
