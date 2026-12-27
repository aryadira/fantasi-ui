import * as React from "react"

import { Glyph, type GlyphName } from "@/components/fantasi/glyph"
import { playFx } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const tones = {
  metal: "var(--muted-foreground)",
  verdigris: "var(--verdigris)",
  lapis: "var(--lapis)",
  amethyst: "var(--amethyst)",
  gold: "var(--gold)",
  vermilion: "var(--vermilion)",
}

type FanCard = {
  id: string
  name: string
  glyph: GlyphName
  description?: string
  /** Shown in the corner, e.g. a mana cost. */
  cost?: number
  tone?: keyof typeof tones
  stars?: number
  disabled?: boolean
}

/** A hand of cards. The first click raises a card, the second plays it. */
function CardFan({
  label,
  cards,
  value: valueProp,
  defaultValue = null,
  onValueChange,
  onPlay,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  label: string
  cards: FanCard[]
  /** Id of the raised card. */
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (id: string | null) => void
  onPlay?: (id: string) => void
}) {
  const [innerValue, setInnerValue] = React.useState(defaultValue)
  const value = valueProp === undefined ? innerValue : valueProp
  const hand = React.useRef<HTMLDivElement>(null)

  function choose(card: FanCard, element: Element) {
    if (card.disabled) return void playSfx("denied", element)
    const raised = value === card.id
    if (raised && onPlay) {
      playSfx("cast", element)
      playFx("burst", element, { color: card.tone === "metal" ? undefined : card.tone })
      onPlay(card.id)
    } else playSfx(raised ? "drop" : "pickup", element)
    const next = raised ? null : card.id
    setInnerValue(next)
    onValueChange?.(next)
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (!step) return
    event.preventDefault()
    const buttons = [...hand.current!.querySelectorAll("button")]
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement)
    buttons[(index + step + buttons.length) % buttons.length]?.focus()
  }

  const middle = (cards.length - 1) / 2
  const spread = Math.min(8, 34 / Math.max(cards.length - 1, 1))

  return (
    <div
      ref={hand}
      role="group"
      aria-label={label}
      data-slot="fantasi-card-fan"
      onKeyDown={onKeyDown}
      className={cn("relative h-64 w-full max-w-2xl", className)}
      {...props}
    >
      {cards.map((card, index) => {
        const offset = index - middle
        const raised = value === card.id
        const step = cards.length > 1 ? index / (cards.length - 1) : 0.5
        return (
          <button
            key={card.id}
            type="button"
            aria-pressed={raised}
            aria-disabled={card.disabled || undefined}
            onClick={(event) => choose(card, event.currentTarget)}
            onPointerEnter={(event) => event.pointerType === "mouse" && playSfx("tick", event.currentTarget)}
            className={cn(
              "group/card absolute top-10 h-44 w-29 origin-bottom cursor-pointer text-left outline-none transition-[transform] duration-300 ease-[cubic-bezier(0.2,1.3,0.4,1)] hover:z-20 focus-visible:z-20 motion-reduce:transition-none",
              "[transform:translateY(var(--dip))_rotate(var(--lean))] hover:[transform:translateY(-22px)_scale(1.08)] focus-visible:[transform:translateY(-22px)_scale(1.08)]",
              raised && "z-10 [transform:translateY(-34px)_scale(1.1)]!",
              card.disabled && "cursor-not-allowed"
            )}
            style={
              {
                left: `calc(3rem + ${step} * (100% - 13.25rem))`,
                "--lean": `${offset * spread}deg`,
                "--dip": `${offset * offset * 3.5}px`,
                "--tone": tones[card.tone ?? "metal"],
              } as React.CSSProperties
            }
          >
            <span
              className={cn(
                "absolute inset-0 flex flex-col overflow-hidden rounded-xl border-(length:--realm-frame-w) border-metal bg-card drop-shadow-[0_8px_12px_rgb(0_0_0/0.35)] transition-[border-color,filter] group-focus-visible/card:border-ring",
                raised && "border-gold drop-shadow-[0_0_14px_var(--gold)]",
                card.disabled && "saturate-30 brightness-75"
              )}
            >
              <span className="relative grid h-24 shrink-0 place-items-center overflow-hidden bg-[linear-gradient(135deg,color-mix(in_oklab,var(--tone)_45%,var(--ink)),var(--tone)_75%,color-mix(in_oklab,var(--tone)_70%,white))]">
                <span aria-hidden className="absolute size-28 rounded-full border border-white/35" />
                <span aria-hidden className="absolute size-20 rounded-full border border-white/25" />
                <Glyph name={card.glyph} className="size-13 text-vellum" />
              </span>
              <span aria-hidden className="-mt-2 flex justify-center">
                {Array.from({ length: card.stars ?? 0 }, (_, i) => (
                  <span key={i} className="relative size-4">
                    <span className="realm-pip absolute inset-0 bg-metal-ink" />
                    <span className="realm-pip absolute inset-[1.5px] bg-gold" />
                  </span>
                ))}
              </span>
              <span className="mat-panel flex flex-1 flex-col items-center justify-center bg-card px-2 pb-1.5 text-center text-card-foreground">
                <span className="font-display text-[17px] font-semibold leading-tight">{card.name}</span>
                {card.description ? <span className="mt-0.5 line-clamp-2 text-xs leading-tight text-muted-foreground">{card.description}</span> : null}
              </span>
            </span>
            {card.cost === undefined ? null : (
              <span className="absolute -left-2 -top-2 grid size-8 place-items-center rounded-full border-2 border-metal bg-button font-bold tabular-nums leading-none text-button-ink">{card.cost}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export { CardFan, type FanCard }
