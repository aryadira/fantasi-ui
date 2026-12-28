import * as React from "react"

import { Glyph, type GlyphName } from "@/components/fantasy/glyph"
import { playFx, pop } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

type MapPlace = {
  id: string
  name: string
  /** Position on the map, in percent. */
  x: number
  y: number
  icon?: GlyphName
  note?: React.ReactNode
  locked?: boolean
}
type MapTerrain = { type: "mountain" | "forest" | "hill" | "wave"; x: number; y: number }

const land =
  "M34 28C58 12 88 24 112 16s48-8 74 2 58 0 78 20 14 44 20 64-12 50-40 56-44-8-68 2-52 24-84 18-54-22-66-46-10-40-10-58 0-36 16-46Z"

const defaultTerrain: MapTerrain[] = [
  { type: "mountain", x: 60, y: 17 }, { type: "mountain", x: 65, y: 13 }, { type: "mountain", x: 80, y: 28 }, { type: "mountain", x: 36, y: 21 }, { type: "mountain", x: 41, y: 17 },
  { type: "forest", x: 20, y: 54 }, { type: "forest", x: 24, y: 60 }, { type: "forest", x: 17, y: 63 }, { type: "forest", x: 38, y: 78 }, { type: "forest", x: 42, y: 74 },
  { type: "hill", x: 63, y: 68 }, { type: "hill", x: 69, y: 72 },
  { type: "forest", x: 76, y: 50 }, { type: "forest", x: 80, y: 46 },
  { type: "wave", x: 7, y: 84 }, { type: "wave", x: 93, y: 92 }, { type: "wave", x: 4, y: 12 },
]

const terrainPaths: Record<MapTerrain["type"], { line: string; shade?: string }> = {
  mountain: { line: "M-13 9L-2-11 3-4 6-8 15 9", shade: "M-2-11L3-4 1 9h14L6-8 3-4Z" },
  forest: { line: "M0 9V4M0-9c-5 4-7 8-6 12h12C7-1 5-5 0-9Z", shade: "M0-9c5 4 7 8 6 12H1Z" },
  hill: { line: "M-11 5C-7-5 5-5 10 5M-3-1c1-3 3-4 5-4" },
  wave: { line: "M-10 0q3-4 6 0t6 0 6 0M-5 5q3-4 6 0t6 0" },
}

/** An engraved chart, or your own through `image`. A star travels to the place that is selected. */
function WorldMap({
  label,
  places,
  routes = [],
  terrain = defaultTerrain,
  image,
  value: valueProp,
  defaultValue = places[0]?.id,
  onValueChange,
  lockedLabel = "Undiscovered",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  label: string
  places: MapPlace[]
  /** Pairs of place ids joined by a road. */
  routes?: [from: string, to: string][]
  terrain?: MapTerrain[]
  /** A 3:2 picture that replaces the drawn sea, land and terrain. */
  image?: string
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  lockedLabel?: string
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const id = React.useId()
  const value = valueProp ?? inner
  const current = places.find((place) => place.id === value)
  const find = (name: string) => places.find((place) => place.id === name)

  function travel(place: MapPlace, element: Element) {
    if (place.locked) return void playSfx("denied", element)
    if (place.id === value) return
    playSfx("choose", element)
    playFx("ring", element, { color: "gold" })
    pop(element)
    setInner(place.id)
    onValueChange?.(place.id)
  }

  return (
    <div
      role="group"
      aria-label={label}
      data-slot="fantasy-world-map"
      className={cn("relative w-full pb-6 text-foreground drop-shadow-[0_10px_18px_rgb(0_0_0/0.28)]", className)}
      {...props}
    >
      <div className="notch mat-metal aspect-[3/2] w-full [--edge-w:var(--realm-frame-w,3px)] [--edge:var(--metal)] [--fill:var(--card)] [--notch:18px]">
        {image ? (
          <img src={image} alt="" draggable={false} className="realm-round absolute inset-(--realm-frame-w) size-[calc(100%-2*var(--realm-frame-w))] select-none object-cover [--notch:17px] [[data-realm=epic]_&]:sepia-[0.25] [[data-realm=manuscript]_&]:sepia-[0.4] [[data-realm=grim]_&]:brightness-[0.62] [[data-realm=grim]_&]:saturate-[0.45]" />
        ) : null}
        <svg aria-hidden viewBox="0 0 300 200" className="realm-round absolute inset-(--realm-frame-w) size-[calc(100%-2*var(--realm-frame-w))] [--notch:17px]" strokeLinecap="round" strokeLinejoin="round">
          <defs>
            <radialGradient id={`${id}sea`} cx="0.3" cy="0.1" r="1.1">
              <stop offset="0" stopColor="color-mix(in oklab, var(--lapis) 45%, var(--card))" />
              <stop offset="1" stopColor="color-mix(in oklab, var(--lapis) 14%, var(--background))" />
            </radialGradient>
            <linearGradient id={`${id}land`} x1="0" y1="0" x2="0.6" y2="1">
              <stop offset="0" stopColor="color-mix(in oklab, var(--vellum) 34%, var(--card))" />
              <stop offset="1" stopColor="color-mix(in oklab, var(--verdigris) 34%, var(--card))" />
            </linearGradient>
          </defs>
          {image ? null : <>
          <rect width="300" height="200" fill={`url(#${id}sea)`} />
          <g stroke="var(--metal)" strokeWidth="0.35" opacity="0.4">
            <path d="M0 50h300M0 100h300M0 150h300M60 0v200M120 0v200M180 0v200M240 0v200" />
            <circle cx="150" cy="100" r="88" fill="none" />
            <circle cx="150" cy="100" r="140" fill="none" />
          </g>
          {[20, 12, 5].map((width) => (
            <path key={width} d={land} fill="none" stroke="#fff" strokeOpacity="0.07" strokeWidth={width} />
          ))}
          <path d={land} fill={`url(#${id}land)`} stroke="var(--metal)" strokeWidth="1.1" />
          <path
            d="M70 34c16-8 34-2 48-6M196 26c18 6 34 4 46 16s6 30 12 46M40 96c2 18 10 40 34 48s34 6 50 2M182 146c20-8 40-2 54-10"
            fill="none" stroke="var(--metal)" strokeWidth="0.6" opacity="0.5"
          />
          <path
            d="M118 28c-8 26 12 36 4 58s18 26 12 46-16 18-14 42"
            fill="none" stroke="color-mix(in oklab, var(--lapis) 65%, var(--card))" strokeWidth="3"
          />
          {terrain.map(({ type, x, y }, i) => (
            <g key={i} transform={`translate(${x * 3} ${y * 2})`} stroke={type === "wave" ? "#fff" : "var(--metal-ink)"} opacity={type === "wave" ? 0.35 : 0.75}>
              <path d={terrainPaths[type].line} fill="none" strokeWidth="0.9" />
              {terrainPaths[type].shade ? (
                <path
                  d={terrainPaths[type].shade}
                  stroke="none"
                  fill={type === "forest" ? "var(--verdigris-ink)" : "var(--metal-ink)"}
                  fillOpacity="0.45"
                />
              ) : null}
            </g>
          ))}
          </>}
          {routes.map(([from, to]) => {
            const a = find(from)
            const b = find(to)
            if (!a || !b) return null
            const lit = from === value || to === value
            const bend = `${(a.x + b.x) * 1.5 + (b.y - a.y) * 0.3} ${a.y + b.y - (b.x - a.x) * 0.24}`
            return (
              <path
                key={from + to}
                d={`M${a.x * 3} ${a.y * 2}Q${bend} ${b.x * 3} ${b.y * 2}`}
                fill="none"
                stroke={image ? (lit ? "#fff" : "#2b3a55") : lit ? "var(--gold-ink)" : "var(--foreground)"}
                strokeOpacity={lit ? 1 : image ? 0.6 : 0.35}
                strokeWidth={lit ? 1.7 : 1.1}
                strokeDasharray="0.1 4"
              />
            )
          })}
          <g transform="translate(274 27) scale(0.8)">
            <circle r="17" fill="none" stroke="var(--metal)" strokeWidth="0.7" />
            <circle r="14.5" fill="none" stroke="var(--metal)" strokeWidth="0.4" strokeDasharray="0.6 2.200" />
            <path d="M0-21L2.400-2.400 21 0 2.400 2.400 0 21-2.400 2.400-21 0-2.400-2.400Z" fill="var(--metal)" />
            <path d="M0-21L2.400-2.400 0 0ZM21 0L2.400 2.400 0 0ZM0 21L-2.400 2.400 0 0ZM-21 0L-2.400-2.400 0 0Z" fill="var(--metal-ink)" />
          </g>
        </svg>

        {places.map((place) => {
          const active = place.id === value
          return (
            <button
              key={place.id}
              type="button"
              aria-label={place.locked ? `${place.name}, ${lockedLabel}` : place.name}
              aria-pressed={active}
              aria-disabled={place.locked || undefined}
              onClick={(event) => travel(place, event.currentTarget)}
              className={cn(
                "group absolute grid size-8 -translate-1/2 cursor-pointer place-items-center rounded-full outline-none sm:size-10",
                place.locked && "cursor-not-allowed opacity-60"
              )}
              style={{ left: `${place.x}%`, top: `${place.y}%` }}
            >
              {active ? (
                <span aria-hidden className="absolute -inset-2 animate-fantasy-glow rounded-full bg-[radial-gradient(var(--gold),transparent_70%)] motion-reduce:animate-none" />
              ) : null}
              <span className="absolute inset-0 rounded-full border-[1.500px] border-metal bg-[color-mix(in_oklab,var(--ink)_82%,#000)] shadow-[inset_0_0_0_2.500px_color-mix(in_oklab,var(--ink)_82%,#000),inset_0_0_0_3px_rgb(255_255_255/0.25),0_3px_6px_rgb(0_0_0/0.35)] transition-[scale] duration-200 group-hover:scale-110 group-focus-visible:border-4 group-focus-visible:border-ring group-aria-pressed:bg-button" />
              <Glyph
                name={place.locked ? "key" : (place.icon ?? "tower")}
                className={cn("relative size-4 text-metal transition-[scale] duration-200 group-hover:scale-110 sm:size-5.500", active && "text-button-ink")}
              />
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute top-full mt-0.5 hidden group-focus-visible:block group-aria-pressed:block sm:block whitespace-nowrap rounded-full bg-[color-mix(in_oklab,var(--ink)_78%,#0008)] px-2 py-0.5 text-[11px] font-semibold leading-tight text-white sm:text-sm",
                  place.x > 80 ? "right-0" : place.x < 20 ? "left-0" : ""
                )}
              >
                {place.name}
              </span>
            </button>
          )
        })}
        {current ? (
          <span
            aria-hidden
            className="pointer-events-none absolute z-10 -ml-3 -mt-12 transition-[left,top] duration-[900ms] ease-[cubic-bezier(0.5,0,0.2,1)] motion-reduce:transition-none sm:-mt-14"
            style={{ left: `${current.x}%`, top: `${current.y}%` }}
          >
            <span className="realm-pip block size-6 animate-fantasy-float bg-gold bg-[linear-gradient(135deg,#fffc,transparent_55%)] motion-reduce:animate-none" />
          </span>
        ) : null}
      </div>
      <div
        role="status"
        className="notch notch-panel mx-auto -mt-6 w-[86%] text-center [--edge-w:1px] [--edge:var(--metal)] [--fill:var(--popover)] [--notch:12px]"
      >
        <div className="px-6 py-2.5">
          <p className="font-display text-xl font-semibold leading-tight">{current?.name}</p>
          {current?.note ? <p className="leading-snug text-muted-foreground">{current.note}</p> : null}
        </div>
      </div>
    </div>
  )
}

export { WorldMap, type MapPlace, type MapTerrain }
