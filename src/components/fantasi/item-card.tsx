import * as React from "react"

import { cn } from "@/lib/utils"
import { RarityBadge, rarityInk, type Rarity } from "@/components/fantasi/rarity-badge"

type ItemStat = { label: string; value: React.ReactNode }

function ItemCard({
  name,
  type,
  rarity = "common",
  rarityLabel,
  icon,
  stats = [],
  className,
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
      data-slot="fantasi-item-card"
      className={cn(
        "realm-round w-72 border border-current bg-popover p-1 text-left [--notch:6px]",
        rarityInk[rarity],
        className
      )}
      {...props}
    >
      <div className="realm-round border border-current/35 p-4 [--notch:5px]">
        <div className="flex items-start gap-3">
          {icon ? (
            <span
              aria-hidden
              className="realm-round grid size-12 shrink-0 place-items-center border border-current/50 bg-muted [--notch:4px] [&_svg]:size-6"
            >
              {icon}
            </span>
          ) : null}
          <div className="min-w-0">
            <p className="font-display text-2xl font-semibold leading-none">{name}</p>
            {type ? <p className="mt-1 text-muted-foreground">{type}</p> : null}
          </div>
        </div>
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
  )
}

export { ItemCard, type ItemStat }
