import * as React from "react"

import { cn } from "@/lib/utils"

type Rarity = "common" | "uncommon" | "rare" | "epic" | "legendary"

const rarities: Record<Rarity, { gems: number; className: string }> = {
  common: { gems: 1, className: "bg-foreground/15 text-foreground" },
  uncommon: { gems: 2, className: "bg-verdigris text-white" },
  rare: { gems: 3, className: "bg-lapis text-white" },
  epic: { gems: 4, className: "bg-amethyst text-white" },
  legendary: { gems: 5, className: "bg-gold text-ink" },
}

/** Text and border colors matching each rarity, for use in other components. */
const rarityInk: Record<Rarity, string> = {
  common: "text-muted-foreground",
  uncommon: "text-verdigris-ink",
  rare: "text-lapis-ink",
  epic: "text-amethyst-ink",
  legendary: "text-gold-ink",
}

function RarityBadge({
  rarity = "common",
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & { rarity?: Rarity }) {
  const { gems, className: tone } = rarities[rarity]

  return (
    <span
      data-slot="fantasi-rarity-badge"
      data-rarity={rarity}
      className={cn(
        "realm-round inline-flex h-6 items-center gap-1.5 whitespace-nowrap px-3.5 text-sm font-semibold capitalize leading-none [--notch:5px] [clip-path:polygon(var(--realm-point,9px)_0,calc(100%-var(--realm-point,9px))_0,100%_50%,calc(100%-var(--realm-point,9px))_100%,var(--realm-point,9px)_100%,0_50%)]",
        tone,
        className
      )}
      {...props}
    >
      <span aria-hidden className="flex gap-0.5">
        {Array.from({ length: gems }, (_, i) => (
          <span key={i} className="realm-pip size-2 bg-current" />
        ))}
      </span>
      {children ?? rarity}
    </span>
  )
}

export { RarityBadge, rarityInk, type Rarity }
