import * as React from "react"

import { playFx, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const STAR = "M0-1C.12-.32.32-.12 1 0 .32.12.12.32 0 1-.12.32-.32.12-1 0-.32-.12-.12-.32 0-1Z"

/** A switch you throw with your whole arm. For the big decisions. */
function Lever({
  label,
  onLabel = "On",
  offLabel = "Off",
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  onClick,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children" | "defaultChecked"> & {
  label: string
  onLabel?: string
  offLabel?: string
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
}) {
  const metal = React.useId()
  const machine = React.useRef<SVGSVGElement>(null)
  const timer = React.useRef<number>(undefined)
  const [inner, setInner] = React.useState(defaultChecked)
  const checked = checkedProp ?? inner

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      data-slot="fantasy-lever"
      data-state={checked ? "on" : "off"}
      className={cn(
        "group inline-flex cursor-pointer select-none flex-col items-center gap-2 rounded-2xl p-2 outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      onClick={(event) => {
        const next = !checked
        playSfx("chain", event.currentTarget)
        window.clearTimeout(timer.current)
        // The slam lands when the arm does.
        timer.current = window.setTimeout(() => {
          const box = machine.current?.getBoundingClientRect()
          playSfx("thud", machine.current)
          shake(machine.current, 3)
          if (box)
            playFx(next ? "burst" : "puff", machine.current, {
              amount: 0.5,
              color: next ? "verdigris" : undefined,
              at: { x: box.left + box.width * (next ? 0.86 : 0.14), y: box.top + box.height * 0.5 },
            })
        }, 200)
        setInner(next)
        onCheckedChange?.(next)
        onClick?.(event)
      }}
      {...props}
    >
      <svg ref={machine} aria-hidden viewBox="0 0 160 116" className="h-auto w-44 overflow-visible">
        <linearGradient id={metal} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="color-mix(in oklab, var(--metal) 75%, black)" />
          <stop offset="0.35" stopColor="color-mix(in oklab, var(--metal) 35%, white)" />
          <stop offset="1" stopColor="color-mix(in oklab, var(--metal) 80%, black)" />
        </linearGradient>
        {/* Half-moon dial */}
        <path d="M18 98a62 62 0 0 1 124 0z" className="fill-popover" fillOpacity="0.9" />
        <path d="M18 98a62 62 0 0 1 124 0z" className="fill-none stroke-metal" strokeWidth="1.5" />
        <path d="M26 98a54 54 0 0 1 108 0" className="fill-none stroke-metal/50" strokeWidth="0.8" />
        <path
          d="M36 98a44 44 0 0 1 88 0"
          pathLength={1}
          fill="none"
          className="stroke-verdigris-ink transition-[stroke-dashoffset] duration-500 [stroke-dasharray:1] motion-reduce:transition-none"
          style={{ strokeDashoffset: checked ? 0.18 : 0.86 }}
          strokeWidth="3"
          strokeLinecap="round"
        />
        {[-60, -40, -20, 0, 20, 40, 60].map((turn) => (
          <path key={turn} d="M80 38v5" className="stroke-metal" strokeWidth="1.2" transform={`rotate(${turn} 80 98)`} />
        ))}
        {[false, true].map((side) => (
          <g key={String(side)} transform={`translate(${side ? 143 : 17} 52)`}>
            <path d={STAR} transform="scale(15)" className={cn("blur-[5px] transition-opacity duration-300", side ? "fill-verdigris-ink" : "fill-vermilion-ink", checked === side ? "opacity-90" : "opacity-0")} />
            <path d={STAR} transform="scale(9)" className={cn("transition-[fill] duration-300", checked !== side ? "fill-input" : side ? "fill-verdigris-ink" : "fill-vermilion-ink")} />
          </g>
        ))}
        <g
          className="transition-transform duration-[420ms] ease-[cubic-bezier(0.5,-0.3,0.3,1.4)] motion-reduce:transition-none"
          style={{ transformOrigin: "80px 98px", transform: `rotate(${checked ? 45 : -45}deg)` }}
        >
          <path d="M77.5 98l1-64h3l1 64z" fill={`url(#${metal})`} />
          <path d="M76 40h8l-1.5 5h-5z" fill={`url(#${metal})`} />
          <circle cx="80" cy="25" r="13" className="fill-popover stroke-metal" strokeWidth="1.8" />
          <circle cx="80" cy="25" r="9.5" className={cn("transition-[fill] duration-300", checked ? "fill-verdigris" : "fill-vermilion")} />
          <path d="M72 23a9 9 0 0 1 9-7" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" />
          <path d={STAR} transform="translate(80 25) scale(6)" fill="#fff" />
        </g>
        <path d="M8 98h144" className="stroke-metal" strokeWidth="1.5" />
        <path d="M18 98h124l-8 10H26z" className="fill-card stroke-metal" strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="80" cy="98" r="9" fill={`url(#${metal})`} className="stroke-metal-ink" strokeWidth="0.8" />
        <path d={STAR} transform="translate(80 98) scale(5.5)" className="fill-ink" />
      </svg>
      <span aria-hidden className="grid justify-items-center leading-tight">
        <span className="font-semibold">{label}</span>
        <span className={checked ? "text-verdigris-ink" : "text-muted-foreground"}>{checked ? onLabel : offLabel}</span>
      </span>
    </button>
  )
}

export { Lever }
