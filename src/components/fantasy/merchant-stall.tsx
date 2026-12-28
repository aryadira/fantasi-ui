import * as React from "react"

import { Glyph } from "@/components/fantasy/glyph"
import { rarityPigment, type Rarity } from "@/components/fantasy/rarity-badge"
import { playFx, pop, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

type Ware = {
  id: string
  name: string
  icon: React.ReactNode
  price: number
  rarity?: Rarity
  stock?: number
  note?: React.ReactNode
  /** Color of the icon, e.g. "text-lapis". */
  className?: string
}

const defaultMessages = {
  buy: "Buy",
  soldOut: "Sold out",
  tooPoor: "Not enough coins",
  coins: "Your coins",
  bought: (name: string) => `Bought ${name}`,
}
const stars: Rarity[] = ["common", "uncommon", "rare", "epic", "legendary"]
const STRIPES = 12

/** Pick something off the shelf, then pay at the counter. */
function MerchantStall({
  title,
  wares,
  coins: coinsProp,
  defaultCoins = 100,
  onBuy,
  messages,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "title"> & {
  title: string
  wares: Ware[]
  /** Controlled purse. Lower it yourself in onBuy. */
  coins?: number
  defaultCoins?: number
  onBuy?: (ware: Ware) => void
  messages?: Partial<typeof defaultMessages>
}) {
  const text = { ...defaultMessages, ...messages }
  const [innerCoins, setInnerCoins] = React.useState(defaultCoins)
  const [sold, setSold] = React.useState<Record<string, number>>({})
  const [picked, setPicked] = React.useState(wares[0]?.id)
  const [status, setStatus] = React.useState("")
  const purse = React.useRef<HTMLSpanElement>(null)
  const coins = coinsProp ?? innerCoins
  const left = (ware: Ware) => (ware.stock ?? Infinity) - (sold[ware.id] ?? 0)
  const ware = wares.find((item) => item.id === picked)
  const problem = !ware ? null : left(ware) <= 0 ? text.soldOut : ware.price > coins ? text.tooPoor : null

  function buy(element: Element) {
    if (!ware) return
    if (problem) {
      playSfx("denied", element)
      shake(purse.current)
      return setStatus(problem)
    }
    playSfx("coin", element)
    playFx("coins", element)
    pop(purse.current)
    setInnerCoins(coins - ware.price)
    setSold({ ...sold, [ware.id]: (sold[ware.id] ?? 0) + 1 })
    setStatus(text.bought(ware.name))
    onBuy?.(ware)
  }

  return (
    <div
      role="group"
      aria-label={title}
      data-slot="fantasy-merchant-stall"
      className={cn("relative w-full max-w-xl drop-shadow-[0_14px_18px_rgb(0_0_0/0.28)]", className)}
      {...props}
    >
      <div className="relative z-20 h-20">
        <svg aria-hidden viewBox="0 0 360 80" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          {Array.from({ length: STRIPES }, (_, i) => {
            const top = (n: number) => 24 + (n * 312) / STRIPES
            const bottom = (n: number) => (n * 360) / STRIPES
            return (
              <g key={i} fill={i % 2 ? "var(--vellum)" : "var(--lapis)"}>
                <path d={`M${top(i)} 0H${top(i + 1)}L${bottom(i + 1)} 58H${bottom(i)}Z`} />
                <path d={`M${bottom(i)} 58h30v4a15 14 0 0 1-30 0Z`} />
                <path d={`M${bottom(i)} 58h30v4a15 14 0 0 1-30 0Z`} fill="#000" fillOpacity="0.14" stroke="var(--metal)" strokeOpacity="1" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              </g>
            )
          })}
          <path d="M24 0h312l5 13H19Z" fill="#fff" fillOpacity="0.25" />
          <path d="M24 0h312M0 58h360" stroke="var(--metal)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <p className="notch notch-metal absolute! left-1/2 top-[28px] max-w-[90%] -translate-1/2 truncate px-5 py-1.5 font-display text-lg font-semibold leading-tight text-button-ink [--edge-w:1.500px] [--edge:var(--metal)] [--fill:var(--button)] [--notch:9px] sm:text-2xl">
          {title}
        </p>
      </div>
      <div className="mat-panel relative mx-[4%] -mt-4 border-x-2 border-metal bg-card/95 px-3 pb-6 pt-9 sm:px-5">
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {wares.map((item) => {
            const gone = left(item) <= 0
            const level = stars.indexOf(item.rarity ?? "common") + 1
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={picked === item.id}
                aria-label={`${item.name}, ${item.price}${gone ? `, ${text.soldOut}` : ""}`}
                onClick={(event) => {
                  playSfx("pickup", event.currentTarget)
                  setPicked(item.id)
                  setStatus("")
                }}
                style={{ "--pigment": `var(--${rarityPigment[item.rarity ?? "common"]})` } as React.CSSProperties}
                className="realm-round group relative flex cursor-pointer flex-col overflow-hidden bg-vellum text-ink shadow-[0_3px_8px_rgb(0_0_0/0.25)] outline-2 outline-offset-2 outline-transparent transition-[translate,outline-color] duration-200 ease-out [--notch:4px] hover:-translate-y-1 focus-visible:outline-ring aria-pressed:-translate-y-1 aria-pressed:outline-gold motion-reduce:transition-none"
              >
                <span
                  className={cn(
                    "relative grid h-20 w-full place-items-center rounded-br-[22px] bg-[linear-gradient(150deg,color-mix(in_oklab,var(--pigment)_38%,var(--ink)),color-mix(in_oklab,var(--pigment)_82%,var(--vellum)))] transition-[filter] [&_svg]:size-12",
                    item.className ?? "text-metal",
                    gone && "opacity-40 grayscale"
                  )}
                >
                  <span className="transition-[scale] duration-200 group-hover:scale-110 motion-reduce:transition-none">{item.icon}</span>
                  <span aria-hidden className="absolute bottom-1 flex">
                    {Array.from({ length: level }, (_, i) => (
                      <span key={i} className="realm-pip size-3 bg-gold" />
                    ))}
                  </span>
                </span>
                <span aria-hidden className="flex w-full items-center justify-center gap-1 py-1 font-bold tabular-nums leading-tight">
                  <Glyph name="coin" className="size-4 text-gold" />
                  {item.price}
                </span>
              </button>
            )
          })}
        </div>
      </div>
      <div className="notch notch-panel z-10 -mt-3 [--edge-w:var(--realm-frame-w,2px)] [--edge:var(--metal)] [--fill:var(--popover)] [--notch:14px]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 px-6 py-4">
          <div className="min-w-0 flex-1 basis-40">
            <p className="font-display text-xl font-semibold leading-tight">{ware?.name}</p>
            <p className="leading-snug text-muted-foreground">{problem ?? ware?.note}</p>
          </div>
          <span ref={purse} className="flex items-center gap-1.5 rounded-full border border-metal bg-card px-3 py-1 font-bold tabular-nums">
            <Glyph name="coin" className="size-5 text-gold" />
            <span className="sr-only">{text.coins}: </span>
            {coins}
          </span>
          <button
            type="button"
            aria-disabled={problem ? true : undefined}
            onClick={(event) => buy(event.currentTarget)}
            className="notch notch-metal grow cursor-pointer px-6 py-2 font-semibold text-button-ink outline-none [--edge-w:1.500px] [--edge:var(--metal)] [--fill:var(--button)] [--notch:8px] hover:brightness-105 focus-visible:[--edge-w:3px] focus-visible:[--edge:var(--ring)] active:translate-y-px aria-disabled:opacity-60"
          >
            {text.buy}
          </button>
        </div>
      </div>
      <p role="status" className="sr-only">{status}</p>
    </div>
  )
}

export { MerchantStall, type Ware }
