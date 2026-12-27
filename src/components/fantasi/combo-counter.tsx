import * as React from "react"

import { playFx, prefersReducedMotion } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const tones = ["lapis", "verdigris", "amethyst", "vermilion"]
const defaultRanks = [
  { from: 1, name: "Nice" },
  { from: 5, name: "Fierce" },
  { from: 10, name: "Savage" },
  { from: 20, name: "Mythic" },
]

/** A streak cut by a blade. It grows with each hit and burns away when you stop. */
function ComboCounter({
  count,
  timeout = 2500,
  onBreak,
  hitsLabel = "hits",
  ranks = defaultRanks,
  sound = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  count: number
  /** Milliseconds after the last hit before the streak breaks. */
  timeout?: number
  /** Called when time runs out. Set the count back to 0 here. */
  onBreak?: () => void
  hitsLabel?: string
  /** Names for growing streaks, from low to high. */
  ranks?: { from: number; name: string }[]
  sound?: boolean
}) {
  const number = React.useRef<HTMLSpanElement>(null)
  const previous = React.useRef(count)
  const breakRef = React.useRef(onBreak)
  React.useEffect(() => {
    breakRef.current = onBreak
  })
  const rankOf = (hits: number) => ranks.filter((rank) => hits >= rank.from).length - 1
  const level = rankOf(count)
  const tone = tones[Math.min(Math.max(level, 0), tones.length - 1)]

  React.useEffect(() => {
    const before = previous.current
    previous.current = count
    if (count > before) {
      const promoted = level > 0 && rankOf(before) !== level
      if (sound) playSfx(promoted ? "crit" : "clash", number.current, { auto: true })
      playFx(promoted ? "burst" : "sparks", number.current, { color: tone })
      if (!prefersReducedMotion())
        number.current?.animate([{ scale: 1.7, rotate: "-8deg" }, { scale: 0.92, offset: 0.6 }, { scale: 1 }], { duration: 260, easing: "ease-out" })
    } else if (count === 0 && before > 0 && sound) playSfx("extinguish", number.current, { auto: true })
    if (count === 0) return
    const timer = window.setTimeout(() => breakRef.current?.(), timeout)
    return () => window.clearTimeout(timer)
    // Only a new hit restarts the clock.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, timeout])

  return (
    <div
      data-slot="fantasi-combo-counter"
      data-state={count > 0 ? "active" : "idle"}
      className={cn("relative isolate inline-grid h-36 w-72 max-w-full place-items-center transition-opacity duration-300", count === 0 && "opacity-60", className)}
      {...props}
    >
      <svg aria-hidden viewBox="0 0 288 144" preserveAspectRatio="none" className="absolute inset-0 -z-10 size-full overflow-visible">
        <g fill={`var(--${tone})`} className="transition-[fill] duration-300">
          <path d="M0 122C64 62 176 22 288 6 214 46 132 98 24 138c10-8 16-14 22-20-16 4-32 6-46 4Z" />
          <path d="M200 74c30-14 52-28 70-46-14 30-38 48-70 58ZM12 84c18-16 38-28 62-36-16 16-34 28-62 36Z" fillOpacity="0.55" />
        </g>
        <path d="M0 122C64 62 176 22 288 6 196 38 104 76 30 118Z" fill="white" fillOpacity="0.3" />
        {count > 0 ? (
          <path
            key={count}
            d="M4 134C88 74 180 34 286 12" pathLength={1} fill="none" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1"
            className="drop-shadow-[0_0_4px_var(--gold)]"
            style={{ animation: `fantasi-fuse ${timeout}ms linear forwards` }}
          />
        ) : null}
      </svg>
      <div role="status" className="-rotate-6 text-center text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.75),0_0_10px_rgb(0_0_0/0.45)]">
        <span ref={number} className="block font-display font-bold leading-[0.9] tabular-nums" style={{ fontSize: `${Math.min(58 + Math.max(level, 0) * 9, 86)}px` }}>
          {count}
        </span>
        <span className="block font-bold leading-tight">
          {hitsLabel}
          {level >= 0 ? `, ${ranks[level].name}!` : ""}
        </span>
      </div>
      <style href="fantasi-combo-counter" precedence="default">
        {"@keyframes fantasi-fuse{to{stroke-dashoffset:1}}"}
      </style>
    </div>
  )
}

export { ComboCounter }
