import * as React from "react"

import { playFx, prefersReducedMotion } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const runes = Array.from("ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ")

/** A rune slab. Press it and the carving turns into words. */
function RuneText({
  children,
  revealed: revealedProp,
  defaultRevealed = false,
  onRevealedChange,
  speed = 38,
  readLabel = "Read the runes",
  hideLabel = "Back to runes",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  children: string
  revealed?: boolean
  defaultRevealed?: boolean
  onRevealedChange?: (revealed: boolean) => void
  /** Milliseconds per character. */
  speed?: number
  readLabel?: string
  hideLabel?: string
}) {
  const [inner, setInner] = React.useState(defaultRevealed)
  const revealed = revealedProp ?? inner
  const letters = Array.from(children)
  const [known, setKnown] = React.useState(defaultRevealed ? letters.length : 0)
  const slab = React.useRef<HTMLDivElement>(null)
  const target = revealed ? letters.length : 0
  const settled = known === target

  React.useEffect(() => {
    if (settled) return
    if (prefersReducedMotion()) return setKnown(target)
    const timer = window.setTimeout(() => {
      const next = known + (revealed ? 1 : -2)
      if (revealed && known % 3 === 0) playSfx("tick", slab.current, { auto: true })
      setKnown(Math.min(Math.max(next, 0), letters.length))
    }, speed)
    return () => window.clearTimeout(timer)
  }, [known, letters.length, revealed, settled, speed, target])

  React.useEffect(() => {
    if (settled && revealed && !defaultRevealed) playFx("motes", slab.current, { color: "gold" })
  }, [settled, revealed, defaultRevealed])

  function toggle() {
    playSfx("rune", slab.current)
    setInner(!revealed)
    onRevealedChange?.(!revealed)
  }

  return (
    <div data-slot="fantasi-rune-text" className={cn("relative w-full pb-5", className)} {...props}>
      <div
        ref={slab}
        className="notch notch-stone text-center [--edge-w:var(--realm-frame-w,2px)] [--edge:var(--metal)] [--fill:color-mix(in_oklab,var(--ink)_86%,#000)] [--notch:18px]"
      >
        <div className="relative px-8 pb-10 pt-8">
          {["left-3 top-3", "right-3 top-3"].map((spot) => (
            <span key={spot} aria-hidden className={cn("realm-pip absolute size-4 bg-metal", spot)} />
          ))}
          <p className="text-balance font-display text-2xl leading-snug">
            <span className="sr-only">{children}</span>
            <span aria-hidden>
              {letters.map((letter, i) => {
                if (letter === " ") return " "
                const read = i < known
                const fresh = revealed && !settled && i >= known && i < known + 4
                return (
                  <span
                    key={i}
                    className={cn(
                      "transition-[color,text-shadow] duration-700 ease-out motion-reduce:transition-none",
                      read
                        ? "text-white [text-shadow:0_0_1px_#fff0]"
                        : "font-sans text-[color-mix(in_oklab,var(--gold)_75%,#fff)] [text-shadow:0_0_12px_var(--gold)]"
                    )}
                  >
                    {read ? letter : runes[(letter.charCodeAt(0) * 7 + i * 5 + (fresh ? known : 0)) % runes.length]}
                  </span>
                )
              })}
            </span>
          </p>
        </div>
      </div>
      <button
        type="button"
        aria-pressed={revealed}
        onClick={toggle}
        className="notch notch-metal absolute! bottom-0 left-1/2 -translate-x-1/2 cursor-pointer whitespace-nowrap px-6 py-1.5 font-semibold text-button-ink outline-none [--edge-w:1.500px] [--edge:var(--metal)] [--fill:var(--button)] [--notch:8px] hover:brightness-105 focus-visible:[--edge-w:3px] focus-visible:[--edge:var(--ring)]"
      >
        {revealed ? hideLabel : readLabel}
      </button>
    </div>
  )
}

export { RuneText }
