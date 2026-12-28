import * as React from "react"

import { playFx, pop } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

type CampfireSave = {
  id: string
  name: string
  place: string
  /** When it was saved, already formatted. */
  time: string
  /** From 0 to 100. */
  progress?: number
} | null

const stars = [[24, 18, 2.4], [58, 34, 1.4], [92, 14, 1.8], [128, 40, 1.2], [214, 16, 2], [250, 38, 1.4], [286, 20, 2.6], [312, 48, 1.3], [172, 10, 1.3]]

/** Save slots around a fire that flares when you choose one. */
function CampfireSaves({
  label,
  saves,
  value: valueProp,
  defaultValue,
  onValueChange,
  onCreate,
  emptyLabel = "New journey",
  image,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  label: string
  /** Use null for an empty slot. */
  saves: CampfireSave[]
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  /** Called with the index of the empty slot that was chosen. */
  onCreate?: (index: number) => void
  emptyLabel?: string
  /** Your own wide picture instead of the drawn camp, with the fire at its lower center. */
  image?: string
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp ?? inner
  const fire = React.useRef<Element>(null)

  function choose(save: CampfireSave, index: number) {
    playSfx("ignite", fire.current)
    playFx("sparks", fire.current, { color: "gold" })
    playFx("motes", fire.current, { color: "vermilion" })
    pop(fire.current, 0.3)
    if (!save) return onCreate?.(index)
    setInner(save.id)
    onValueChange?.(save.id)
  }

  const setFire = (element: Element | null) => {
    fire.current = element
  }

  return (
    <div data-slot="fantasy-campfire-saves" className={cn("w-full max-w-lg", className)} {...props}>
      {image ? (
        <div className="relative aspect-[336/176] overflow-hidden rounded-2xl [mask:linear-gradient(#000_80%,transparent)]">
          <img src={image} alt="" draggable={false} className="size-full select-none object-cover" />
          <span aria-hidden className="absolute bottom-0 left-1/2 aspect-square w-3/5 -translate-x-1/2 translate-y-1/4 animate-fantasy-glow bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--gold)_55%,transparent),transparent)] mix-blend-screen motion-reduce:animate-none" />
          <span ref={setFire} aria-hidden className="absolute bottom-[16%] left-1/2 size-10 -translate-x-1/2" />
        </div>
      ) : <svg
        aria-hidden
        viewBox="0 0 336 176"
        strokeLinejoin="round"
        className="block w-full [mask:linear-gradient(#000_86%,transparent)]"
      >
        <defs>
          <linearGradient id="fantasy-camp-sky" x2="0" y2="1">
            <stop offset="0" stopColor="color-mix(in oklab, var(--ink) 55%, #000)" />
            <stop offset="0.6" stopColor="color-mix(in oklab, var(--lapis) 45%, var(--ink))" />
            <stop offset="1" stopColor="color-mix(in oklab, var(--amethyst) 50%, var(--ink))" />
          </linearGradient>
          <radialGradient id="fantasy-camp-glow">
            <stop offset="0" stopColor="var(--gold)" stopOpacity="0.75" />
            <stop offset="0.4" stopColor="var(--vermilion)" stopOpacity="0.28" />
            <stop offset="1" stopColor="var(--vermilion)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="336" height="176" rx="18" fill="url(#fantasy-camp-sky)" />
        <g fill="var(--vellum)">
          {stars.map(([x, y, size], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y}) scale(${size / 5})`}
              d="M0-10C1-3 3-1 10 0 3 1 1 3 0 10-1 3-3 1-10 0-3-1-1-3 0-10Z"
              opacity={0.5 + (i % 3) * 0.2}
            />
          ))}
          <circle cx="282" cy="66" r="15" fillOpacity="0.9" />
          <circle cx="276" cy="62" r="13" fill="color-mix(in oklab, var(--lapis) 45%, var(--ink))" />
        </g>
        <path d="M0 116L42 72 66 96 104 54 150 108 190 78 232 112 270 84 336 122V176H0Z" fill="color-mix(in oklab, var(--lapis) 32%, var(--ink))" />
        <path d="M104 54L150 108 122 112 112 90ZM42 72L66 96 52 104ZM190 78L232 112 206 114Z" fill="#000" fillOpacity="0.16" />
        <path d="M0 136C60 118 110 134 168 130s110-14 168 4v42H0Z" fill="color-mix(in oklab, var(--verdigris) 38%, color-mix(in oklab, var(--ink) 70%, #000))" />
        <g fill="color-mix(in oklab, var(--verdigris) 26%, color-mix(in oklab, var(--ink) 55%, #000))">
          {[[22, 136, 1.1], [46, 142, 0.8], [300, 140, 1.2], [322, 146, 0.9], [274, 138, 0.7]].map(([x, y, size]) => (
            <path key={x} transform={`translate(${x} ${y}) scale(${size})`} d="M0-52L11-32H6L16-14H9L20 6H-20L-9-14H-16L-6-32H-11Z" />
          ))}
        </g>
        <g stroke="var(--ink)" strokeWidth="1">
          <path d="M70 152L100 104 134 152Z" fill="color-mix(in oklab, var(--vellum) 78%, var(--wood))" />
          <path d="M100 104L134 152H112Z" fill="#000" fillOpacity="0.22" stroke="none" />
          <path d="M100 118L112 152H90Z" fill="color-mix(in oklab, var(--gold) 65%, var(--vermilion))" />
          <path d="M100 104v-6" stroke="var(--metal)" strokeWidth="1.5" />
        </g>
        <circle cx="180" cy="140" r="84" fill="url(#fantasy-camp-glow)" className="animate-fantasy-glow motion-reduce:animate-none" />
        <ellipse cx="180" cy="157" rx="30" ry="6" fill="#000" fillOpacity="0.4" />
        <g stroke="var(--ink)" strokeWidth="1" fill="var(--wood)">
          <path d="M156 150l46 6-1 6-46-6ZM204 150l-46 6 1 6 46-6Z" />
          <circle cx="156" cy="153" r="3.2" fill="color-mix(in oklab, var(--wood) 50%, var(--vellum))" />
          <circle cx="204" cy="153" r="3.2" fill="color-mix(in oklab, var(--wood) 50%, var(--vellum))" />
        </g>
        <g ref={setFire} className="origin-bottom [transform-box:fill-box]">
          <g className="origin-bottom animate-fantasy-flame [transform-box:fill-box] motion-reduce:animate-none">
            <path d="M182 96c2 14 20 24 20 42 0 12-10 18-22 18s-22-6-22-18c0-9 6-13 9-22 4 3 5 6 7 8 5-8 5-18 8-28Z" fill="var(--vermilion)" />
            <path d="M181 114c2 9 13 15 13 26 0 9-6 14-14 14s-14-5-14-14c0-6 4-8 6-14 3 2 3 3 5 4 3-5 3-10 4-16Z" fill="var(--gold)" />
            <path d="M180 132c1 5 7 8 7 14 0 5-3 8-7 8s-7-3-7-8 5-8 7-14Z" fill="var(--vellum)" />
          </g>
        </g>
      </svg>}
      <div role="group" aria-label={label} className="relative z-10 -mt-3 grid gap-2.5 px-2 sm:px-6">
        {saves.map((save, index) => {
          const active = save !== null && save.id === value
          return (
            <button
              key={save?.id ?? index}
              type="button"
              aria-pressed={save ? active : undefined}
              onClick={() => choose(save, index)}
              className={cn(
                "notch group block w-full cursor-pointer text-left outline-none transition-[translate] duration-200 ease-out [--edge-w:1.500px] [--edge:var(--metal)] [--notch:11px] hover:-translate-y-0.5 focus-visible:[--edge-w:3px] focus-visible:[--edge:var(--ring)] motion-reduce:transition-none",
                active ? "notch-metal text-button-ink [--fill:var(--button)]" : "notch-panel text-card-foreground [--fill:var(--card)]",
                !save && "text-muted-foreground"
              )}
            >
              <span className="flex items-center gap-4 px-5 py-2.5">
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-full border font-display text-lg font-bold leading-none", active ? "border-button-ink" : "border-metal")}>
                  {save ? index + 1 : "+"}
                </span>
                {save ? (
                  <>
                    <span className="min-w-0 flex-1 leading-tight">
                      <span className="block truncate font-display text-lg font-semibold">{save.name}</span>
                      <span className="block truncate text-sm opacity-85">{save.place}</span>
                    </span>
                    <span className="shrink-0 text-right text-sm leading-tight">
                      {save.progress === undefined ? null : <span className="block font-bold tabular-nums">{save.progress}%</span>}
                      <span className="opacity-85">{save.time}</span>
                    </span>
                  </>
                ) : (
                  <span className="font-semibold">{emptyLabel}</span>
                )}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { CampfireSaves, type CampfireSave }
