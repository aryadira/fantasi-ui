import * as React from "react"

import { art } from "@/lib/fantasy-art"

type Point = readonly [number, number]

/** The painted eye, traced from corner to corner: open lids, and the seam where they meet. */
const upper: Point[] = [[82, 149], [112, 115], [147, 89], [200, 72], [248, 77], [284, 90], [300, 103]]
const lower: Point[] = [[82, 149], [112, 150], [147, 159], [200, 170], [248, 159], [284, 134], [300, 103]]
const seam: Point[] = [[82, 149], [112, 141], [147, 143], [200, 146], [248, 136], [284, 116], [300, 103]]
const IRIS = { x: 200, y: 119.5, r: 54 }

/** A smooth curve through the points (Catmull-Rom). */
function curve(points: Point[]) {
  return points.slice(1).map(([x, y], i) => {
    const before = points[Math.max(0, i - 1)]
    const from = points[i]
    const after = points[Math.min(points.length - 1, i + 2)]
    return `C${from[0] + (x - before[0]) / 6} ${from[1] + (y - before[1]) / 6} ${x - (after[0] - from[0]) / 6} ${y - (after[1] - from[1]) / 6} ${x} ${y}`
  }).join("")
}

const start = `M${upper[0].join(" ")}`
const between = (lid: Point[], open: number) =>
  lid.map(([x, y], i): Point => [x, seam[i][1] + (y - seam[i][1]) * open])
const aperture = (open: number) => `${start}${curve(between(upper, open))}${curve([...between(lower, open)].reverse())}Z`
const SOCKET = aperture(1)

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Moves toward `target` over 0.7s, so the lids close instead of jumping. */
function useEased(target: number) {
  const [value, setValue] = React.useState(target)
  const now = React.useRef(target)
  React.useEffect(() => {
    const from = now.current
    if (from === target) return
    const length = still() ? 0 : 700
    const begin = performance.now()
    let frame = requestAnimationFrame(function step(time) {
      const t = length ? Math.min(1, Math.max(0, (time - begin) / length)) : 1
      now.current = from + (target - from) * (1 - (1 - t) ** 3)
      setValue(now.current)
      if (t < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [target])
  return value
}

/** The dragon watches the pointer and closes its eye as it weakens. */
export function DragonEye({ openness, hurt }: { openness: number; hurt: number }) {
  const ref = React.useRef<SVGSVGElement>(null)
  const iris = React.useRef<SVGGElement>(null)
  const id = React.useId()
  const url = (part: string) => `url(#${id}${part})`
  const open = useEased(openness)

  React.useEffect(() => {
    if (still()) return
    function onMove(event: PointerEvent) {
      const box = ref.current?.getBoundingClientRect()
      if (!box || !iris.current) return
      const x = (event.clientX - box.left - box.width / 2) / window.innerWidth
      const y = (event.clientY - box.top - box.height / 2) / window.innerHeight
      const within = (value: number, most: number) => Math.max(-most, Math.min(most, value))
      iris.current.style.transform = `translate(${within(x * 60, 30)}px, ${within(y * 18, 9)}px)`
    }
    window.addEventListener("pointermove", onMove)
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  return (
    <svg ref={ref} aria-hidden viewBox="0 0 400 225" className="block h-auto w-full overflow-hidden bg-[#0d2226]">
      <defs>
        <clipPath id={`${id}socket`}>
          <path d={SOCKET} stroke="#000" strokeWidth="4" />
        </clipPath>
        <clipPath id={`${id}lids`}>
          <path d={aperture(open)} />
        </clipPath>
        <clipPath id={`${id}round`}>
          <circle cx={IRIS.x} cy={IRIS.y} r={IRIS.r - 0.6} />
        </clipPath>
        <radialGradient id={`${id}white`}>
          <stop offset="0.86" stopColor="#38191b" />
          <stop offset="1" stopColor="#38191b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}shade`} gradientUnits="userSpaceOnUse" x1="0" y1="72" x2="0" y2="170">
          <stop offset="0" stopColor="#0a0408" stopOpacity="0.75" />
          <stop offset="0.4" stopColor="#0a0408" stopOpacity="0.08" />
          <stop offset="1" stopColor="#0a0408" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g className="[[data-realm=epic]_&]:saturate-[0.75] [[data-realm=manuscript]_&]:sepia-[0.35] [[data-realm=grim]_&]:brightness-[0.65] [[data-realm=grim]_&]:saturate-[0.5]">
        <image href={art("dragon-eye")} width="400" height="225" preserveAspectRatio="none" />
        <image href={art("dragon-eye-closed")} width="400" height="225" preserveAspectRatio="none" clipPath={url("socket")} />
      </g>

      {/* The eyeball stays outside the realm's color grade, so it keeps glowing */}
      <g clipPath={url("lids")}>
        <image href={art("dragon-eye")} width="400" height="225" preserveAspectRatio="none" />
        <circle cx={IRIS.x} cy={IRIS.y} r="64" fill={url("white")} />
        <g ref={iris} className="transition-transform duration-200 ease-out">
          <g key={hurt}>
            <image
              href={art("dragon-iris")}
              x={IRIS.x - IRIS.r}
              y={IRIS.y - IRIS.r}
              width={IRIS.r * 2}
              height={IRIS.r * 2}
              clipPath={url("round")}
            />
            {hurt > 0 ? (
              <animateTransform attributeName="transform" type="translate" values="0 0;-8 0;8 0;-4 0;0 0" dur="0.35s" />
            ) : null}
          </g>
        </g>
        <rect width="400" height="225" fill={url("shade")} />
        {/* Reflections stay put while the iris moves */}
        <ellipse cx="177" cy="96" rx="8" ry="5" fill="#fffdf2" fillOpacity="0.9" transform="rotate(-24 177 96)" />
        <ellipse cx="190" cy="91" rx="2.4" ry="1.6" fill="#fffdf2" fillOpacity="0.7" />
        <path d="M118 148c40 22 118 26 166-14" fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      {/* The lids' edges */}
      <path d={aperture(open)} fill="none" stroke="#150a0c" strokeOpacity={open < 0.99 ? 0.85 : 0} strokeWidth="2.4" strokeLinejoin="round" />

      <g fill="var(--gold)">
        {[[34, 204], [92, 214], [308, 212], [364, 196], [344, 219]].map(([x, y], i) => (
          <circle key={x} cx={x} cy={y} r={1.6 + (i % 3) * 0.5} className="animate-fantasy-rise motion-reduce:hidden" style={{ animationDelay: `${i * -0.7}s` }} />
        ))}
      </g>
    </svg>
  )
}
