import * as React from "react"

import { playFx, pop } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

type Hero = { id: string; name: string; score: number | string; title?: string }

// Second, first, third: the order they stand in.
const podium = [
  { place: 2, color: "color-mix(in oklab, var(--metal) 45%, var(--muted-foreground))", height: "h-24" },
  { place: 1, color: "var(--gold)", height: "h-34" },
  { place: 3, color: "color-mix(in oklab, var(--wood) 65%, var(--gold))", height: "h-16" },
]
const LAUREL = [18, 42, 66, 90, 114]

/** The best three stand on pedestals, the rest are carved below. */
function HallOfHeroes({
  label,
  heroes,
  highlight,
  saluteLabel = (name) => `Salute ${name}`,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "children"> & {
  label: string
  /** Best first. */
  heroes: Hero[]
  /** Id of the entry to mark, such as the current player. */
  highlight?: string
  saluteLabel?: (name: string) => string
}) {
  return (
    <section aria-label={label} data-slot="fantasi-hall-of-heroes" className={cn("w-full max-w-lg", className)} {...props}>
      <ol className="flex items-end justify-center gap-2 sm:gap-3">
        {podium.map(({ place, color, height }) => {
          const hero = heroes[place - 1]
          if (!hero) return null
          return (
            <li key={hero.id} value={place} className="min-w-0 flex-1 list-none" style={{ "--statue": color } as React.CSSProperties}>
              <button
                type="button"
                aria-label={`${place}. ${saluteLabel(hero.name)}`}
                onClick={(event) => {
                  const bust = event.currentTarget.querySelector("svg")
                  playSfx(place === 1 ? "horn" : "chime", event.currentTarget)
                  playFx("burst", bust, { color: place === 1 ? "gold" : "metal", amount: place === 1 ? 1.5 : 0.7 })
                  pop(bust)
                }}
                className="group block w-full cursor-pointer text-center outline-none"
              >
                <svg aria-hidden viewBox="0 0 100 104" className={cn("mx-auto block w-full overflow-visible", place === 1 ? "max-w-32" : "max-w-24")} strokeLinejoin="round">
                  <circle cx="50" cy="54" r="45" fill="var(--statue)" fillOpacity="0.2" stroke="var(--metal)" strokeWidth="1" />
                  <g fill="var(--statue)" stroke="var(--ink)" strokeWidth="1" className="origin-bottom transition-[scale] duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none">
                    {LAUREL.map((angle) => (
                      <React.Fragment key={angle}>
                        <path d="M50 101c-5-3-5-9-2-13 4 4 5 9 2 13Z" transform={`rotate(${angle} 50 54)`} />
                        <path d="M50 101c-5-3-5-9-2-13 4 4 5 9 2 13Z" transform={`rotate(${-angle} 50 54)`} />
                      </React.Fragment>
                    ))}
                    <path d="M42 62h16v12c12 2 20 8 22 22H20c2-14 10-20 22-22Z" />
                    <path d="M50 18c11 0 17 8 16 21-1 15-8 26-16 26S35 54 34 39C33 26 39 18 50 18Z" />
                    <path d="M31 48C26 22 40 10 50 10s24 12 19 38c-4-8-4-14-6-18-9 2-17 2-26 0-2 4-2 10-6 18Z" />
                    <path d="M58 18c8 6 9 16 8 24-1 13-8 23-16 23v-4c8-4 12-22 8-43ZM58 74c12 2 20 8 22 22H60c4-8 2-16-2-22Z" fill="#000" fillOpacity="0.2" stroke="none" />
                    <path d="M41 14c-6 4-9 12-8 20 2-9 5-15 8-20ZM30 80c-4 4-6 8-7 13 4-5 6-9 7-13Z" fill="#fff" fillOpacity="0.55" stroke="none" />
                  </g>
                  {place === 1 ? (
                    <path d="M50-10c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12Z" fill="var(--gold)" className="origin-[50px_2px] animate-fantasi-twinkle motion-reduce:animate-none" />
                  ) : null}
                </svg>
                <span
                  className={cn(
                    "mat-panel relative -mt-1 flex flex-col items-center overflow-hidden rounded-t-sm border border-b-0 border-metal bg-[linear-gradient(color-mix(in_oklab,var(--statue)_30%,var(--card)),var(--card))] px-1 pt-2 group-focus-visible:ring-3 group-focus-visible:ring-ring",
                    height
                  )}
                >
                  <span className="absolute inset-x-0 top-0 h-1 bg-(--statue)" />
                  <span className="font-display text-3xl font-bold leading-none text-metal-ink">{place}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
      <div className="notch notch-panel [--edge-w:var(--realm-frame-w,2px)] [--edge:var(--metal)] [--fill:var(--card)] [--notch:14px]">
        <div className="px-3 pb-3 pt-3 sm:px-5">
          <div aria-hidden className="flex gap-2 border-b border-metal/50 pb-3 text-center sm:gap-3">
            {podium.map(({ place }) => {
              const hero = heroes[place - 1]
              return hero ? (
                <div key={place} className="min-w-0 flex-1 leading-tight">
                  <p className="truncate font-semibold">{hero.name}</p>
                  <p className="font-display text-lg font-bold tabular-nums text-gold-ink">{hero.score}</p>
                </div>
              ) : null
            })}
          </div>
          <ol start={4} className="mt-2 grid grid-cols-[minmax(0,1fr)] gap-1">
            {heroes.slice(3).map((hero, i) => (
              <li
                key={hero.id}
                aria-current={hero.id === highlight || undefined}
                className={cn(
                  "flex items-center gap-3 rounded-full px-4 py-1.5",
                  hero.id === highlight && "mat-metal bg-button font-semibold text-button-ink"
                )}
              >
                <span className="w-6 font-display text-lg font-bold leading-none opacity-75">{i + 4}</span>
                <span className="min-w-0 flex-1 truncate">
                  {hero.name}
                  {hero.title ? <span className="opacity-75"> · {hero.title}</span> : null}
                </span>
                <span className="font-semibold tabular-nums">{hero.score}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export { HallOfHeroes, type Hero }
