import * as React from "react"

import { playFx, pop, prefersReducedMotion } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const GAZE_MS = 1700

/** Swirls when touched, then clears to show one of its answers. */
function CrystalBall({
  label = "Ask the crystal ball",
  answers,
  prompt,
  onAnswer,
  disabled,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children" | "onClick"> & {
  label?: string
  answers: React.ReactNode[]
  /** Shown before the first question. */
  prompt?: React.ReactNode
  onAnswer?: (index: number) => void
}) {
  const [answer, setAnswer] = React.useState<number | null>(null)
  const [gazing, setGazing] = React.useState(false)
  const timers = React.useRef<number[]>([])
  const id = React.useId()

  React.useEffect(() => () => timers.current.forEach(window.clearTimeout), [])

  function gaze(event: React.MouseEvent) {
    if (gazing) return
    const ball = event.currentTarget
    const reduced = prefersReducedMotion()
    setGazing(true)
    playSfx("rune", ball)
    timers.current = [
      window.setTimeout(() => playSfx("whoosh", ball), 500),
      window.setTimeout(() => playSfx("rune", ball), 1000),
      window.setTimeout(
        () => {
          // Never the same answer twice in a row.
          const jump = 1 + Math.floor(Math.random() * Math.max(answers.length - 1, 1))
          const next = answer === null ? Math.floor(Math.random() * answers.length) : (answer + jump) % answers.length
          playSfx("chime", ball)
          playFx("motes", ball)
          pop(ball, 0.05)
          setAnswer(next)
          setGazing(false)
          onAnswer?.(next)
        },
        reduced ? 0 : GAZE_MS
      ),
    ]
  }

  return (
    <button
      type="button"
      data-slot="fantasy-crystal-ball"
      data-state={gazing ? "gazing" : answer === null ? "idle" : "answered"}
      aria-label={label}
      aria-disabled={gazing || undefined}
      disabled={disabled}
      onClick={gaze}
      className={cn("group/ball relative block w-60 max-w-full cursor-pointer rounded-[45%] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50", className)}
      {...props}
    >
      <style href="fantasy-crystal-ball" precedence="default">{`
        @keyframes fantasy-ball-swirl { to { transform: rotate(360deg) } }
      `}</style>
      <svg aria-hidden viewBox="0 0 240 280" className="block w-full overflow-visible">
        <defs>
          <radialGradient id={`${id}-glass`} cx="0.35" cy="0.28" r="0.8">
            <stop offset="0" stopColor="white" stopOpacity="0.65" />
            <stop offset="0.3" stopColor="white" stopOpacity="0.08" />
            <stop offset="0.75" stopColor="var(--lapis)" stopOpacity="0.05" />
            <stop offset="1" stopColor="var(--lapis-ink)" stopOpacity="0.6" />
          </radialGradient>
          <radialGradient id={`${id}-deep`}>
            <stop offset="0" stopColor="color-mix(in oklab, var(--amethyst) 60%, var(--ink))" />
            <stop offset="1" stopColor="color-mix(in oklab, var(--lapis) 35%, #0a0e1c)" />
          </radialGradient>
          <clipPath id={`${id}-sphere`}>
            <circle cx="120" cy="118" r="98" />
          </clipPath>
          <filter id={`${id}-blur`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="11" />
          </filter>
        </defs>
        <circle cx="120" cy="118" r="110" className="animate-fantasy-glow fill-amethyst-ink blur-xl motion-reduce:animate-none" fillOpacity="0.32" />
        <circle cx="120" cy="118" r="98" fill={`url(#${id}-deep)`} />
        <g clipPath={`url(#${id}-sphere)`}>
          <g filter={`url(#${id}-blur)`} className={cn("transition-opacity duration-500", answer !== null && !gazing ? "opacity-55" : "opacity-95")}>
            <g className="origin-[120px_118px] motion-safe:[animation:fantasy-ball-swirl_16s_linear_infinite]" style={gazing ? { animationDuration: "1.1s" } : undefined}>
              <path d="M120 30c50 0 88 36 82 82-20-40-60-50-96-34-30 14-44 4-46-10 10-24 34-38 60-38Z" className="fill-lapis-ink" fillOpacity="0.85" />
              <path d="M120 206c-50 0-88-36-82-82 20 40 60 50 96 34 30-14 44-4 46 10-10 24-34 38-60 38Z" className="fill-amethyst-ink" fillOpacity="0.85" />
            </g>
            <g className="origin-[120px_118px] motion-safe:[animation:fantasy-ball-swirl_11s_linear_infinite_reverse]" style={gazing ? { animationDuration: "0.8s" } : undefined}>
              <ellipse cx="160" cy="84" rx="38" ry="20" className="fill-gold" fillOpacity="0.6" />
              <ellipse cx="76" cy="150" rx="34" ry="18" fill="#fff" fillOpacity="0.5" />
            </g>
          </g>
          <g className="fill-white">
            {[[70, 70, 1], [172, 60, 0.7], [180, 150, 1.1], [58, 140, 0.8], [120, 190, 0.9]].map(([x, y, s], i) => (
              <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
                <path d="M0-6C.6-1.8 1.8-.6 6 0 1.8.6.6 1.8 0 6-.6 1.8-1.8.6-6 0-1.8-.6-.6-1.8 0-6Z" className="animate-fantasy-twinkle motion-reduce:animate-none" style={{ animationDelay: `${i * -600}ms` }} />
              </g>
            ))}
          </g>
        </g>
        <circle cx="120" cy="118" r="98" fill={`url(#${id}-glass)`} className="stroke-metal/70" strokeWidth="1.5" />
        <path d="M52 92c8-28 28-46 54-52" className="fill-none stroke-white/80" strokeWidth="6" strokeLinecap="round" />
        {/* A slender stand: two curved arms meeting under the sphere */}
        <g className="fill-none stroke-metal" strokeWidth="4" strokeLinecap="round">
          <path d="M34 168c12 34 44 56 86 56s74-22 86-56" />
          <path d="M34 168c-8-4-8-14 0-16s10 8 4 10M206 168c8-4 8-14 0-16s-10 8-4 10" strokeWidth="3" />
          <path d="M120 224v14M120 240c-26 0-40 8-46 26M120 240c26 0 40 8 46 26" />
          <path d="M60 270h120" strokeWidth="5" />
        </g>
        <path d="M120 218c2.4 14 7 18 21 21-14 2.6-18.6 7-21 21-2.4-14-7-18.4-21-21 14-3 18.6-7 21-21Z" className="fill-gold" />
      </svg>
      <span
        role="status"
        className={cn(
          "absolute inset-x-[19%] top-[42%] -translate-y-1/2 text-center font-display text-xl font-semibold leading-tight text-white transition-[opacity,scale,filter] duration-500 [text-shadow:0_1px_8px_rgb(0_0_0/0.85),0_0_2px_rgb(0_0_0/0.9)] motion-reduce:transition-none",
          gazing && "scale-75 opacity-0 blur-sm"
        )}
      >
        {answer === null ? prompt : answers[answer]}
      </span>
    </button>
  )
}

export { CrystalBall }
