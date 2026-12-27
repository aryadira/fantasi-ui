import * as React from "react"

import { Glyph, type GlyphName } from "@/components/fantasi/glyph"
import { gleam, playFx, settle } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const tones = {
  lapis: "var(--lapis)",
  amethyst: "var(--amethyst)",
  vermilion: "var(--vermilion)",
  verdigris: "var(--verdigris)",
}

/** A drawn arcana card. Click it to turn it over. */
function TarotCard({
  name,
  numeral,
  glyph,
  tone = "lapis",
  reversed = false,
  hiddenLabel = "Face-down card",
  flipped: flippedProp,
  defaultFlipped = false,
  onFlippedChange,
  onClick,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & {
  name: string
  /** Usually a Roman numeral. */
  numeral?: string
  glyph: GlyphName
  tone?: keyof typeof tones
  /** Lands upside down. */
  reversed?: boolean
  hiddenLabel?: string
  /** Whether the face is showing. */
  flipped?: boolean
  defaultFlipped?: boolean
  onFlippedChange?: (flipped: boolean) => void
}) {
  const [innerFlipped, setInnerFlipped] = React.useState(defaultFlipped)
  const flipped = flippedProp ?? innerFlipped
  const sky = React.useId()

  return (
    <button
      type="button"
      data-slot="fantasi-tarot-card"
      data-state={flipped ? "face" : "back"}
      aria-pressed={flipped}
      aria-label={flipped ? [numeral, name].filter(Boolean).join(", ") : hiddenLabel}
      onPointerMove={gleam}
      onPointerLeave={settle}
      onClick={(event) => {
        const card = event.currentTarget
        playSfx("page", card)
        if (!flipped)
          window.setTimeout(() => {
            playSfx("chime", card)
            playFx("burst", card, { amount: 0.6 })
          }, 320)
        setInnerFlipped(!flipped)
        onFlippedChange?.(!flipped)
        onClick?.(event)
      }}
      className={cn("group/tarot relative block aspect-[5/8] w-44 cursor-pointer rounded-[14px] outline-none [perspective:900px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring", className)}
      style={{ "--sky": tones[tone] } as React.CSSProperties}
      {...props}
    >
      <span className="absolute inset-0 transition-transform duration-200 ease-out [transform:rotateX(calc(var(--tilt-y,0)*-9deg))_rotateY(calc(var(--tilt-x,0)*11deg))] [transform-style:preserve-3d] motion-reduce:transform-none">
        <span
          className={cn(
            "absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.3,1.25,0.5,1)] [transform-style:preserve-3d] motion-reduce:transition-none",
            flipped && "[transform:rotateY(180deg)]"
          )}
        >
          <Side>
            <svg aria-hidden viewBox="0 0 150 240" className="absolute inset-0 size-full fill-none stroke-metal">
              <rect x="10" y="10" width="130" height="220" rx="6" strokeOpacity="0.6" />
              <g strokeWidth="1.2">
                <circle cx="75" cy="120" r="46" />
                <circle cx="75" cy="120" r="40" strokeOpacity="0.5" />
                <path d="M75 60v120M15 120h120M42 87l66 66M108 87l-66 66" strokeOpacity="0.45" />
                <path d="M75 18l10 30-10 18-10-18zM75 222l10-30-10-18-10 18z" />
                <path d="M14 14c20 4 32 16 36 36M136 14c-20 4-32 16-36 36M14 226c20-4 32-16 36-36M136 226c-20-4-32-16-36-36" />
              </g>
              <path d="M75 84c4 25 11 32 36 36-25 4-32 11-36 36-4-25-11-32-36-36 25-4 32-11 36-36Z" className="fill-gold" stroke="none" />
              <path d="M75 84c4 25 11 32 36 36H75z" fill="#fff" fillOpacity="0.5" stroke="none" />
            </svg>
          </Side>
          <Side className="[transform:rotateY(180deg)]">
            <span className={cn("absolute inset-0", reversed && "rotate-180")}>
              <svg aria-hidden viewBox="0 0 150 240" className="absolute inset-0 size-full">
                <defs>
                  <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="color-mix(in oklab, var(--sky) 60%, black)" />
                    <stop offset="0.7" stopColor="var(--sky)" />
                    <stop offset="1" stopColor="color-mix(in oklab, var(--sky) 45%, var(--gold))" />
                  </linearGradient>
                </defs>
                <path d="M10 196V48Q10 10 75 10t65 38v148z" fill={`url(#${sky})`} className="stroke-metal" strokeWidth="1.2" />
                <g className="stroke-gold" strokeWidth="1" strokeOpacity="0.75">
                  {Array.from({ length: 24 }, (_, i) => (
                    <path key={i} d={i % 2 ? "M75 44v-10" : "M75 44v-20"} transform={`rotate(${i * 15} 75 92)`} />
                  ))}
                  <circle cx="75" cy="92" r="45" fill="none" />
                </g>
                <circle cx="75" cy="92" r="41" fill="#fff" fillOpacity="0.14" />
                <path d="M10 176c20-16 38-16 58-6s44 8 72-10v36H10z" className="fill-[color-mix(in_oklab,var(--sky)_45%,#000)]" />
                <path d="M10 188c26-14 50-8 70-4s40 4 60-6v18H10z" className="fill-[color-mix(in_oklab,var(--sky)_25%,#000)]" />
                <g className="fill-gold">
                  {[[28, 60, 1], [122, 66, 0.8], [36, 146, 0.7], [116, 142, 1], [100, 26, 0.6], [50, 28, 0.6]].map(([x, y, s]) => (
                    <path key={x} d="M0-6C.6-1.8 1.8-.6 6 0 1.8.6.6 1.8 0 6-.6 1.8-1.8.6-6 0-1.8-.6-.6-1.8 0-6Z" transform={`translate(${x} ${y}) scale(${s})`} />
                  ))}
                </g>
              </svg>
              <span className="absolute inset-x-0 top-[38.5%] grid -translate-y-1/2 place-items-center">
                <Glyph name={glyph} className="size-[34%] h-auto animate-fantasi-float text-gold motion-reduce:animate-none" />
              </span>
              <span className="absolute inset-x-3 bottom-[3%] flex h-[14%] flex-col items-center justify-center text-center leading-none text-foreground">
                {numeral ? <span className="text-xs font-semibold tracking-widest text-metal-ink">{numeral}</span> : null}
                <span className="mt-0.5 max-w-full truncate font-display text-lg font-semibold leading-tight">{name}</span>
              </span>
            </span>
          </Side>
        </span>
      </span>
    </button>
  )
}

function Side({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "realm-gleam mat-panel absolute inset-0 overflow-hidden rounded-[14px] border-(length:--realm-frame-w) border-metal bg-card drop-shadow-[0_10px_14px_rgb(0_0_0/0.3)] [backface-visibility:hidden]",
        className
      )}
    >
      {children}
    </span>
  )
}

export { TarotCard }
