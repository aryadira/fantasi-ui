import * as React from "react"

import { gleam, pop } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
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

  return (
    <div
      role="group"
      aria-label={speaker}
      data-slot="fantasi-dialogue-box"
      className={cn("relative w-full pt-5", className)}
      {...props}
    >
      <p className="mat-metal absolute left-5 top-0 z-10 realm-round bg-metal px-5 py-1 font-display text-2xl font-semibold leading-tight text-ink [--notch:7px] [clip-path:polygon(0_0,100%_0,calc(100%-var(--realm-banner,10px))_50%,100%_100%,0_100%,var(--realm-banner,10px)_50%)]">
        {speaker}
      </p>
      <div ref={paper} className="notch mat-metal notch-panel [--edge-w:4px] [--edge:var(--metal)] [--fill:var(--card)] [--notch:14px]">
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
