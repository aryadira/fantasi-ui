import * as React from "react"

const LIDS = 96 // half height of the fully open eye

/** The dragon watches the pointer and closes its eye as it weakens. */
export function DragonEye({ openness, hurt }: { openness: number; hurt: number }) {
  const ref = React.useRef<SVGSVGElement>(null)
  const iris = React.useRef<SVGGElement>(null)
  const clipId = React.useId()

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

  const almond = "M20 120C90 20 310 0 380 100C320 210 110 230 20 120Z"

  return (
    <svg ref={ref} aria-hidden viewBox="0 0 400 240" className="block h-auto w-full overflow-hidden">
      <clipPath id={clipId}>
        <path
          d={almond}
          className="transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{
            transformOrigin: "200px 114px",
            transform: `scaleY(${Math.max(0.02, openness)})`,
          }}
        />
      </clipPath>
      {/* Scales */}
      <g className="fill-verdigris stroke-background" strokeWidth="3">
        {Array.from({ length: 9 }, (_, row) =>
          Array.from({ length: 12 }, (_, col) => {
            const x = col * 40 - 30 + (row % 2) * 20
            const y = row * 30 - 14
            return (
              <path
                key={`${row}-${col}`}
                d={`M${x} ${y}h40v14c0 14-12 20-20 26-8-6-20-12-20-26Z`}
                fillOpacity={0.35 + ((row * 5 + col * 3) % 7) / 14}
              />
            )
          })
        ).reverse()}
      </g>
      <path d={almond} className="fill-ink stroke-ink" strokeWidth="18" strokeLinejoin="round" opacity="0.85" />
      <path d={almond} className="fill-verdigris stroke-metal-ink" strokeWidth="2" />
      <g clipPath={`url(#${clipId})`}>
        <rect width="400" height="240" className="fill-vermilion" />
        <g ref={iris} className="transition-transform duration-200 ease-out">
          <circle cx="200" cy="112" r={LIDS} className="fill-gold" />
          <g className="stroke-vermilion" strokeWidth="2.5" opacity="0.6">
            {Array.from({ length: 36 }, (_, i) => (
              <path key={i} d="M200 50V22" transform={`rotate(${i * 10} 200 112)`} />
            ))}
          </g>
          <path
            key={hurt}
            d="M200 18c22 40 22 148 0 188-22-40-22-148 0-188Z"
            className="fill-[#0a1416]"
          >
            {hurt > 0 ? (
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 0;-10 0;10 0;-5 0;0 0"
                dur="0.35s"
              />
            ) : null}
          </path>
          <ellipse cx="238" cy="70" rx="16" ry="10" fill="rgb(255 255 255 / 0.75)" />
        </g>
      </g>
    </svg>
  )
}
