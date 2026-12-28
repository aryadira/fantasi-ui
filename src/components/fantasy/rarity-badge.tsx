import * as React from "react"

import { cn } from "@/lib/utils"

type Rarity = "common" | "uncommon" | "rare" | "epic" | "legendary"

const rarities: Record<Rarity, { gems: number; className: string }> = {
  common: { gems: 1, className: "mat-stone bg-[color-mix(in_oklab,var(--foreground)_20%,var(--card))] text-foreground" },
  uncommon: { gems: 2, className: "mat-enamel bg-verdigris text-white" },
  rare: { gems: 3, className: "mat-enamel bg-lapis text-white" },
  epic: { gems: 4, className: "mat-enamel bg-amethyst text-white" },
  legendary: { gems: 5, className: "mat-metal bg-gold text-ink" },
}

/** The pigment variable for each rarity, for glows and particles. */
const rarityPigment: Record<Rarity, string> = {
  common: "muted-foreground",
  uncommon: "verdigris-ink",
  rare: "lapis-ink",
  epic: "amethyst-ink",
  legendary: "gold",
}

/** How many stars each rarity earns, from 1 to 5. */
const rarityGems = Object.fromEntries(
  Object.entries(rarities).map(([name, { gems }]) => [name, gems])
) as Record<Rarity, number>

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
      data-slot="fantasy-rarity-badge"
      data-rarity={rarity}
      className={cn(
        "realm-round relative isolate inline-flex h-7 items-center gap-1.5 whitespace-nowrap px-3.5 text-sm font-semibold capitalize leading-none [--notch:5px] [clip-path:polygon(var(--realm-point,9px)_0,calc(100%-var(--realm-point,9px))_0,100%_50%,calc(100%-var(--realm-point,9px))_100%,var(--realm-point,9px)_100%,0_50%)]",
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
      {rarity === "legendary" ? (
        <span
          aria-hidden
          className="absolute inset-0 -z-10 animate-fantasy-gleam bg-[linear-gradient(110deg,transparent_35%,rgb(255_255_255/0.85)_50%,transparent_65%)] bg-[length:60%_100%] bg-no-repeat motion-reduce:hidden"
        />
      ) : null}
      {children ?? rarity}
    </span>
  )
}

export { RarityBadge, rarityGems, rarityInk, rarityPigment, type Rarity }
