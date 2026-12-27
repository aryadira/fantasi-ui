import * as React from "react"

import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const tones = {
  vermilion: "[--fill:var(--vermilion)] text-white",
  verdigris: "[--fill:var(--verdigris)] text-white",
  lapis: "[--fill:var(--lapis)] text-white",
  amethyst: "[--fill:var(--amethyst)] text-white",
  gold: "[--fill:var(--gold)] text-ink",
}

function SpellButton({
  label,
  cooldown = 3000,
  hotkey,
  tone = "vermilion",
  onCast,
  disabled,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, "onClick"> & {
  /** Accessible name, since the button only shows an icon. */
  label: string
  /** Milliseconds before the spell can be cast again. */
  cooldown?: number
  /** A single key that casts the spell from anywhere on the page. */
  hotkey?: string
  tone?: keyof typeof tones
  onCast?: () => void
}) {
  const [readyAt, setReadyAt] = React.useState(0)
  const [remaining, setRemaining] = React.useState(0)
  const face = React.useRef<HTMLSpanElement>(null)
  const cooling = remaining > 0

  React.useEffect(() => {
    if (!readyAt) return
    const interval = window.setInterval(() => {
      const left = Math.max(0, readyAt - Date.now())
      setRemaining(left)
      if (left === 0) {
        window.clearInterval(interval)
        playSfx("ready", face.current, { auto: true })
      }
    }, 100)
    return () => window.clearInterval(interval)
  }, [readyAt])

  function cast() {
    if (disabled) return
    if (cooling) return void playSfx("denied", face.current)
    playSfx("cast", face.current)
    onCast?.()
    if (cooldown > 0) {
      setReadyAt(Date.now() + cooldown)
      setRemaining(cooldown)
    }
  }

  const castRef = React.useRef(cast)
  React.useEffect(() => {
    castRef.current = cast
  })

  React.useEffect(() => {
    if (!hotkey) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key.toLowerCase() !== hotkey!.toLowerCase()) return
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
      )
        return
      castRef.current()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [hotkey])

  return (
    <button
      type="button"
      data-slot="fantasi-spell-button"
      aria-label={label}
      aria-disabled={cooling || undefined}
      aria-keyshortcuts={hotkey}
      disabled={disabled}
      onClick={cast}
      className={cn(
        "notch size-16 shrink-0 outline-none transition-[translate] duration-100 [--edge-w:3px] [--edge:var(--metal-ink)] [--notch:9px] focus-visible:[--edge-w:5px] focus-visible:[--edge:var(--ring)] disabled:opacity-50 [&_svg:not([class*='size-'])]:size-7",
        cooling ? "cursor-default" : "cursor-pointer hover:brightness-110 active:translate-y-0.5",
        tones[tone],
        className
      )}
      {...props}
    >
      <span ref={face} aria-hidden className={cn("grid size-full place-items-center", cooling && "opacity-25")}>
        {children}
      </span>
      {cooling ? (
        <span aria-hidden className="realm-round absolute inset-[3px] overflow-hidden [--notch:8px]">
          <svg key={readyAt} viewBox="0 0 40 40" className="absolute inset-0 size-full -rotate-90 scale-150">
            <circle
              cx="20"
              cy="20"
              r="10"
              pathLength={1}
              fill="none"
              stroke="rgb(8 16 18 / 0.72)"
              strokeWidth="20"
              strokeDasharray="1 1"
              className="animate-fantasi-cooldown"
              style={{ animationDuration: `${cooldown}ms` }}
            />
          </svg>
          <span className="absolute inset-0 grid place-items-center text-xl font-bold tabular-nums text-white">
            {Math.ceil(remaining / 1000)}
          </span>
        </span>
      ) : null}
      {hotkey ? (
        <kbd
          aria-hidden
          className="absolute bottom-[7px] right-[11px] font-sans text-xs font-bold uppercase leading-none"
        >
          {hotkey}
        </kbd>
      ) : null}
    </button>
  )
}

export { SpellButton }
