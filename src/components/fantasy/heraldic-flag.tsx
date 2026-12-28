import * as React from "react"

import { divisions, type Division, type Tincture } from "@/components/fantasy/coat-of-arms"
import { Glyph, type GlyphName } from "@/components/fantasy/glyph"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const SLICES = 30
const WIDTH = 150
// Half waves along the cloth.
const WAVES = 1.8
const CLOTH = `M0 0H${WIDTH}L${WIDTH - 24} 48 ${WIDTH} 96H0Z`

/** Cloth in the wind. Pass the pointer over it to call a gust. */
function HeraldicFlag({
  label,
  primary = "lapis",
  secondary = "ink",
  division = "plain",
  charge = "star",
  chargeColor = "gold",
  wind = 1,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  primary?: Tincture
  secondary?: Tincture
  division?: Division
  charge?: GlyphName
  chargeColor?: Tincture
  /** 0 hangs still, 1 is a breeze, 2 is a storm. */
  wind?: number
}) {
  const id = React.useId()
  const step = WIDTH / SLICES

  function gust(event: React.PointerEvent<HTMLDivElement>) {
    playSfx("whoosh", event.currentTarget)
    for (const animation of event.currentTarget.getAnimations({ subtree: true })) {
      animation.updatePlaybackRate(2.6)
      window.setTimeout(() => animation.updatePlaybackRate(1), 1100)
    }
  }

  return (
    <div
      role="img"
      aria-label={label}
      data-slot="fantasy-heraldic-flag"
      onPointerEnter={gust}
      className={cn("w-64", className)}
      {...props}
    >
      <style href="fantasy-heraldic-flag" precedence="default">{`
        @keyframes fantasy-flag-wave {
          from { transform: translateY(calc(var(--reach) * -1)) }
          to { transform: translateY(var(--reach)) }
        }
        @keyframes fantasy-flag-slope {
          from { transform: skewY(calc(var(--slope) * -1)) }
          to { transform: skewY(var(--slope)) }
        }
        @keyframes fantasy-flag-shade { from { opacity: 0 } to { opacity: 0.34 } }
        .flag-slice, .flag-slope, .flag-shade { animation: fantasy-flag-wave var(--beat) cubic-bezier(0.37, 0, 0.63, 1) calc(var(--beat) * var(--phase)) infinite alternate }
        .flag-slope, .flag-shade { animation-delay: calc(var(--beat) * (var(--phase) + 0.5)) }
        .flag-slope { animation-name: fantasy-flag-slope; transform-box: view-box }
        .flag-shade { animation-name: fantasy-flag-shade }
        @media (prefers-reduced-motion: reduce) { .flag-slice, .flag-slope, .flag-shade { animation-play-state: paused } }
      `}</style>
      <svg aria-hidden viewBox="0 0 190 210" className="block w-full overflow-visible" strokeLinejoin="round">
        <defs>
          <clipPath id={`${id}cloth`}>
            <path d={CLOTH} />
          </clipPath>
          <g id={`${id}art`}>
            <g clipPath={`url(#${id}cloth)`}>
              <rect width={WIDTH} height="96" fill={`var(--${primary})`} />
              <path d={divisions[division]} transform={`scale(${WIDTH / 100} 0.96)`} fill={`var(--${secondary})`} />
              <path d={CLOTH} fill="none" stroke="var(--metal)" strokeWidth="5" />
              <path d={`M7 7H${WIDTH - 12}L${WIDTH - 32} 48 ${WIDTH - 12} 89H7Z`} fill="none" stroke="var(--metal)" strokeWidth="0.8" />
            </g>
            <Glyph name={charge} x="36" y="20" width="56" height="56" className="size-[56px]" style={{ color: `var(--${chargeColor})` }} />
          </g>
          {Array.from({ length: SLICES }, (_, i) => (
            <clipPath key={i} id={`${id}s${i}`}>
              <rect x={i * step - 0.4} y="-20" width={step + 0.8} height="140" />
            </clipPath>
          ))}
        </defs>
        <ellipse cx="18" cy="204" rx="16" ry="4" fill="#000" fillOpacity="0.25" />
        <path d="M16 16h4v188h-4Z" fill="var(--metal)" />
        <path d="M18 16h2v188h-2Z" fill="#000" fillOpacity="0.25" />
        <path d="M18-4C19 5 21 8 28 9 21 10 19 13 18 22 17 13 15 10 8 9 15 8 17 5 18-4Z" fill="var(--gold)" />
        <circle cx="18" cy="124" r="3.5" fill="var(--metal)" />
        <circle cx="18" cy="24" r="3.5" fill="var(--metal)" />
        <g transform="translate(20 26)">
          {Array.from({ length: SLICES }, (_, i) => {
            const share = i / SLICES
            const reach = share ** 0.8 * 8 * wind
            const style = {
              "--reach": `${reach.toFixed(2)}px`,
              // The slope trails the height by half a beat, which keeps the slices joined.
              "--slope": `${Math.atan((reach * Math.PI * WAVES) / WIDTH).toFixed(3)}rad`,
              "--beat": `${(1.1 / Math.max(wind, 0.4) ** 0.5).toFixed(2)}s`,
              "--phase": (WAVES * share - 4).toFixed(3),
            } as React.CSSProperties
            return (
              <g key={i} className="flag-slice" style={style}>
                <g className="flag-slope" style={{ transformOrigin: `${i * step}px 48px` }}>
                  <g clipPath={`url(#${id}s${i})`}>
                    <use href={`#${id}art`} />
                    <path d={CLOTH} fill="#000" className="flag-shade" />
                  </g>
                </g>
              </g>
            )
          })}
        </g>
      </svg>
    </div>
  )
}

export { HeraldicFlag }
