import * as React from "react"

import { playFx, pop, prefersReducedMotion, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const tones = ["vermilion", "verdigris", "lapis", "amethyst", "gold"] as const

type Ingredient = {
  value: string
  label: string
  icon: React.ReactNode
  /** Pigment it adds to the brew. */
  tone?: (typeof tones)[number]
  disabled?: boolean
}

/** Toss ingredients in and take them out again. The brew mixes their colors. */
function Cauldron({
  label,
  ingredients,
  value: valueProp,
  defaultValue = [],
  max = Infinity,
  onValueChange,
  onBrew,
  brewLabel = "Stir the cauldron",
  countLabel = (count: number) => `${count} in the cauldron`,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  label: string
  ingredients: Ingredient[]
  value?: string[]
  defaultValue?: string[]
  max?: number
  onValueChange?: (value: string[]) => void
  /** Makes the cauldron itself a button. */
  onBrew?: (value: string[]) => void
  brewLabel?: string
  countLabel?: (count: number) => string
}) {
  const id = React.useId()
  const pot = React.useRef<SVGSVGElement>(null)
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp ?? inner
  const brew = value.reduce((mix, entry, i) => {
    const tone = ingredients.find((item) => item.value === entry)?.tone ?? "gold"
    return `color-mix(in oklab, var(--${tone}) ${Math.round(100 / (i + 1))}%, ${mix})`
  }, "color-mix(in oklab, var(--lapis) 35%, var(--card))")
  const busy = value.length > 0

  function toggle(item: Ingredient, button: HTMLElement) {
    const adding = !value.includes(item.value)
    if (adding && value.length >= max) {
      playSfx("denied", button)
      return shake(pot.current, 5)
    }
    const next = adding ? [...value, item.value] : value.filter((entry) => entry !== item.value)
    setInner(next)
    onValueChange?.(next)

    const land = () => {
      const box = pot.current?.getBoundingClientRect()
      playSfx(adding ? "bubble" : "pickup", pot.current)
      if (!adding || !box) return
      playFx("motes", pot.current, { color: item.tone ?? "gold", amount: 0.7 })
      playFx("sparks", pot.current, { color: item.tone ?? "gold", amount: 0.5, at: { x: box.left + box.width / 2, y: box.top + box.height * 0.36 } })
      pop(pot.current, 0.05)
    }
    const icon = button.querySelector("svg")
    const target = pot.current?.getBoundingClientRect()
    if (!adding || !icon || !target || prefersReducedMotion()) return land()

    // Throw a copy of the icon into the pot.
    const from = icon.getBoundingClientRect()
    const flying = icon.cloneNode(true) as SVGElement
    flying.style.cssText = `position:fixed;left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;color:${getComputedStyle(icon).color};pointer-events:none;z-index:60`
    button.append(flying)
    const x = target.left + target.width / 2 - from.left - from.width / 2
    const y = target.top + target.height * 0.36 - from.top - from.height / 2
    flying
      .animate(
        [
          { transform: "none" },
          { transform: `translate(${x * 0.5}px, ${Math.min(y, 0) - 70}px) rotate(200deg) scale(1.3)`, offset: 0.5, easing: "ease-in" },
          { transform: `translate(${x}px, ${y}px) rotate(400deg) scale(0.5)` },
        ],
        { duration: 520, easing: "ease-out" }
      )
      .finished.finally(() => {
        flying.remove()
        land()
      })
  }

  const drawing = (
    <svg ref={pot} aria-hidden viewBox="0 0 220 210" className="h-auto w-56 overflow-visible" style={{ "--brew": brew } as React.CSSProperties}>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="color-mix(in oklab, var(--ink) 68%, white)" />
        <stop offset="0.45" stopColor="var(--ink)" />
        <stop offset="1" stopColor="color-mix(in oklab, var(--ink) 65%, black)" />
      </linearGradient>
      {/* Fire */}
      <g className={cn("transition-opacity duration-500", busy ? "opacity-100" : "opacity-45")}>
        <ellipse cx="110" cy="192" rx="62" ry="12" className="fill-vermilion blur-[12px]" fillOpacity="0.7" />
        {[-34, -12, 12, 34].map((x, i) => (
          <g key={x} transform={`translate(${110 + x} 200)`}>
            <g className="animate-fantasy-flame motion-reduce:animate-none" style={{ transformOrigin: "0 0", animationDelay: `${i * -210}ms` }}>
              <path d={i % 3 ? "M0-36c3 11 12 16 12 25C12-3 7 0 0 0s-12-3-12-11c0-9 9-14 12-25z" : "M0-24c2 8 8 11 8 17 0 5-3 7-8 7s-8-2-8-7c0-6 6-9 8-17z"} className="fill-vermilion" />
              <path d="M0-16c1 5 5 7 5 11 0 3-2 5-5 5s-5-2-5-5c0-4 4-6 5-11z" className="fill-gold" />
            </g>
          </g>
        ))}
      </g>
      {/* Legs, bowl and rings */}
      <path d="M64 160l-14 34M156 160l14 34" className="stroke-metal" strokeWidth="4" strokeLinecap="round" />
      <path d="M34 72c-10 60 22 108 76 108s86-48 76-108z" fill={`url(#${id})`} className="stroke-metal" strokeWidth="1.6" />
      <path d="M45 88c-2 36 12 62 34 76" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="5" strokeLinecap="round" />
      <path d="M33 104c20 16 134 16 154 0M39 128c24 14 118 14 142 0" className="fill-none stroke-metal" strokeWidth="1.2" />
      <path d="M110 100c2 13 5 16 18 18-13 2-16 5-18 18-2-13-5-16-18-18 13-2 16-5 18-18z" className="fill-metal" />
      <path d="M30 78c-16-2-18 24 2 24M190 78c16-2 18 24-2 24" className="fill-none stroke-metal" strokeWidth="3" />
      <ellipse cx="110" cy="70" rx="88" ry="22" className="fill-metal stroke-metal-ink" strokeWidth="0.8" />
      <path d="M26 64c12-12 50-18 84-18" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="110" cy="70" rx="79" ry="17" className="fill-ink" />
      <ellipse cx="110" cy="73" rx="75" ry="14.5" className="fill-(--brew) transition-[fill] duration-700" />
      <ellipse cx="110" cy="68" rx="70" ry="22" className={cn("fill-(--brew) blur-[14px] transition-opacity duration-700", busy ? "opacity-70" : "opacity-0")} />
      <path d="M52 71c18-8 50-10 78-6M84 81c20 3 50 2 70-5" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
      {busy
        ? [[78, 9, 0], [104, 6, 900], [128, 11, 400], [148, 6, 1500], [94, 5, 1900]].slice(0, 2 + value.length).map(([x, r, delay]) => (
            <g key={x} className="animate-fantasy-bubble opacity-0 [animation-duration:2s] motion-reduce:hidden" style={{ animationDelay: `${delay}ms` }}>
              <circle cx={x} cy="72" r={r} className="fill-(--brew)" stroke="#fff" strokeOpacity="0.8" strokeWidth="1.2" />
              <circle cx={x - r * 0.3} cy={72 - r * 0.35} r={r * 0.22} fill="#fff" />
            </g>
          ))
        : null}
    </svg>
  )

  return (
    <div role="group" aria-label={label} data-slot="fantasy-cauldron" className={cn("flex w-full max-w-md flex-col items-center gap-5", className)} {...props}>
      {onBrew ? (
        <button
          type="button"
          aria-label={brewLabel}
          disabled={!busy}
          onClick={() => {
            playSfx("cast", pot.current)
            playFx("burst", pot.current, { amount: 1.2 })
            shake(pot.current, 6)
            onBrew(value)
          }}
          className="cursor-pointer rounded-[40%] outline-none transition-[scale] duration-200 enabled:hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default motion-reduce:transition-none"
        >
          {drawing}
        </button>
      ) : (
        drawing
      )}
      <ul className="flex flex-wrap justify-center gap-x-3 gap-y-2">
        {ingredients.map((item) => {
          const inside = value.includes(item.value)
          return (
            <li key={item.value}>
              <button
                type="button"
                aria-pressed={inside}
                disabled={item.disabled}
                onClick={(event) => toggle(item, event.currentTarget)}
                className="group grid w-20 cursor-pointer justify-items-center gap-1.5 text-center text-base leading-tight outline-none disabled:cursor-not-allowed disabled:opacity-45"
              >
                <span
                  className={cn(
                    "grid size-14 place-items-center rounded-full border bg-popover transition-[translate,border-color,box-shadow] duration-200 ease-out group-hover:-translate-y-1 group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-3 group-focus-visible:ring-offset-background motion-reduce:transition-none [&_svg]:size-8",
                    inside ? "border-metal shadow-[0_0_0_3px_var(--popover),0_0_0_4px_var(--metal),0_0_16px_color-mix(in_oklab,var(--realm-glow)_60%,transparent)]" : "border-metal/50"
                  )}
                >
                  <span className={cn("transition-[opacity,scale] duration-300", inside && "scale-75 opacity-45")}>{item.icon}</span>
                </span>
                <span className={inside ? "font-semibold text-metal-ink" : undefined}>{item.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
      <span role="status" className="sr-only">{countLabel(value.length)}</span>
    </div>
  )
}

export { Cauldron, type Ingredient }
