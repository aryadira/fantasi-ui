import * as React from "react"

import { Glyph, type GlyphName } from "@/components/fantasy/glyph"
import { cn } from "@/lib/utils"

const tones = {
  metal: "var(--muted-foreground)",
  verdigris: "var(--verdigris)",
  lapis: "var(--lapis)",
  amethyst: "var(--amethyst)",
  vermilion: "var(--vermilion)",
  gold: "var(--gold)",
}

const sizes = { sm: "size-16 text-xs", md: "size-24 text-sm", lg: "size-36 text-lg" }

const statuses = {
  online: { color: "bg-verdigris", label: "Online" },
  away: { color: "bg-gold", label: "Away" },
  busy: { color: "bg-vermilion", label: "Busy" },
  offline: { color: "bg-muted-foreground", label: "Offline" },
}

/** A round portrait in a jeweled ring. The ring can fill up with progress. */
function Portrait({
  name,
  src,
  glyph = "helm",
  level,
  levelLabel = "Level",
  progress,
  status,
  statusLabel,
  tone = "lapis",
  size = "md",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  name: string
  src?: string
  /** Stands in while there is no picture. */
  glyph?: GlyphName
  level?: number
  levelLabel?: string
  /** From 0 to 1, drawn around the frame. */
  progress?: number
  status?: keyof typeof statuses
  statusLabel?: string
  tone?: keyof typeof tones
  size?: keyof typeof sizes
}) {
  const [failed, setFailed] = React.useState(false)
  const filled = progress === undefined ? undefined : Math.min(Math.max(progress, 0), 1)
  const spoken = [
    name,
    level === undefined ? null : `${levelLabel} ${level}`,
    filled === undefined ? null : `${Math.round(filled * 100)}%`,
    status ? (statusLabel ?? statuses[status].label) : null,
  ]

  return (
    <div
      role="img"
      aria-label={spoken.filter(Boolean).join(", ")}
      data-slot="fantasy-portrait"
      className={cn("relative inline-block shrink-0 drop-shadow-[0_6px_8px_rgb(0_0_0/0.3)]", sizes[size], className)}
      style={{ "--tone": tones[tone] } as React.CSSProperties}
      {...props}
    >
      <span className="absolute inset-[9%] grid place-items-center overflow-hidden rounded-full bg-[linear-gradient(135deg,color-mix(in_oklab,var(--tone)_35%,#10141f),var(--tone)_62%,color-mix(in_oklab,var(--tone)_60%,white))]">
        {src && !failed ? (
          <img src={src} alt="" onError={() => setFailed(true)} className="size-full object-cover" />
        ) : (
          <>
            <span className="absolute inset-[10%] rounded-full border border-white/30" />
            <Glyph name={glyph} className="h-auto w-[58%] text-vellum" />
          </>
        )}
      </span>
      <svg viewBox="0 0 100 100" className={cn("absolute inset-0 size-full overflow-visible fill-none", status === "offline" && "saturate-50")}>
        <circle cx="50" cy="50" r="45" className="stroke-[color-mix(in_oklab,var(--ink)_70%,#000)]" strokeWidth="6" />
        {filled === undefined ? null : (
          <circle
            cx="50"
            cy="50"
            r="45"
            pathLength="100"
            strokeDasharray={`${filled * 100} 100`}
            strokeWidth="4"
            transform="rotate(-90 50 50)"
            className={cn("stroke-gold transition-[stroke-dasharray] duration-700 ease-out motion-reduce:transition-none", filled === 0 && "opacity-0")}
          />
        )}
        <circle cx="50" cy="50" r="48.5" className="stroke-metal" strokeWidth="1.8" />
        <circle cx="50" cy="50" r="41.5" className="stroke-metal" strokeWidth="1.2" />
        {[0, 90, 270].map((angle) => (
          <path
            key={angle}
            d="M50-6c1.4 6 3 7.6 8 9-5 1.4-6.6 3-8 9-1.4-6-3-7.6-8-9 5-1.4 6.6-3 8-9Z"
            transform={`rotate(${angle} 50 50)`}
            className="fill-metal stroke-[color-mix(in_oklab,var(--ink)_70%,#000)]"
            strokeWidth="1"
          />
        ))}
      </svg>
      {status ? (
        <span className={cn("absolute right-[5%] top-[5%] size-[21%] rounded-full border-2 border-metal bg-(image:--realm-sheen)", statuses[status].color)} />
      ) : null}
      {level === undefined ? null : (
        <span className="absolute bottom-0 left-1/2 min-w-[2.6em] -translate-x-1/2 translate-y-1/4 rounded-full border border-metal bg-button px-[0.6em] py-[0.25em] text-center font-bold tabular-nums leading-none text-button-ink">
          {level}
        </span>
      )}
    </div>
  )
}

export { Portrait }
