import * as React from "react"

import { prefersReducedMotion } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

// x and y in percent, then how early and how far each drop spreads.
const drops = [
  [50, 46, 0, 78], [22, 26, 0.1, 52], [78, 30, 0.16, 56], [30, 76, 0.2, 56], [72, 78, 0.12, 54],
  [6, 52, 0.34, 46], [95, 56, 0.36, 46], [50, 6, 0.3, 46], [50, 97, 0.36, 46], [4, 4, 0.46, 44], [97, 4, 0.48, 44], [3, 97, 0.5, 44], [97, 97, 0.5, 44],
]

const mask = (progress: number, lead: number) =>
  drops
    .map(([x, y, delay, reach]) => {
      const t = Math.min(Math.max((progress + lead - delay) / (1 - delay), 0), 1)
      const radius = (1 - (1 - t) ** 2.2) * reach * 1.25
      return `radial-gradient(circle at ${x}% ${y}%, #000 ${Math.max(radius - 5, 0)}cqw, #0000 ${radius}cqw)`
    })
    .join(",")

/** Content that bleeds onto the page like wet ink, as soon as it is seen. */
function InkReveal({
  revealed,
  duration = 1800,
  tone = "ink",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Leave it out to start when the element scrolls into view. */
  revealed?: boolean
  duration?: number
  /** Color of the wet edge. */
  tone?: "ink" | "lapis" | "vermilion" | "verdigris" | "amethyst"
}) {
  const root = React.useRef<HTMLDivElement>(null)
  const page = React.useRef<HTMLDivElement>(null)
  const wet = React.useRef<HTMLDivElement>(null)
  const [seen, setSeen] = React.useState(false)
  const open = revealed ?? seen

  React.useEffect(() => {
    if (revealed !== undefined) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setSeen(true)
      observer.disconnect()
    }, { threshold: 0.35 })
    observer.observe(root.current!)
    return () => observer.disconnect()
  }, [revealed])

  React.useLayoutEffect(() => {
    const paint = (progress: number) => {
      const done = progress >= 1
      page.current!.style.maskImage = done ? "" : mask(progress, 0)
      wet.current!.style.maskImage = mask(progress, 0.14)
      wet.current!.style.opacity = String(progress <= 0 || done ? 0 : Math.min(1, (1 - progress) * 2.4))
    }
    if (!open) return paint(0)
    if (prefersReducedMotion()) return paint(1)
    playSfx("fill", root.current, { auto: true })
    const start = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const progress = Math.min((now - start) / duration, 1)
      paint(progress)
      if (progress < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [duration, open])

  return (
    <div
      ref={root}
      data-slot="fantasy-ink-reveal"
      data-state={open ? "revealed" : "hidden"}
      className={cn("@container relative w-full", className)}
      {...props}
    >
      <div
        ref={wet}
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-(--wet) opacity-0"
        style={{ "--wet": `var(--${tone})` } as React.CSSProperties}
      />
      <div ref={page} inert={!open} className="relative">{children}</div>
    </div>
  )
}

export { InkReveal }
