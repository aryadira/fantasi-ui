import * as React from "react"

import { Glyph, type GlyphName } from "@/components/fantasi/glyph"
import { playFx, pop } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

/** The second color of each division, drawn on a 100 by 100 field. */
const divisions = {
  plain: "",
  pale: "M50 0H100V100H50Z",
  fess: "M0 34H100V66H0Z",
  bend: "M0 0H26L100 74V100H74L0 26Z",
  chevron: "M50 34L100 78V104L50 60 0 104V78Z",
  quarterly: "M50 0H100V50H50ZM0 50H50V100H0Z",
  saltire: "M0 0H18L50 32 82 0H100V18L68 50 100 82V100H82L50 68 18 100H0V82L32 50 0 18Z",
}
type Division = keyof typeof divisions
type Tincture = "vermilion" | "verdigris" | "lapis" | "amethyst" | "gold" | "metal" | "vellum" | "ink"
type Arms = {
  division?: Division
  primary?: Tincture
  secondary?: Tincture
  charge?: GlyphName
  chargeColor?: Tincture
  crest?: GlyphName
}

const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)]
const enamels: Tincture[] = ["vermilion", "verdigris", "lapis", "amethyst"]
const metals: Tincture[] = ["gold", "metal", "vellum"]

/** Rolls a crest whose charge always stands out from the field. */
function randomArms(): Arms {
  const primary = pick(enamels)
  return {
    primary,
    secondary: pick(enamels.filter((color) => color !== primary)),
    division: pick(Object.keys(divisions) as Division[]),
    charge: pick(["tower", "star", "wing", "crown", "key", "sun", "moon", "leaf", "flame", "anchor", "paw", "sword"] as const),
    chargeColor: pick(metals),
    crest: pick(["crown", "helm", "star", "wing", "flame"] as const),
  }
}

const SHIELD = "M100 44C122 58 146 60 166 58 170 122 152 170 100 200 48 170 30 122 34 58 54 60 78 58 100 44Z"

/** A family crest put together from a field, a charge and a motto. */
function CoatOfArms({
  division = "plain",
  primary = "lapis",
  secondary = "ink",
  charge = "star",
  chargeColor = "gold",
  crest = "crown",
  motto,
  label,
  className,
  ...props
}: Omit<React.ComponentProps<"figure">, "children"> &
  Arms & {
    motto?: string
    /** What a screen reader says, such as the family name. */
    label: string
  }) {
  const clip = React.useId()
  const shield = React.useRef<SVGSVGElement>(null)
  const look = [division, primary, secondary, charge, chargeColor, crest].join()
  const before = React.useRef(look)

  React.useEffect(() => {
    if (before.current === look) return
    before.current = look
    playSfx("clash", shield.current)
    playFx("sparks", shield.current, { color: "gold" })
    pop(shield.current, 0.08)
  }, [look])

  return (
    <figure data-slot="fantasi-coat-of-arms" className={cn("relative w-56 text-center", className)} {...props}>
      <svg
        ref={shield}
        role="img"
        aria-label={label}
        viewBox="0 0 200 214"
        strokeLinejoin="round"
        className="block w-full overflow-visible drop-shadow-[0_8px_14px_rgb(0_0_0/0.3)]"
      >
        <clipPath id={clip}>
          <path d={SHIELD} />
        </clipPath>
        {[1, -1].map((side) => (
          <g key={side} transform={side === 1 ? undefined : "matrix(-1 0 0 1 200 0)"} stroke="var(--metal)" strokeWidth="1">
            <path d="M100 38C70 20 44 26 30 42 20 36 8 42 6 56c8-4 12 0 13 6C6 68 2 86 8 102c4-8 10-10 16-7-8 14-8 32 4 46 1-9 6-13 12-12-1 18 8 34 26 42 0-8 2-12 8-14Z" fill={`var(--${primary})`} />
            <path d="M84 40C64 34 48 40 42 54c-10 12-14 30-10 48 3 24 12 42 30 56-4-30-8-80 22-118Z" fill={`color-mix(in oklab, var(--${secondary}) 88%, #000)`} />
            <path d="M30 42c6 4 9 9 9 16M19 62c6 2 10 6 12 12M24 95c5 2 8 6 9 12" fill="none" strokeOpacity="0.7" />
          </g>
        ))}
        <g clipPath={`url(#${clip})`}>
          <rect x="28" y="40" width="144" height="164" fill={`var(--${primary})`} />
          <path d={divisions[division]} transform="translate(32 46) scale(1.36 1.5)" fill={`var(--${secondary})`} />
          <path d="M100 40h72v164h-72Z" fill="#000" fillOpacity="0.16" />
          <path d="M34 50C80 66 120 40 172 62v30C120 70 80 100 30 84Z" fill="#fff" fillOpacity="0.14" />
        </g>
        <path d={SHIELD} fill="none" stroke="var(--ink)" strokeWidth="7" />
        <path d={SHIELD} fill="none" stroke="var(--metal)" strokeWidth="4" />
        <path d={SHIELD} fill="none" stroke="var(--metal)" strokeWidth="1" transform="translate(100 118) scale(0.89) translate(-100 -118)" />
        <Glyph name={charge} x="66" y="80" width="68" height="68" className="size-[68px]" style={{ color: `var(--${chargeColor})` }} />
        <Glyph name={crest} x="78" y="4" width="44" height="44" className="size-[44px] text-gold" />
      </svg>
      {motto ? (
        <figcaption className="relative -mt-7">
          <svg aria-hidden viewBox="0 0 240 56" preserveAspectRatio="none" className="absolute -inset-x-4 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+32px)] overflow-visible" strokeLinejoin="round">
            <g stroke="var(--metal)" strokeWidth="1.2" fill="color-mix(in oklab, var(--vellum) 78%, var(--wood))">
              <path vectorEffect="non-scaling-stroke" d="M34 14H2l10 18L2 50h40ZM206 14h32l-10 18 10 18h-40Z" />
            </g>
            <path d="M22 8Q120 0 218 8V44Q120 36 22 44Z" fill="var(--vellum)" stroke="var(--metal)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="relative block px-7 py-1 font-display text-base font-semibold leading-tight text-ink">{motto}</span>
        </figcaption>
      ) : null}
    </figure>
  )
}

export { CoatOfArms, divisions, randomArms, type Arms, type Division, type Tincture }
