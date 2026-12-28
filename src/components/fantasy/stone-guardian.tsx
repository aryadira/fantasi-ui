import * as React from "react"

import { art } from "@/lib/fantasy-art"
import { cn } from "@/lib/utils"

/**
 * A painted stone golem with a bell for a heart. As `health` falls from 1 to 0,
 * its cracks open and start to burn. Give it a height.
 */
function StoneGuardian({
  health = 1,
  src = art("guardian"),
  brokenSrc = art("guardian-broken"),
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { health?: number; src?: string; brokenSrc?: string }) {
  const wear = 1 - Math.min(Math.max(health, 0), 1)
  const broken = Math.min(1, Math.max(0, (wear - 0.2) / 0.5))
  const layer = "absolute inset-0 size-full select-none object-contain"

  return (
    <div data-slot="fantasy-stone-guardian" className={cn("relative aspect-square", className)} {...props}>
      <div
        className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,var(--vermilion),transparent)] blur-xl transition-opacity duration-700 motion-reduce:transition-none"
        style={{ opacity: broken * 0.7 }}
      />
      <img src={src} alt="" width={1024} height={1024} draggable={false} className={layer} />
      <img
        src={brokenSrc}
        alt=""
        width={1024}
        height={1024}
        draggable={false}
        className={cn(layer, "transition-opacity duration-700 motion-reduce:transition-none")}
        style={{ opacity: broken }}
      />
    </div>
  )
}

export { StoneGuardian }
