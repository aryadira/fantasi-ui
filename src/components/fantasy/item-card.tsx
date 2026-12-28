import * as React from "react"

import { gleam, settle } from "@/lib/fantasy-fx"
import { cn } from "@/lib/utils"
import { RarityBadge, rarityInk, rarityPigment, type Rarity } from "@/components/fantasy/rarity-badge"

type ItemStat = { label: string; value: React.ReactNode }

function ItemCard({
  name,
  type,
  rarity = "common",
  rarityLabel,
  icon,
  stats = [],
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  name: string
  type?: string
  rarity?: Rarity
  /** Overrides the badge text, e.g. for translation. */
  rarityLabel?: string
  icon?: React.ReactNode
  stats?: ItemStat[]
}) {
  return (
    <div
      data-slot="fantasy-item-card"
      className={cn(
        "realm-round realm-gleam mat-metal relative w-72 bg-(--pigment) p-[var(--realm-frame-w,4px)] text-left shadow-[0_10px_24px_rgb(0_0_0/0.35),0_0_30px_-6px_var(--pigment)] transition-[rotate,translate] duration-200 ease-out [--notch:8px] [transform:perspective(700px)_rotateX(calc(var(--tilt-y,0)*-7deg))_rotateY(calc(var(--tilt-x,0)*9deg))] hover:-translate-y-1",
        rarityInk[rarity],
        className
      )}
      style={{ "--pigment": `var(--${rarityPigment[rarity]})`, ...style } as React.CSSProperties}
      onPointerMove={gleam}
      onPointerLeave={settle}
      {...props}
    >
      <div className="realm-round mat-panel overflow-hidden bg-popover [--notch:7px]">
        {icon ? (
          <div
            aria-hidden
            className="relative grid h-36 place-items-center overflow-hidden bg-[linear-gradient(140deg,color-mix(in_oklab,var(--pigment)_32%,var(--ink)),color-mix(in_oklab,var(--pigment)_82%,var(--ink)))] shadow-[inset_0_-1px_0_var(--pigment)]"
          >
            <span className="absolute size-72 animate-fantasy-turn bg-[repeating-conic-gradient(rgb(255_255_255/0.16)_0_9deg,transparent_9deg_24deg)] [mask:radial-gradient(#000,transparent_62%)] motion-reduce:animate-none" />
            <span className="relative animate-fantasy-float text-[color-mix(in_oklab,var(--pigment)_70%,white)] drop-shadow-[0_10px_6px_rgb(0_0_0/0.45)] [transform:translate(calc(var(--tilt-x,0)*8px),calc(var(--tilt-y,0)*8px))] motion-reduce:animate-none [&_svg]:size-20">
              {icon}
            </span>
          </div>
        ) : null}
        <div className="p-4">
          <p className="font-display text-2xl font-semibold leading-none">{name}</p>
          {type ? <p className="mt-1 text-muted-foreground">{type}</p> : null}
          <RarityBadge rarity={rarity} className="mt-3">
            {rarityLabel}
          </RarityBadge>
        {stats.length > 0 ? (
          <dl className="mt-4 grid gap-1 text-popover-foreground">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-2">
                <dt>{stat.label}</dt>
                <span aria-hidden className="flex-1 border-b border-dotted border-input" />
                <dd className="font-semibold tabular-nums">{stat.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {children ? (
          <div className="mt-4 italic leading-snug text-muted-foreground">{children}</div>
        ) : null}
        </div>
      </div>
    </div>
  )
}

export { ItemCard, type ItemStat }
