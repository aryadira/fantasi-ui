import * as React from "react"

import { gleam, playFx, pop } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const tones = {
  vermilion: "notch-enamel [--fill:var(--vermilion)] text-white",
  verdigris: "notch-enamel [--fill:var(--verdigris)] text-white",
  lapis: "notch-enamel [--fill:var(--lapis)] text-white",
  amethyst: "notch-enamel [--fill:var(--amethyst)] text-white",
  gold: "notch-metal [--fill:var(--gold)] text-ink",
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
        playFx("ring", face.current, { color: tone })
        pop(face.current)
      }
    }, 100)
    return () => window.clearInterval(interval)
  }, [readyAt, tone])

  function cast() {
    if (disabled) return
    if (cooling) return void playSfx("denied", face.current)
    playSfx("cast", face.current)
    playFx("burst", face.current, { color: tone, amount: 0.8 })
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
      data-slot="fantasy-spell-button"
      aria-label={label}
      aria-disabled={cooling || undefined}
      aria-keyshortcuts={hotkey}
      disabled={disabled}
      onClick={cast}
      onPointerMove={gleam}
      className={cn(
        "notch mat-metal realm-gleam size-18 [--realm-round-max:999px] shrink-0 outline-none transition-[translate] duration-100 [--edge-w:calc(var(--realm-frame-w,4px)+1px)] [--edge:var(--metal)] [--notch:12px] focus-visible:[--edge-w:6px] focus-visible:[--edge:var(--ring)] disabled:opacity-50 [&_svg]:size-10",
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
        <span aria-hidden className="realm-round absolute inset-[calc(var(--realm-frame-w,4px)+1px)] overflow-hidden [--notch:10px]">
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
              className="animate-fantasy-cooldown"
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
          className="absolute bottom-[8px] right-[10px] rounded-xs bg-ink/80 px-1 py-px text-white font-sans text-[11px] font-bold uppercase leading-none"
        >
          {hotkey}
        </kbd>
      ) : null}
    </button>
  )
}

export { SpellButton }
