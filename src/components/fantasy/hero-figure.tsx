import * as React from "react"

import { art } from "@/lib/fantasy-art"
import { cn } from "@/lib/utils"

type HeroName = "kirana" | "bagas" | "sekar" | "wulan"

const heroArt = (name: HeroName) => art(`hero-${name}`)

/** A painted, full-body hero. Give it a height, or a `src` with your own artwork. */
function HeroFigure({
  name,
  src = heroArt(name),
  alt = "",
  className,
  ...props
}: Omit<React.ComponentProps<"img">, "name" | "children"> & { name: HeroName }) {
  return (
    <img
      data-slot="fantasy-hero-figure"
      src={src}
      alt={alt}
      width={864}
      height={1152}
      draggable={false}
      className={cn("w-auto max-w-none select-none object-contain", className)}
      {...props}
    />
  )
}

export { HeroFigure, heroArt, type HeroName }
