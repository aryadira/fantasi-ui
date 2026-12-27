import * as React from "react"

import { playFx } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

/** Announces a new act: a star opens, lines draw, the title rises letter by letter. */
function ChapterTitle({
  act,
  title,
  subtitle,
  as: Heading = "h2",
  replayLabel = "Replay",
  onReplay,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "title"> & {
  act?: React.ReactNode
  title: string
  subtitle?: React.ReactNode
  as?: "h1" | "h2" | "h3"
  /** Set to an empty string to hide the button. */
  replayLabel?: string
  onReplay?: () => void
}) {
  const [take, setTake] = React.useState(0)
  const star = React.useRef<HTMLSpanElement>(null)
  const root = React.useRef<HTMLDivElement>(null)
  const [seen, setSeen] = React.useState(false)

  React.useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setSeen(true)
      observer.disconnect()
    }, { threshold: 0.4 })
    observer.observe(root.current!)
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    if (!seen) return
    playSfx("chime", star.current, { auto: true })
    const timer = window.setTimeout(() => playFx("motes", root.current, { color: "gold", amount: 1.4 }), 700)
    return () => window.clearTimeout(timer)
  }, [seen, take])

  const letters = Array.from(title)
  const words = title.split(" ")
  const pace = Math.min(55, 900 / letters.length)
  let index = 0

  const line = (side: "left" | "right") => (
    <span
      className={cn(
        "chapter-line h-px flex-1 from-transparent to-metal",
        side === "left" ? "origin-right bg-linear-to-r" : "origin-left bg-linear-to-l"
      )}
    />
  )

  return (
    <div
      ref={root}
      data-slot="fantasi-chapter-title"
      className={cn("relative isolate w-full py-6 text-center", !seen && "[&_*]:[animation-play-state:paused]", className)}
      {...props}
    >
      <style href="fantasi-chapter-title" precedence="default">{`
        @keyframes fantasi-chapter-letter { from { opacity: 0; translate: 0 0.5em; filter: blur(8px) } }
        @keyframes fantasi-chapter-line { from { scale: 0 1 } }
        @keyframes fantasi-chapter-star { from { scale: 0; rotate: -180deg } }
        @keyframes fantasi-chapter-fade { from { opacity: 0; letter-spacing: 0.5em } }
        .chapter-letter { display: inline-block; animation: fantasi-chapter-letter calc(800ms * var(--realm-tempo, 1)) cubic-bezier(0.2, 0.8, 0.2, 1) backwards }
        .chapter-line { animation: fantasi-chapter-line calc(900ms * var(--realm-tempo, 1)) cubic-bezier(0.2, 0.8, 0.2, 1) 200ms backwards }
        .chapter-star { animation: fantasi-chapter-star calc(700ms * var(--realm-tempo, 1)) cubic-bezier(0.2, 1.3, 0.4, 1) backwards }
        .chapter-fade { animation: fantasi-chapter-fade calc(900ms * var(--realm-tempo, 1)) ease-out backwards }
        @media (prefers-reduced-motion: reduce) { .chapter-letter, .chapter-line, .chapter-star, .chapter-fade { animation: none } }
      `}</style>
      <span aria-hidden className="absolute inset-x-[8%] inset-y-0 -z-10 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--realm-glow)_16%,transparent),transparent)]" />
      <div key={take}>
        {act ? (
          <p className="chapter-fade font-semibold tracking-[0.22em] text-metal-ink" style={{ animationDelay: "350ms" }}>
            {act}
          </p>
        ) : null}
        <div aria-hidden className="mx-auto my-3 flex max-w-md items-center gap-3">
          {line("left")}
          <span className="chapter-star realm-pip size-2.5 bg-metal" />
          <span ref={star} className="chapter-star realm-ornament size-7 bg-gold" />
          <span className="chapter-star realm-pip size-2.5 bg-metal" />
          {line("right")}
        </div>
        <Heading className="font-display text-[clamp(2rem,9cqw,4rem)] font-bold leading-[1.05] text-foreground">
          <span className="sr-only">{title}</span>
          <span aria-hidden>
            {words.map((word, w) => (
              <React.Fragment key={w}>
                <span className="inline-block whitespace-nowrap">
                  {Array.from(word).map((letter, i) => (
                    <span key={i} className="chapter-letter" style={{ animationDelay: `${450 + index++ * pace}ms` }}>
                      {letter}
                    </span>
                  ))}
                </span>{" "}
              </React.Fragment>
            ))}
          </span>
        </Heading>
        <div aria-hidden className="mx-auto my-4 flex max-w-64 items-center gap-2">
          {line("left")}
          <span className="chapter-star realm-pip size-2 bg-metal" />
          {line("right")}
        </div>
        {subtitle ? (
          <p className="chapter-fade text-lg text-muted-foreground" style={{ animationDelay: `${700 + letters.length * pace}ms`, letterSpacing: 0 }}>
            {subtitle}
          </p>
        ) : null}
      </div>
      {replayLabel ? (
        <button
          type="button"
          onClick={() => {
            setTake(take + 1)
            onReplay?.()
          }}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-metal/60 px-4 py-1 text-sm font-semibold text-muted-foreground outline-none transition-colors hover:border-metal hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13.500 8a5.500 5.500 0 1 1-1.700-4M12.500 1v3.500H9" />
          </svg>
          {replayLabel}
        </button>
      ) : null}
    </div>
  )
}

export { ChapterTitle }
