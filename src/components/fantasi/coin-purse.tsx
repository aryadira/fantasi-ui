import * as React from "react"

import { playFx, pop, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const coins = {
  gold: "var(--gold)",
  silver: "color-mix(in oklab, var(--muted-foreground) 45%, white)",
  copper: "color-mix(in oklab, var(--vermilion) 55%, var(--gold))",
}

function Coin({ color }: { color: string }) {
  return (
    <svg aria-hidden viewBox="0 0 28 28" className="size-6 shrink-0 overflow-visible">
      <circle cx="14" cy="15.5" r="12.5" fill={`color-mix(in oklab, ${color} 55%, black)`} />
      <circle cx="14" cy="14" r="12.5" fill={color} />
      <path d="M4 20A12 12 0 0 1 20 4a10 10 0 0 0-16 16Z" fill="white" fillOpacity="0.55" />
      <circle cx="14" cy="14" r="9.5" fill="none" stroke="black" strokeOpacity="0.3" />
      <path d="M14 6.5c.8 5 2.5 6.7 7.5 7.5-5 .8-6.7 2.5-7.5 7.5-.8-5-2.5-6.7-7.5-7.5 5-.8 6.7-2.5 7.5-7.5Z" fill="black" fillOpacity="0.4" />
    </svg>
  )
}

function Rolling({ value }: { value: number }) {
  const digits = String(value).split("")
  return (
    <span className="flex h-[1.2em] items-start overflow-hidden leading-[1.2] tabular-nums">
      {digits.map((digit, i) => (
        // Counting places from the right keeps each wheel in its place as numbers grow.
        <span key={digits.length - i} className="flex flex-col transition-transform duration-700 ease-[cubic-bezier(.3,1.2,.4,1)] motion-reduce:transition-none" style={{ transform: `translateY(${Number(digit) * -10}%)` }}>
          {Array.from({ length: 10 }, (_, n) => (
            <span key={n} className="block text-center">{n}</span>
          ))}
        </span>
      ))}
    </span>
  )
}

/** A velvet pouch that swells with your fortune, and counters that roll. */
function CoinPurse({
  label = "Purse",
  value,
  names = { gold: "gold", silver: "silver", copper: "copper" },
  sound = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label?: string
  /** Total in copper. 100 copper make a silver, 100 silver make a gold. */
  value: number
  names?: Record<keyof typeof coins, string>
  sound?: boolean
}) {
  const id = React.useId()
  const pouch = React.useRef<SVGSVGElement>(null)
  const previous = React.useRef(value)
  const amount = Math.max(0, Math.round(value))
  const parts = { gold: Math.floor(amount / 10000), silver: Math.floor(amount / 100) % 100, copper: amount % 100 }
  const shown = (Object.keys(parts) as (keyof typeof coins)[]).filter((coin) => parts[coin] > 0 || coin === "copper")
  const fullness = Math.min(Math.log10(amount + 1) / 6, 1)

  React.useEffect(() => {
    const gained = value > previous.current
    if (value !== previous.current) {
      if (sound) playSfx(gained ? "coin" : "spend", pouch.current, { auto: true })
      if (gained) {
        playFx("coins", pouch.current, { color: "gold" })
        pop(pouch.current, 0.16)
      } else shake(pouch.current, 4)
    }
    previous.current = value
  }, [sound, value])

  return (
    <div role="status" data-slot="fantasi-coin-purse" className={cn("inline-flex items-center", className)} {...props}>
      <span className="sr-only">{`${label}: ${shown.map((coin) => `${parts[coin]} ${names[coin]}`).join(", ")}`}</span>
      <svg ref={pouch} aria-hidden viewBox="0 0 80 88" className="relative z-10 -mr-5 h-21 shrink-0 overflow-visible">
        <defs>
          <radialGradient id={id} cx="0.35" cy="0.3" r="0.9">
            <stop offset="0" stopColor="color-mix(in oklab, var(--amethyst) 65%, white)" />
            <stop offset="0.45" stopColor="var(--amethyst)" />
            <stop offset="1" stopColor="color-mix(in oklab, var(--amethyst) 45%, black)" />
          </radialGradient>
        </defs>
        <g stroke="color-mix(in oklab, var(--amethyst) 40%, black)" strokeWidth="1" strokeLinejoin="round">
          <g className="origin-[40px_30px] transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `scale(${0.78 + fullness * 0.24}, ${0.86 + fullness * 0.14})` }}>
            <path d="M32 28C18 38 6 52 8 68c1 12 14 17 32 17s31-5 32-17c2-16-10-30-24-40Z" fill={`url(#${id})`} />
            <path d="M34 32c-6 14-8 30-4 50M46 32c6 14 8 30 4 50" fill="none" strokeOpacity="0.6" />
            <path d="M40 46c1.5 9 4.5 12 13 13.5-8.5 1.5-11.5 4.5-13 13.5-1.5-9-4.5-12-13-13.5 8.5-1.5 11.5-4.5 13-13.5Z" fill="var(--metal)" stroke="none" />
          </g>
          <path d="M32 28C26 20 20 14 22 6c6 4 8-2 13 2 3-5 8-5 11 0 5-4 7 2 13-2 1 8-6 14-11 22Z" fill={`url(#${id})`} />
        </g>
        <path d="M29 27c7 4 15 4 22 0M50 28c8 2 10 8 8 14M50 29c4 3 5 8 1 12" fill="none" stroke="var(--metal)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="58" cy="43" r="2.5" fill="var(--metal)" />
        <circle cx="51" cy="42" r="2.5" fill="var(--metal)" />
      </svg>
      <span aria-hidden className="realm-round flex h-11 items-center gap-3.5 border border-metal/60 bg-card pl-8 pr-4 font-display text-xl font-bold [--notch:9px]">
        {shown.map((coin) => (
          <span key={coin} className="flex items-center gap-1.5">
            <Coin color={coins[coin]} />
            <Rolling value={parts[coin]} />
          </span>
        ))}
      </span>
    </div>
  )
}

export { CoinPurse }
