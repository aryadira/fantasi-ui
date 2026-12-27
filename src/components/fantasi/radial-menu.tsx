import * as React from "react"

import { playFx } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

type RadialItem = { value: string; label: string; icon: React.ReactNode; detail?: React.ReactNode; disabled?: boolean }

const at = (degrees: number, radius: number) => {
  const angle = ((degrees - 90) * Math.PI) / 180
  return [150 + Math.cos(angle) * radius, 150 + Math.sin(angle) * radius]
}

function wedge(from: number, to: number, inner: number, outer: number) {
  const point = (degrees: number, radius: number) => at(degrees, radius).map((n) => n.toFixed(2)).join(" ")
  const large = to - from > 180 ? 1 : 0
  return `M${point(from, outer)}A${outer} ${outer} 0 ${large} 1 ${point(to, outer)}L${point(to, inner)}A${inner} ${inner} 0 ${large} 0 ${point(from, inner)}Z`
}

/** Pick one of several tools from a wheel. Arrow keys go around it. */
function RadialMenu({
  label,
  items,
  value: valueProp,
  defaultValue,
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  label: string
  items: RadialItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}) {
  const buttons = React.useRef<(HTMLButtonElement | null)[]>([])
  const [inner, setInner] = React.useState(defaultValue ?? items.find((item) => !item.disabled)?.value)
  const [hover, setHover] = React.useState<number | null>(null)
  const value = valueProp ?? inner
  const chosen = items.findIndex((item) => item.value === value)
  const shown = items[hover ?? chosen]
  const slice = 360 / items.length
  const [turn, setTurn] = React.useState(Math.max(chosen, 0) * slice)
  const target = Math.max(chosen, 0) * slice
  if (((((turn - target) % 360) + 360) % 360) > 0.01) setTurn(turn + ((((target - turn) % 360) + 540) % 360) - 180)

  function choose(index: number) {
    const item = items[index]
    if (!item || item.disabled) return void playSfx("denied", buttons.current[index])
    playSfx("choose", buttons.current[index])
    playFx("ring", buttons.current[index], { color: "gold" })
    setInner(item.value)
    onValueChange?.(item.value)
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      data-slot="fantasi-radial-menu"
      className={cn("relative aspect-square w-full max-w-80 select-none", className)}
      onPointerLeave={() => setHover(null)}
      {...props}
    >
      <svg aria-hidden viewBox="0 0 300 300" className="absolute inset-0 size-full overflow-visible drop-shadow-[0_8px_18px_rgb(0_0_0/0.28)]">
        <circle cx="150" cy="150" r="147" className="fill-none stroke-metal/60" strokeWidth="1" />
        {items.map((item, i) => {
          const from = i * slice - slice / 2 + 1.4
          const active = i === chosen
          const raised = i === hover && !item.disabled
          const [x, y] = at(i * slice, raised ? 5 : 0)
          return (
            <path
              key={item.value}
              d={wedge(from, from + slice - 2.8, 66, 138)}
              onPointerEnter={() => setHover(i)}
              onClick={() => choose(i)}
              className={cn(
                "stroke-metal transition-[transform,fill] duration-200 ease-out motion-reduce:transition-none",
                item.disabled ? "cursor-not-allowed fill-card opacity-60" : "cursor-pointer",
                !item.disabled && (active ? "fill-metal" : raised ? "fill-accent" : "fill-popover")
              )}
              fillOpacity={active ? 1 : 0.86}
              strokeWidth={active ? 1.8 : 0.9}
              style={{ transform: `translate(${x - 150}px, ${y - 150}px)` }}
            />
          )
        })}
        <g className="transition-transform duration-500 ease-[cubic-bezier(0.2,1.5,0.4,1)] motion-reduce:transition-none" style={{ transformOrigin: "150px 150px", transform: `rotate(${turn}deg)` }}>
          <circle cx="150" cy="150" r="58" className="fill-card stroke-metal" strokeWidth="1.6" />
          <circle cx="150" cy="150" r="53" className="fill-none stroke-metal/45" strokeWidth="0.7" />
          <path d="M150 74l7 17c-4-1.5-10-1.5-14 0z" className="fill-gold stroke-metal-ink" strokeWidth="0.7" />
          <path d="M150-3c1.2 6.5 3 8.3 9.5 9.5-6.5 1.2-8.3 3-9.5 9.5-1.2-6.5-3-8.3-9.5-9.5 6.5-1.2 8.3-3 9.5-9.5z" className="fill-gold" />
        </g>
      </svg>
      {items.map((item, i) => {
        const [x, y] = at(i * slice, 102)
        const active = i === chosen
        return (
          <button
            key={item.value}
            ref={(node) => {
              buttons.current[i] = node
            }}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={item.label}
            aria-disabled={item.disabled || undefined}
            tabIndex={active || (chosen < 0 && i === 0) ? 0 : -1}
            onClick={() => choose(i)}
            onPointerEnter={() => setHover(i)}
            onKeyDown={(event) => {
              const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
              if (step === undefined) return
              event.preventDefault()
              let next = i
              do next = (next + step + items.length) % items.length
              while (items[next].disabled && next !== i)
              buttons.current[next]?.focus()
              choose(next)
            }}
            className={cn(
              "absolute grid size-[17%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full outline-none transition-[scale] duration-200 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none [&_svg]:size-[70%]",
              item.disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer",
              active ? "scale-110 text-ink" : "text-foreground"
            )}
            style={{ left: `${x / 3}%`, top: `${y / 3}%` }}
          >
            {item.icon}
          </button>
        )
      })}
      <div aria-hidden className="pointer-events-none absolute inset-[33%] grid place-content-center text-center leading-tight">
        <span key={shown?.value} className="animate-fantasi-arrive motion-reduce:animate-none">
          <span className="block text-balance font-display text-lg font-semibold leading-none">{shown?.label}</span>
          {shown?.detail ? <span className="mt-1 block text-sm text-muted-foreground">{shown.detail}</span> : null}
        </span>
      </div>
    </div>
  )
}

export { RadialMenu, type RadialItem }
