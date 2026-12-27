import * as React from "react"
import { Dialog } from "radix-ui"

import { playFx, prefersReducedMotion } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"
import { Button } from "@/components/fantasi/button"

const STAR = "M0-100C6-26 26-6 100 0 26 6 6 26 0 100-6 26-26 6-100 0-26-6-6-26 0-100Z"

function Crest({ level, className, ...props }: React.ComponentProps<"svg"> & { level: React.ReactNode }) {
  const id = React.useId()
  return (
    <svg aria-hidden viewBox="-150 -110 300 220" className={cn("block h-auto w-full overflow-visible", className)} {...props}>
      <defs>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="color-mix(in oklab, var(--metal) 35%, white)" />
          <stop offset="0.5" stopColor="var(--metal)" />
          <stop offset="1" stopColor="color-mix(in oklab, var(--metal) 65%, black)" />
        </linearGradient>
        <radialGradient id={`${id}r`}>
          <stop offset="0.25" stopColor="color-mix(in oklab, var(--gold) 70%, white)" stopOpacity="0.6" />
          <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}f`} cy="0.2">
          <stop offset="0" stopColor="color-mix(in oklab, var(--lapis) 70%, white)" />
          <stop offset="0.6" stopColor="var(--lapis)" />
          <stop offset="1" stopColor="color-mix(in oklab, var(--lapis) 50%, black)" />
        </radialGradient>
      </defs>
      <g className="animate-fantasi-turn blur-[1.5px] [animation-duration:40s] motion-reduce:animate-none">
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d={i % 2 ? "M-3-40L0-112 3-40Z" : "M-6-40L0-146 6-40Z"} fill={`url(#${id}r)`} transform={`rotate(${i * 22.5})`} />
        ))}
      </g>
      <g fill={`url(#${id}m)`} stroke="color-mix(in oklab, var(--metal) 45%, black)" strokeWidth="0.8" strokeLinejoin="round">
        {["", "scale(-1 1)"].map((transform) => (
          <g key={transform} transform={transform || undefined} data-wing>
            <path d="M46-20C76-40 108-52 146-54 132-38 112-26 88-20c14 0 28 0 42-4C116-8 98 0 78 4c12 2 22 2 34 0C98 16 80 22 62 22c8 4 14 6 24 6C74 36 58 38 44 34Z" />
          </g>
        ))}
        <path d={STAR} transform="rotate(45) scale(0.62)" />
        <path d={STAR} transform="scale(0.9)" />
      </g>
      <circle r="47" fill={`url(#${id}f)`} stroke={`url(#${id}m)`} strokeWidth="3" />
      <circle r="41" fill="none" stroke="var(--vellum)" strokeOpacity="0.7" strokeWidth="1" />
      <path d="M-40-10a41 41 0 0 1 80 0c-24-10-56-10-80 0Z" fill="white" fillOpacity="0.22" />
      <text y="16" textAnchor="middle" fill="white" stroke="rgb(0 0 0 / 0.35)" strokeWidth="3" className="font-display text-[46px] font-bold tabular-nums [paint-order:stroke]">
        {level}
      </text>
    </svg>
  )
}

function celebrate(crest: SVGSVGElement | null, auto: boolean) {
  if (!crest) return
  playSfx("horn", crest, { auto })
  if (prefersReducedMotion()) return
  crest.animate(
    [
      { scale: 0.2, rotate: "-30deg", opacity: 0 },
      { scale: 1.12, rotate: "3deg", opacity: 1, offset: 0.55 },
      { scale: 1, rotate: "0deg" },
    ],
    { duration: 700, easing: "cubic-bezier(.2,.8,.3,1)" }
  )
  window.setTimeout(() => playFx("fanfare", crest, { color: "gold" }), 320)
}

/** A winged star that bursts out each time the level goes up. */
function LevelUp({
  level,
  label = "Level up",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { level: number; label?: React.ReactNode }) {
  const crest = React.useRef<SVGSVGElement>(null)
  const previous = React.useRef(level)

  React.useEffect(() => {
    if (level > previous.current) celebrate(crest.current, true)
    previous.current = level
  }, [level])

  return (
    <div data-slot="fantasi-level-up" className={cn("w-full max-w-72 text-center", className)} {...props}>
      <Crest ref={crest} level={level} />
      <p role="status" className="mt-2 flex items-center justify-center gap-3 font-display text-3xl font-bold leading-tight">
        <span aria-hidden className="realm-pip size-3.5 shrink-0 bg-metal-ink" />
        {label}
        <span className="sr-only">{level}</span>
        <span aria-hidden className="realm-pip size-3.5 shrink-0 bg-metal-ink" />
      </p>
      {children}
    </div>
  )
}

/** The same moment, filling the screen. Put the rewards in children. */
function LevelUpOverlay({
  level,
  label = "Level up",
  closeLabel = "Continue",
  className,
  children,
  ...props
}: React.ComponentProps<typeof Dialog.Root> & {
  level: number
  label?: React.ReactNode
  closeLabel?: React.ReactNode
  className?: string
}) {
  const crest = React.useRef<SVGSVGElement>(null)

  return (
    <Dialog.Root {...props}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 animate-fantasi-arrive bg-[color-mix(in_oklab,var(--background)_78%,transparent)] backdrop-blur-sm motion-reduce:animate-none" />
        <Dialog.Content
          aria-describedby={undefined}
          onOpenAutoFocus={() => celebrate(crest.current, false)}
          data-slot="fantasi-level-up-overlay"
          className={cn("fixed inset-0 z-50 grid place-items-center overflow-x-hidden overflow-y-auto py-8 text-foreground outline-none", className)}
        >
          <div className="relative grid w-full justify-items-center gap-3 px-5 pb-8 pt-4 text-center">
            <span aria-hidden className="absolute inset-x-0 bottom-0 top-28 -z-10 bg-[linear-gradient(90deg,transparent,var(--card)_25%,var(--card)_75%,transparent)]" />
            <span aria-hidden className="absolute inset-x-0 top-28 -z-10 h-px bg-[linear-gradient(90deg,transparent,var(--metal),transparent)]" />
            <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-px bg-[linear-gradient(90deg,transparent,var(--metal),transparent)]" />
            <Crest ref={crest} level={level} className="max-w-80" />
            <Dialog.Title className="font-display text-5xl font-bold leading-tight">
              {label}
              <span className="sr-only">{level}</span>
            </Dialog.Title>
            {children}
            <Dialog.Close asChild>
              <Button className="mt-3">{closeLabel}</Button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export { LevelUp, LevelUpOverlay }
