import * as React from "react"

import { playFx } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

type ConstellationStar = {
  id: string
  name: string
  /** Position in percent. */
  x: number
  y: number
  /** Makes a star larger or smaller. */
  size?: number
}

const STAR = "M0-10C.8-2.600 2.600-.8 10 0 2.600.8.8 2.600 0 10-.8 2.600-2.600.8-10 0-2.600-.8-.8-2.600 0-10Z"
// A fixed scatter keeps server and client markup identical.
const dust = Array.from({ length: 70 }, (_, i) => {
  const angle = i * 2.39996
  const reach = Math.sqrt((i + 0.5) / 70) * 97
  return [Math.cos(angle) * reach, Math.sin(angle) * reach, 0.35 + ((i * 7) % 5) * 0.16, 0.25 + ((i * 3) % 4) * 0.18]
})

/** Light the stars one by one. Lines join neighbours that both shine. */
function Constellation({
  label,
  stars,
  links,
  value: valueProp,
  defaultValue = [],
  onValueChange,
  onComplete,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  label: string
  stars: ConstellationStar[]
  /** Pairs of star ids. */
  links: [from: string, to: string][]
  /** Ids of the lit stars. */
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (lit: string[]) => void
  onComplete?: () => void
  /** Shown in the middle of the rim once every star is lit. */
  children?: React.ReactNode
}) {
  const id = React.useId()
  const [inner, setInner] = React.useState(defaultValue)
  const [focus, setFocus] = React.useState<string>()
  const lit = valueProp ?? inner
  const complete = stars.every((star) => lit.includes(star.id))
  const at = (name: string) => stars.find((star) => star.id === name)
  const sky = React.useRef<SVGSVGElement>(null)
  const named = at(focus ?? lit[lit.length - 1] ?? "")

  function toggle(star: ConstellationStar, element: Element) {
    const on = !lit.includes(star.id)
    const next = on ? [...lit, star.id] : lit.filter((name) => name !== star.id)
    setInner(next)
    onValueChange?.(next)
    playSfx(on ? "chime" : "spend", element)
    if (on) playFx("ring", element, { color: "gold" })
    if (on && next.length === stars.length) {
      playSfx("complete", element)
      playFx("burst", sky.current, { amount: 1.8 })
      onComplete?.()
    }
  }

  return (
    <div data-slot="fantasy-constellation" className={cn("w-full max-w-sm", className)} {...props}>
      <div role="group" aria-label={label} className="relative aspect-square">
        <svg ref={sky} aria-hidden viewBox="-110 -110 220 220" className="absolute inset-0 size-full overflow-visible">
          <defs>
            <radialGradient id={`${id}sky`} cx="0.35" cy="0.25" r="0.9">
              <stop offset="0" stopColor="color-mix(in oklab, var(--lapis) 62%, var(--ink))" />
              <stop offset="0.55" stopColor="color-mix(in oklab, var(--amethyst) 28%, color-mix(in oklab, var(--ink) 72%, #000))" />
              <stop offset="1" stopColor="color-mix(in oklab, var(--ink) 48%, #000)" />
            </radialGradient>
            <radialGradient id={`${id}cloud`}>
              <stop offset="0" stopColor="var(--amethyst-ink)" stopOpacity="0.42" />
              <stop offset="1" stopColor="var(--amethyst)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${id}glow`}>
              <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
              <stop offset="0.25" stopColor="var(--gold)" stopOpacity="0.6" />
              <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
            </radialGradient>
            <clipPath id={`${id}clip`}>
              <circle r="99" />
            </clipPath>
          </defs>
          <circle r="99" fill={`url(#${id}sky)`} />
          <g clipPath={`url(#${id}clip)`}>
            <g className="origin-[0_0] animate-fantasy-turn [animation-duration:180s] motion-reduce:animate-none">
              <ellipse cx="-20" cy="30" rx="90" ry="34" transform="rotate(-32)" fill={`url(#${id}cloud)`} />
              <ellipse cx="34" cy="-30" rx="60" ry="26" transform="rotate(-28)" fill={`url(#${id}cloud)`} />
              {dust.map(([x, y, r, opacity], i) => (
                <circle key={i} cx={x} cy={y} r={r} fill="#fff" fillOpacity={opacity} />
              ))}
            </g>
            <g fill="none" stroke="var(--metal)" strokeWidth="0.35" strokeOpacity="0.4">
              <circle r="66" />
              <circle r="33" />
              <path d="M-99 0H99M0-99V99M-70-70L70 70M70-70L-70 70" />
            </g>
          </g>
          <circle r="99" fill="none" stroke="var(--metal)" strokeWidth="1.5" />
          <g className="origin-[0_0] animate-fantasy-turn motion-reduce:animate-none">
            <circle r="104" fill="none" stroke="var(--metal)" strokeWidth="2.6" strokeDasharray="0.500 5.950" strokeOpacity="0.8" />
            {[0, 90, 180, 270].map((angle) => (
              <path key={angle} d={STAR} transform={`rotate(${angle}) translate(0 -104) scale(0.8)`} fill="var(--metal)" />
            ))}
          </g>
          {links.map(([from, to]) => {
            const a = at(from)
            const b = at(to)
            if (!a || !b) return null
            const on = lit.includes(from) && lit.includes(to)
            const d = `M${a.x * 2.2 - 110} ${a.y * 2.2 - 110}L${b.x * 2.2 - 110} ${b.y * 2.2 - 110}`
            return (
              <g key={from + to} fill="none" strokeLinecap="round">
                <path d={d} stroke="#fff" strokeOpacity="0.28" strokeWidth="0.7" strokeDasharray="1 3" />
                <path
                  d={d}
                  pathLength={1}
                  stroke="var(--gold)"
                  strokeWidth={complete ? 2 : 1.4}
                  className={cn(
                    "transition-[stroke-dashoffset,opacity] duration-700 ease-out [stroke-dasharray:1] motion-reduce:transition-none",
                    on ? "opacity-100 [stroke-dashoffset:0] [filter:drop-shadow(0_0_3px_var(--gold))]" : "opacity-0 [stroke-dashoffset:1]"
                  )}
                />
              </g>
            )
          })}
          {stars.map((star) => {
            const on = lit.includes(star.id)
            return (
              <g key={star.id} transform={`translate(${star.x * 2.2 - 110} ${star.y * 2.2 - 110}) scale(${star.size ?? 1})`}>
                {on ? <circle r="17" fill={`url(#${id}glow)`} className="animate-fantasy-glow motion-reduce:animate-none" /> : null}
                <circle r="6.5" fill="color-mix(in oklab, var(--ink) 60%, #000)" stroke="var(--metal)" strokeWidth="0.8" strokeOpacity={on ? 1 : 0.65} />
                <path
                  d={STAR}
                  fill={on ? "#fff" : "var(--metal)"}
                  className="transition-[scale] duration-500 ease-[cubic-bezier(0.2,1.6,0.4,1)] motion-reduce:transition-none"
                  style={{ scale: on ? 1 : 0.42 }}
                />
              </g>
            )
          })}
        </svg>
        {stars.map((star) => (
          <button
            key={star.id}
            type="button"
            aria-label={star.name}
            aria-pressed={lit.includes(star.id)}
            onClick={(event) => toggle(star, event.currentTarget)}
            onPointerEnter={() => setFocus(star.id)}
            onPointerLeave={() => setFocus(undefined)}
            onFocus={() => setFocus(star.id)}
            onBlur={() => setFocus(undefined)}
            className="absolute size-11 -translate-1/2 cursor-pointer rounded-full border border-transparent outline-none transition-[border-color] hover:border-metal/70 focus-visible:border-2 focus-visible:border-white"
            style={{ left: `${star.x}%`, top: `${star.y}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex min-h-8 items-center justify-center gap-3 text-center font-display text-xl font-semibold leading-tight">
        <span aria-hidden className="h-px w-10 bg-linear-to-r from-transparent to-metal" />
        {complete && !focus && children ? children : (named?.name ?? label)}
        <span aria-hidden className="h-px w-10 bg-linear-to-l from-transparent to-metal" />
      </div>
    </div>
  )
}

export { Constellation, type ConstellationStar }
