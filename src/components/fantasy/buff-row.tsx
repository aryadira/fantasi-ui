import * as React from "react"
import { Tooltip } from "radix-ui"

import { playFx } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"
import { Glyph, type GlyphName } from "@/components/fantasy/glyph"

type Buff = {
  id: string
  label: string
  description?: React.ReactNode
  glyph: GlyphName
  tone?: "vermilion" | "verdigris" | "lapis" | "amethyst" | "gold"
  /** Harmful effects hang point down in a thorned setting. */
  harmful?: boolean
  /** Milliseconds it lasts. Leave out for permanent effects. */
  duration?: number
  stacks?: number
}

function Pendant({
  buff,
  onExpire,
  secondsLabel,
}: {
  buff: Buff
  onExpire?: (id: string) => void
  secondsLabel: (seconds: number) => string
}) {
  const { id, label, description, glyph, harmful, duration, stacks } = buff
  const tone = buff.tone ?? (harmful ? "vermilion" : "verdigris")
  const [left, setLeft] = React.useState(duration ?? 0)
  const node = React.useRef<HTMLButtonElement>(null)
  const expire = React.useRef(onExpire)
  React.useEffect(() => {
    expire.current = onExpire
  })

  React.useEffect(() => {
    if (!duration) return
    const end = performance.now() + duration
    const interval = window.setInterval(() => {
      const rest = Math.max(0, end - performance.now())
      setLeft(rest)
      if (rest > 0) return
      window.clearInterval(interval)
      playSfx("spend", node.current, { auto: true })
      playFx("puff", node.current)
      expire.current?.(id)
    }, 200)
    return () => window.clearInterval(interval)
  }, [duration, id])

  const seconds = Math.ceil(left / 1000)
  const name = [label, stacks && stacks > 1 ? `×${stacks}` : "", duration ? secondsLabel(seconds) : ""].filter(Boolean).join(", ")

  return (
    <li className="origin-top animate-fantasy-sway motion-reduce:animate-none" style={{ animationDelay: `${-id.length * 430}ms` }}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <button
            ref={node}
            type="button"
            aria-label={name}
            className={cn(
              "relative block w-11 cursor-help rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring",
              duration && seconds <= 5 && "animate-fantasy-glow [animation-duration:500ms] motion-reduce:animate-none"
            )}
          >
            <svg aria-hidden viewBox="0 0 44 60" className="block w-full overflow-visible">
              <path d="M22 0v13" stroke="color-mix(in oklab, var(--metal) 50%, var(--metal-ink))" strokeWidth="1.2" />
              {harmful ? (
                <path d="M22 12l5 4 7-2 2 7 6 5-2 9-8 9-10 14-10-14-8-9-2-9 6-5 2-7 7 2Z" fill="var(--metal)" />
              ) : (
                <path d="M22 11l3 4-3 4-3-4Z" fill="var(--metal)" />
              )}
              <circle cx="22" cy="34" r="18.5" fill={`var(--${tone})`} fillOpacity="0.92" />
              <path d="M22 15.5A18.5 18.5 0 0 1 40.5 34h-37A18.5 18.5 0 0 1 22 15.5Z" fill="white" fillOpacity="0.18" />
              <circle cx="22" cy="34" r="19.5" fill="none" stroke="rgb(0 0 0 / 0.4)" strokeWidth="2.5" />
              <circle
                cx="22" cy="34" r="19.5" pathLength={1} fill="none" stroke="var(--vellum)" strokeWidth="2.2" strokeLinecap="round"
                strokeDasharray={duration ? `${left / duration} 1` : undefined} transform="rotate(-90 22 34)"
              />
            </svg>
            <Glyph name={glyph} className={cn("absolute left-1/2 top-[57%] size-5 -translate-1/2", tone === "gold" ? "text-vermilion" : "text-white")} />
            {stacks && stacks > 1 ? (
              <span aria-hidden className="absolute -right-1 top-[68%] rounded-full bg-button px-1.5 text-xs font-bold leading-4.5 text-button-ink shadow">
                {stacks}
              </span>
            ) : null}
          </button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content side="bottom" sideOffset={6} collisionPadding={12} className="realm-round z-50 max-w-64 animate-fantasy-arrive border border-metal/60 bg-popover px-4 py-3 text-popover-foreground shadow-[0_8px_24px_rgb(0_0_0/0.35)] [--notch:5px] motion-reduce:animate-none">
            <p className="font-display text-lg font-semibold leading-tight">{label}</p>
            {description ? <p className="mt-0.5 leading-snug text-muted-foreground">{description}</p> : null}
            {duration ? <p className="mt-1 text-sm font-semibold tabular-nums text-metal-ink">{secondsLabel(seconds)}</p> : null}
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </li>
  )
}

/** Status effects worn as charms on one fine chain. */
function BuffRow({
  label = "Status effects",
  buffs,
  onExpire,
  secondsLabel = (seconds) => `${seconds}s left`,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label?: string
  buffs: Buff[]
  /** Called when a timed effect runs out, so you can remove it. */
  onExpire?: (id: string) => void
  secondsLabel?: (seconds: number) => string
}) {
  return (
    <Tooltip.Provider delayDuration={150}>
      <div data-slot="fantasy-buff-row" className={cn("inline-block max-w-full", className)} {...props}>
        <span aria-hidden className="flex items-center">
          <span className="realm-pip size-3.5 shrink-0 bg-[color-mix(in_oklab,var(--metal)_50%,var(--metal-ink))]" />
          <span className="h-px flex-1 bg-[color-mix(in_oklab,var(--metal)_50%,var(--metal-ink))]" />
          <span className="realm-pip size-3.5 shrink-0 bg-[color-mix(in_oklab,var(--metal)_50%,var(--metal-ink))]" />
        </span>
        <ul aria-label={label} className="-mt-[7px] flex min-h-16 min-w-24 flex-wrap justify-center gap-x-3 px-5">
          {buffs.map((buff) => (
            <Pendant key={buff.id} buff={buff} onExpire={onExpire} secondsLabel={secondsLabel} />
          ))}
        </ul>
      </div>
    </Tooltip.Provider>
  )
}

export { BuffRow, type Buff }
