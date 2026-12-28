import * as React from "react"

import { playFx } from "@/lib/fantasy-fx"
import { playSfx, type SfxName } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

/** A bell on a silk cord. Pull it to call someone. */
function PullChain({
  label,
  sfx = "chime",
  onClick,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & {
  label: React.ReactNode
  /** Sound of the bell, or false for a silent one. */
  sfx?: SfxName | false
}) {
  const id = React.useId()
  const bell = React.useRef<SVGGElement>(null)
  const cord = React.useRef<SVGGElement>(null)

  return (
    <button
      type="button"
      data-slot="fantasy-pull-chain"
      className={cn(
        "group inline-flex cursor-pointer select-none flex-col items-center gap-2 rounded-full px-4 pb-4 pt-2 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      onClick={(event) => {
        if (sfx) playSfx(sfx, event.currentTarget)
        playFx("ring", bell.current, { color: "gold" })
        playFx("motes", bell.current, { color: "gold", amount: 0.5 })
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          cord.current?.animate(
            [{ translate: "0 0" }, { translate: "0 16px", offset: 0.25, easing: "ease-out" }, { translate: "0 -4px", offset: 0.6 }, { translate: "0 0" }],
            { duration: 520, easing: "ease-in-out" }
          )
          bell.current?.animate(
            [20, -16, 12, -8, 4, 0].map((turn) => ({ rotate: `${turn}deg` })),
            { duration: 1300, easing: "ease-in-out" }
          )
        }
        onClick?.(event)
      }}
      {...props}
    >
      <svg aria-hidden viewBox="0 0 100 190" className="h-46 w-auto overflow-visible">
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="color-mix(in oklab, var(--metal) 80%, black)" />
          <stop offset="0.3" stopColor="color-mix(in oklab, var(--metal) 25%, white)" />
          <stop offset="0.55" stopColor="var(--metal)" />
          <stop offset="1" stopColor="color-mix(in oklab, var(--metal) 72%, black)" />
        </linearGradient>
        {/* Curled bracket */}
        <path d="M6 6h62c14 0 14 16 3 16-7 0-8-9-1-9" className="fill-none stroke-metal" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M6-1c.7 5 2 6.3 7 7-5 .7-6.3 2-7 7-.7-5-2-6.3-7-7 5-.7 6.3-2 7-7z" className="fill-metal" />
        <path d="M50 6v10" className="stroke-metal" strokeWidth="2" />
        <g ref={cord} className="transition-[translate] duration-150 group-active:translate-y-2 motion-reduce:transition-none">
          <path d="M50 76v76" className="stroke-lapis" strokeWidth="3.5" />
          <path d="M50 76v76" className="stroke-metal" strokeWidth="3.5" strokeDasharray="1.5 6" />
          <path d="M50 146l6 9-6 9-6-9z" className="fill-vermilion stroke-metal" strokeWidth="1.2" />
          <path d="M45 162h10l4 26c-6-3-12-3-18 0z" className="fill-lapis" />
          <path d="M47 166l-2 20M50 166v20M53 166l2 20" className="stroke-metal/70" strokeWidth="0.9" />
          <path d="M44 161h12v4H44z" className="fill-metal" />
        </g>
        <g ref={bell} className="transition-[rotate] duration-300 group-hover:rotate-3 motion-reduce:transition-none" style={{ transformOrigin: "50px 16px" }}>
          <path d="M46 78a4.5 4.5 0 1 0 8 0z" fill={`url(#${id})`} className="stroke-metal-ink" strokeWidth="0.8" />
          <path d="M50 16c14 0 19 12 20 28 1 14 4 22 12 28 2 2 1 5-2 5H20c-3 0-4-3-2-5 8-6 11-14 12-28 1-16 6-28 20-28z" fill={`url(#${id})`} className="stroke-metal-ink" strokeWidth="1" />
          <path d="M29 56h42M24.5 66h51" className="stroke-ink" strokeOpacity="0.45" strokeWidth="1" />
          <path d="M50 30c.9 6 2.5 7.6 8.5 8.5-6 .9-7.6 2.5-8.5 8.5-.9-6-2.5-7.6-8.5-8.5 6-.9 7.6-2.5 8.5-8.5z" className="fill-ink" fillOpacity="0.7" />
          <circle cx="50" cy="15" r="4" fill={`url(#${id})`} className="stroke-metal-ink" strokeWidth="0.8" />
        </g>
      </svg>
      {label}
    </button>
  )
}

export { PullChain }
