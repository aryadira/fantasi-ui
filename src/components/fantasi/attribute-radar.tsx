import * as React from "react"

import { playFx, prefersReducedMotion } from "@/lib/fantasi-fx"
import { cn } from "@/lib/utils"

const RADIUS = 88

/** Moves a list of numbers toward its next state, frame by frame. */
function useMorph(target: number[], duration = 700) {
  const [shown, setShown] = React.useState(target)
  const at = React.useRef(target)
  const key = target.join()

  React.useEffect(() => {
    const from = at.current
    if (from.join() === key) return
    const ms = prefersReducedMotion() ? 0 : duration
    const begin = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const time = ms ? Math.min(Math.max(now - begin, 0) / ms, 1) : 1
      // Overshoots a little, then settles.
      const ease = 1 + 2.2 * (time - 1) ** 3 + 1.2 * (time - 1) ** 2
      at.current = target.map((value, i) => (from[i] ?? 0) + (value - (from[i] ?? 0)) * ease)
      setShown(at.current)
      if (time < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
    // The key stands for the target, which is a new array each render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, duration])

  return shown
}

/** Attributes as a cut crystal that grows toward your strengths. */
function AttributeRadar({
  label,
  stats,
  max = 20,
  tone = "lapis",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  /** Three or more attributes, clockwise from the top. */
  stats: { label: string; value: number }[]
  max?: number
  tone?: "lapis" | "amethyst" | "verdigris" | "vermilion" | "gold"
}) {
  const crystal = React.useRef<SVGGElement>(null)
  const count = stats.length
  const shown = useMorph(stats.map(({ value }) => Math.min(Math.max(value, 0), max) / max))
  const total = stats.reduce((sum, { value }) => sum + value, 0)
  const previous = React.useRef(total)

  React.useEffect(() => {
    if (previous.current !== total) playFx("motes", crystal.current, { color: tone, amount: 0.7 })
    previous.current = total
  }, [tone, total])

  const point = (i: number, part: number) => {
    const angle = ((i % count) / count) * Math.PI * 2 - Math.PI / 2
    return [Math.cos(angle) * RADIUS * part, Math.sin(angle) * RADIUS * part] as const
  }
  const ring = (part: number) => stats.map((_, i) => point(i, part).join()).join(" ")
  const corner = (i: number) => point(i, Math.max(shown[i % count] ?? 0, 0.03))

  return (
    <div data-slot="fantasi-attribute-radar" className={cn("w-full max-w-88", className)} {...props}>
      <svg aria-hidden viewBox="-160 -134 320 260" className="block h-auto w-full overflow-visible">
        <circle r={RADIUS + 9} fill="none" stroke="var(--metal)" strokeWidth="1" strokeOpacity="0.55" strokeDasharray="1 5" strokeLinecap="round" />
        <polygon points={ring(1)} fill="var(--card)" fillOpacity="0.7" stroke="var(--metal)" strokeWidth="1.5" />
        {[0.25, 0.5, 0.75].map((part) => (
          <polygon key={part} points={ring(part)} fill="none" stroke="var(--metal)" strokeOpacity="0.32" />
        ))}
        {stats.map((stat, i) => {
          const [x, y] = point(i, 1)
          return <path key={stat.label} d={`M0 0L${x} ${y}`} stroke="var(--metal)" strokeOpacity="0.32" />
        })}
        <polygon points={stats.map((_, i) => corner(i).join()).join(" ")} fill={`var(--${tone})`} className="opacity-60 blur-md" />
        <g ref={crystal} strokeLinejoin="round">
          {stats.map((stat, i) => {
            const points = `0,0 ${corner(i).join()} ${corner(i + 1).join()}`
            const light = Math.cos(((i + 0.5) / count) * Math.PI * 2 + 0.9)
            return (
              <g key={stat.label}>
                <polygon points={points} fill={`var(--${tone})`} fillOpacity="0.88" />
                <polygon points={points} fill={light > 0 ? "#fff" : "#000"} fillOpacity={Math.abs(light) * 0.3} stroke="white" strokeOpacity="0.5" strokeWidth="0.8" />
              </g>
            )
          })}
        </g>
        {stats.map((stat, i) => {
          const [x, y] = corner(i)
          const [labelX, labelY] = point(i, 1.2)
          return (
            <g key={stat.label}>
              <path d="M0-7C.7-2 2-.7 7 0 2 .7.7 2 0 7-.7 2-2 .7-7 0-2-.7-.7-2 0-7Z" fill="var(--gold)" stroke="var(--ink)" strokeWidth="0.6" transform={`translate(${x} ${y})`} />
              <text x={labelX} y={labelY + (labelY > 20 ? 6 : labelY < -90 ? -14 : -4)} textAnchor={Math.abs(labelX) < 8 ? "middle" : labelX > 0 ? "start" : "end"} className="fill-foreground text-[14px] font-semibold">
                {stat.label}
                <tspan x={labelX} dy="17" className="fill-metal-ink font-display text-[17px] font-bold tabular-nums">
                  {stat.value}
                </tspan>
              </text>
            </g>
          )
        })}
      </svg>
      <ul aria-label={label} className="sr-only">
        {stats.map((stat) => (
          <li key={stat.label}>{`${stat.label}: ${stat.value} / ${max}`}</li>
        ))}
      </ul>
    </div>
  )
}

export { AttributeRadar }
