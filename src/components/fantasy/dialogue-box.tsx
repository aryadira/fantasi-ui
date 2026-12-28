import * as React from "react"

import { gleam, pop } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

type DialogueChoice = { label: React.ReactNode; value: string }

/** Give it a new `key` to restart the conversation with different lines. */
function DialogueBox({
  speaker,
  portrait,
  lines,
  choices = [],
  onChoice,
  onEnd,
  speed = 28,
  nextLabel = "Next",
  skipLabel = "Skip",
  variant = "box",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  speaker: string
  portrait?: React.ReactNode
  lines: string[]
  /** Shown after the last line has finished. */
  choices?: DialogueChoice[]
  onChoice?: (value: string) => void
  /** Called when the last line is dismissed and there are no choices. */
  onEnd?: () => void
  /** Milliseconds per character. */
  speed?: number
  /** "cinematic" drops the frame and centers the words over a scene. */
  variant?: "box" | "cinematic"
  nextLabel?: string
  skipLabel?: string
}) {
  const [index, setIndex] = React.useState(0)
  const [shown, setShown] = React.useState(0)
  const characters = Array.from(lines[index] ?? "")
  const length = characters.length
  const done = shown >= length
  const last = index >= lines.length - 1
  const paper = React.useRef<HTMLDivElement>(null)
  const face = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(length)
      return
    }
    const interval = window.setInterval(() => {
      setShown((count) => {
        if (count >= length) window.clearInterval(interval)
        return Math.min(count + 1, length)
      })
    }, speed)
    return () => window.clearInterval(interval)
  }, [index, length, speed])

  const typed = !done && shown > 0 && shown % 2 === 0 && characters[shown - 1].trim() !== ""

  React.useEffect(() => {
    if (!typed) return
    playSfx("type", paper.current, { auto: true })
    if (shown % 8 === 0) pop(face.current, 0.05)
  }, [typed, shown])

  function advance() {
    playSfx("press", paper.current)
    if (!done) return setShown(length)
    if (last) return onEnd?.()
    setShown(0)
    setIndex(index + 1)
  }

  const showChoices = done && last && choices.length > 0
  const showAdvance = !done || !last || (choices.length === 0 && onEnd !== undefined)

  if (variant === "cinematic")
    return (
      <div
        ref={paper}
        role="group"
        aria-label={speaker}
        data-slot="fantasy-dialogue-box"
        className={cn(
          "relative flex w-full flex-col items-center gap-4 bg-[linear-gradient(transparent,rgb(10_14_24/0.82)_45%)] px-6 pb-6 pt-16 text-center text-white",
          className
        )}
        {...props}
      >
        {showChoices ? (
          <ul className="grid w-full max-w-md gap-2 sm:absolute sm:bottom-full sm:right-6 sm:max-w-sm">
            {choices.map((choice, i) => (
              <li key={choice.value} className="animate-fantasy-arrive motion-reduce:animate-none" style={{ animationDelay: `${i * 70}ms` }}>
                <button
                  type="button"
                  onPointerMove={gleam}
                  onClick={() => {
                    playSfx("choose", paper.current)
                    onChoice?.(choice.value)
                  }}
                  className="realm-gleam relative flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-white/25 bg-[rgb(28_34_50/0.86)] py-2 pl-4 pr-6 text-left leading-snug outline-none transition-[background,color,translate] duration-200 hover:-translate-x-1 hover:bg-button hover:text-button-ink focus-visible:-translate-x-1 focus-visible:bg-button focus-visible:text-button-ink focus-visible:ring-2 focus-visible:ring-gold motion-reduce:transition-none"
                >
                  <span aria-hidden className="realm-pip size-3 shrink-0 bg-gold" />
                  {choice.label}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="font-display text-2xl font-bold leading-none text-[color-mix(in_oklab,var(--gold)_75%,white)]">{speaker}</p>
        <span aria-hidden className="realm-divider h-4 w-32 bg-[color-mix(in_oklab,var(--gold)_60%,transparent)]" />
        <p className="min-h-[4.2em] max-w-2xl text-xl leading-snug [text-shadow:0_1px_4px_rgb(0_0_0/0.7)]">
          <span aria-live="polite" className="sr-only">{lines[index]}</span>
          <span aria-hidden>
            {characters.slice(0, shown).join("")}
            <span className="invisible">{characters.slice(shown).join("")}</span>
          </span>
        </p>
        {showAdvance ? (
          <button
            type="button"
            onClick={advance}
            aria-label={done ? nextLabel : skipLabel}
            className="grid size-10 cursor-pointer place-items-center rounded-full text-gold outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span className={cn("realm-pip size-5 bg-current", done && "animate-fantasy-float motion-reduce:animate-none")} />
          </button>
        ) : (
          <span aria-hidden className="h-10" />
        )}
      </div>
    )

  return (
    <div
      role="group"
      aria-label={speaker}
      data-slot="fantasy-dialogue-box"
      className={cn("relative w-full pt-5", className)}
      {...props}
    >
      <p className="mat-metal absolute left-5 top-0 z-10 realm-round bg-metal px-5 py-1 font-display text-2xl font-semibold leading-tight text-ink [--notch:7px] [clip-path:polygon(0_0,100%_0,calc(100%-var(--realm-banner,10px))_50%,100%_100%,0_100%,var(--realm-banner,10px)_50%)]">
        {speaker}
      </p>
      <div ref={paper} className="notch mat-metal notch-panel [--edge-w:var(--realm-frame-w,4px)] [--edge:var(--metal)] [--fill:var(--card)] [--notch:14px]">
        <div className="flex gap-5 px-6 pb-5 pt-8">
          {portrait ? <div ref={face} className="hidden shrink-0 origin-bottom sm:block">{portrait}</div> : null}
          <div className="min-w-0 flex-1">
            <p className="text-xl leading-snug">
              <span aria-live="polite" className="sr-only">
                {lines[index]}
              </span>
              <span aria-hidden>
                {characters.slice(0, shown).join("")}
                <span className="invisible">{characters.slice(shown).join("")}</span>
              </span>
            </p>
            <div className="mt-4 min-h-9">
              {showChoices ? (
                <ul className="grid gap-1">
                  {choices.map((choice) => (
                    <li key={choice.value}>
                      <button
                        type="button"
                        onPointerMove={gleam}
                        onClick={() => {
                          playSfx("choose", paper.current)
                          onChoice?.(choice.value)
                        }}
                        className="group realm-gleam relative flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-sm border-l-2 border-transparent px-3 py-1.5 text-left text-lg font-semibold text-metal-ink outline-none transition-[padding] duration-200 hover:border-metal hover:bg-accent hover:pl-5 hover:text-foreground focus-visible:pl-5 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                      >
                        <span
                          aria-hidden
                          className="realm-pip size-3 shrink-0 bg-current opacity-50 group-hover:opacity-100 group-focus-visible:opacity-100"
                        />
                        {choice.label}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : showAdvance ? (
                <button
                  type="button"
                  onClick={advance}
                  className="ml-auto flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1 font-semibold text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {done ? nextLabel : skipLabel}
                  <svg aria-hidden viewBox="0 0 10 10" className="size-2.5 fill-current">
                    <path d="M1 0l8 5-8 5z" />
                  </svg>
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export { DialogueBox, type DialogueChoice }
