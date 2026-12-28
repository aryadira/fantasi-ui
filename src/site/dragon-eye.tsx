import * as React from "react"

const CENTER = { x: 200, y: 122 }
const ALMOND = "M24 128C84 34 306 10 382 96C330 214 112 232 24 128Z"
const SCALE = "M-20-14C-12-20 12-20 20-14 26 2 19 18 0 22-19 18-26 2-20-14Z"

/** Rings of scales around the eye, outermost first so inner tips overlap them. */
const scales = [6, 5, 4, 3, 2, 1, 0].flatMap((ring) => {
  const rx = 186 + ring * 29
  const ry = 92 + ring * 25
  const count = Math.round((Math.PI * (rx + ry)) / 35)
  return Array.from({ length: count }, (_, i) => {
    const angle = ((i + (ring % 2) / 2) / count) * Math.PI * 2
    const x = CENTER.x + Math.cos(angle) * rx
    const y = CENTER.y + Math.sin(angle) * ry
    const turn = (Math.atan2(Math.sin(angle) * rx, Math.cos(angle) * ry) * 180) / Math.PI - 90
    // Lit from above, with some natural variation.
    const light = -Math.sin(angle) * 0.7 + ((i * 7 + ring * 5) % 9) / 9 - 0.45
    const tone = light > 0.45 ? "lit" : light > -0.35 ? "mid" : "dim"
    return { key: `${ring}-${i}`, x, y, turn, tone, size: 0.84 + ring * 0.06 }
  }).filter(({ x, y }) => x > -30 && x < 430 && y > -34 && y < 274)
})

/** Bony plates along the brow: position, angle and size. */
const horns = [
  [40, 92, -48, 0.7], [70, 66, -38, 0.85], [106, 45, -28, 1], [146, 30, -18, 1.12], [190, 21, -8, 1.2],
  [234, 19, 4, 1.2], [278, 25, 14, 1.08], [318, 39, 26, 0.94], [352, 60, 38, 0.78],
]

/** The dragon watches the pointer and closes its eye as it weakens. */
export function DragonEye({ openness, hurt }: { openness: number; hurt: number }) {
  const ref = React.useRef<SVGSVGElement>(null)
  const iris = React.useRef<SVGGElement>(null)
  const id = React.useId()
  const url = (part: string) => `url(#${id}${part})`

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    function onMove(event: PointerEvent) {
      const box = ref.current?.getBoundingClientRect()
      if (!box || !iris.current) return
      const x = (event.clientX - box.left - box.width / 2) / window.innerWidth
      const y = (event.clientY - box.top - box.height / 2) / window.innerHeight
      iris.current.style.transform = `translate(${x * 90}px, ${y * 40}px)`
    }
    window.addEventListener("pointermove", onMove)
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  const hide = (amount: number, other: string) => `color-mix(in oklab, var(--verdigris) ${amount}%, ${other})`

  return (
    <svg ref={ref} aria-hidden viewBox="0 0 400 240" className="block h-auto w-full overflow-hidden bg-[#070b10]">
      <defs>
        <clipPath id={`${id}lids`}>
          <path
            d={ALMOND}
            className="transition-transform duration-700 ease-out motion-reduce:transition-none"
            style={{ transformOrigin: "200px 126px", transform: `scaleY(${Math.max(0.02, openness)})` }}
          />
        </clipPath>
        {(
          [
            ["lit", hide(58, "white"), hide(92, "white"), hide(48, "#05080c")],
            ["mid", hide(82, "white"), hide(76, "#05080c"), hide(34, "#05080c")],
            ["dim", hide(70, "#05080c"), hide(44, "#05080c"), hide(20, "#05080c")],
          ] as const
        ).map(([name, ...stops]) => (
          <radialGradient key={name} id={id + name} cx="0.4" cy="0.75" r="0.9">
            {stops.map((color, i) => (
              <stop key={i} offset={i / 2} stopColor={color} />
            ))}
          </radialGradient>
        ))}
        <linearGradient id={`${id}lid`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={hide(30, "#05080c")} />
          <stop offset="0.45" stopColor={hide(80, "white")} />
          <stop offset="0.55" stopColor={hide(50, "#05080c")} />
          <stop offset="1" stopColor={hide(75, "#05080c")} />
        </linearGradient>
        <linearGradient id={`${id}horn`} x1="0" y1="1" x2="0.3" y2="0">
          <stop offset="0" stopColor="color-mix(in oklab, var(--wood) 60%, #05080c)" />
          <stop offset="0.5" stopColor="color-mix(in oklab, var(--wood) 50%, var(--vellum))" />
          <stop offset="1" stopColor="#fffaf0" />
        </linearGradient>
        <radialGradient id={`${id}ball`} gradientUnits="userSpaceOnUse" cx="200" cy="122" r="190">
          <stop offset="0.35" stopColor="color-mix(in oklab, var(--vermilion) 85%, var(--gold))" />
          <stop offset="0.7" stopColor="color-mix(in oklab, var(--vermilion) 60%, #1a0508)" />
          <stop offset="1" stopColor="#1a0508" />
        </radialGradient>
        <radialGradient id={`${id}iris`}>
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="0.3" stopColor="color-mix(in oklab, var(--gold) 80%, white)" />
          <stop offset="0.62" stopColor="var(--gold)" />
          <stop offset="0.86" stopColor="color-mix(in oklab, var(--vermilion) 80%, var(--gold))" />
          <stop offset="1" stopColor="#2a0a0a" />
        </radialGradient>
        <linearGradient id={`${id}shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a0408" stopOpacity="0.85" />
          <stop offset="0.38" stopColor="#0a0408" stopOpacity="0.12" />
          <stop offset="1" stopColor="#0a0408" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}vignette`} cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.55" stopColor="#05070c" stopOpacity="0" />
          <stop offset="1" stopColor="#05070c" stopOpacity="0.8" />
        </radialGradient>
      </defs>

      {/* Hide */}
      {scales.map(({ key, x, y, turn, tone, size }) => (
        <g key={key} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn.toFixed(1)}) scale(${size.toFixed(2)})`}>
          <path d={SCALE} fill={url(tone)} stroke="#05080c" strokeWidth="2" />
          <path d="M-17 4C-14 13-8 17 0 18.5 8 17 14 13 17 4" fill="none" stroke="#fff" strokeOpacity={tone === "dim" ? 0.08 : tone === "mid" ? 0.2 : 0.42} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M-9-6C-5-9 5-9 9-6" fill="none" stroke="#05080c" strokeOpacity="0.3" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ))}

      {/* Socket and lids */}
      <path d={ALMOND} fill="#05080c" stroke="#05080c" strokeWidth="34" strokeLinejoin="round" opacity="0.7" />
      <path d={ALMOND} fill={url("lid")} stroke={url("lid")} strokeWidth="17" strokeLinejoin="round" />
      <path d="M30 122C92 34 302 14 376 92" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="2" />
      <g fill="none" stroke="#05080c" strokeOpacity="0.4" strokeWidth="2">
        <path d="M44 124C106 62 292 46 360 98M66 126C128 88 276 78 338 104M60 142C130 194 296 180 350 126M92 144C150 170 270 162 318 134" />
      </g>

      {/* Eyeball */}
      <g clipPath={url("lids")}>
        <rect width="400" height="240" fill={url("ball")} />
        <g fill="none" stroke="#3a0a10" strokeOpacity="0.55" strokeWidth="1.5">
          <path d="M36 128c18-6 28 2 44-4M58 116c10 2 16-6 28-4M52 140c14 4 24-2 36 4M372 100c-16-2-24 6-40 2M356 118c-12-2-18 6-30 4M350 88c-10 2-16-4-26 0" />
        </g>
        <g ref={iris} className="transition-transform duration-200 ease-out">
          <circle cx="200" cy="122" r="98" fill={url("iris")} />
          <g strokeLinecap="round">
            {Array.from({ length: 72 }, (_, i) => (
              <path
                key={i}
                d={`M200 ${72 - ((i * 5) % 11)}V${30 + ((i * 7) % 13)}`}
                stroke={i % 3 ? "color-mix(in oklab, var(--vermilion) 75%, #2a0a0a)" : "#fff4c4"}
                strokeOpacity={i % 3 ? 0.55 : 0.7}
                strokeWidth={i % 2 ? 1.2 : 2.4}
                transform={`rotate(${i * 5} 200 122)`}
              />
            ))}
          </g>
          <circle cx="200" cy="122" r="97" fill="none" stroke="#1a0508" strokeOpacity="0.7" strokeWidth="5" />
          <g key={hurt}>
            <path d="M200 22c30 44 30 156 0 200-30-44-30-156 0-200Z" fill="var(--vermilion)" fillOpacity="0.5" />
            <path d="M200 26c21 44 21 148 0 192-21-44-21-148 0-192Z" fill="#070508" />
            <path d="M196 60c-8 36-8 88 0 124" fill="none" stroke="var(--vermilion)" strokeOpacity="0.5" strokeWidth="2" />
            {hurt > 0 ? (
              <animateTransform attributeName="transform" type="translate" values="0 0;-10 0;10 0;-5 0;0 0" dur="0.35s" />
            ) : null}
          </g>
        </g>
        <rect width="400" height="240" fill={url("shade")} />
        {/* Reflections stay put while the iris moves */}
        <path d="M226 62c18-6 40-2 50 12-14-2-32 0-44 8-8-4-10-14-6-20Z" fill="#fff" fillOpacity="0.88" />
        <ellipse cx="160" cy="164" rx="13" ry="6" fill="#fff" fillOpacity="0.4" transform="rotate(-18 160 164)" />
        <path d="M44 138c72 80 262 68 322-28" fill="none" stroke="#fff" strokeOpacity="0.32" strokeWidth="3" />
      </g>

      {/* Brow */}
      {horns.map(([x, y, turn, size]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`} stroke="#05080c" strokeWidth="2" strokeLinejoin="round">
          <path d="M-19 9C-16-10-6-26 12-38 13-22 17-6 20 7 8 15-8 16-19 9Z" fill={url("horn")} />
          <path d="M12-38C13-22 17-6 20 7c-5 3-10 5-15 6 4-16 7-34 7-51Z" fill="#05080c" fillOpacity="0.35" stroke="none" />
          <path d="M-9 4C-6-8 0-18 7-26" fill="none" stroke="#fff" strokeOpacity="0.55" strokeLinecap="round" />
        </g>
      ))}

      <rect width="400" height="240" fill={url("vignette")} />
      <g fill="var(--gold)">
        {[[34, 214], [92, 226], [308, 224], [364, 206], [344, 232]].map(([x, y], i) => (
          <circle key={x} cx={x} cy={y} r={1.6 + (i % 3) * 0.5} className="animate-fantasy-rise motion-reduce:hidden" style={{ animationDelay: `${i * -0.7}s` }} />
        ))}
      </g>
    </svg>
  )
}
