import * as React from "react"

import { playFx } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const pins = {
  gold: "bg-gold",
  vermilion: "bg-vermilion",
  verdigris: "bg-verdigris",
  lapis: "bg-lapis",
  amethyst: "bg-amethyst",
}

/** Holds Notice children, pinned a little crooked. */
function NoticeBoard({
  title,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & { title?: React.ReactNode }) {
  const titleId = React.useId()

  return (
    <section
      data-slot="fantasy-notice-board"
      aria-labelledby={title ? titleId : undefined}
      className={cn("relative w-full pt-5", className)}
      {...props}
    >
      <div className="realm-round relative border-(length:--realm-frame-w) border-metal bg-[color-mix(in_oklab,var(--lapis)_24%,var(--card))] drop-shadow-[0_12px_16px_rgb(0_0_0/0.25)] [--notch:8px]">
        {/* Crossed cords, the kind that hold letters against a felt board */}
        <span
          aria-hidden
          className="realm-round pointer-events-none absolute inset-1.5 border border-metal/60 bg-[repeating-linear-gradient(45deg,transparent_0_46px,color-mix(in_oklab,var(--metal)_38%,transparent)_46px_47px),repeating-linear-gradient(-45deg,transparent_0_46px,color-mix(in_oklab,var(--metal)_38%,transparent)_46px_47px)] [--notch:7px]"
        />
        <ul className="relative grid grid-cols-[repeat(auto-fill,minmax(min(100%,11.5rem),1fr))] gap-x-5 gap-y-7 px-6 pb-8 pt-12">{children}</ul>
      </div>
      {title ? (
        <h2
          id={titleId}
          className="absolute left-1/2 top-0 flex w-max max-w-[86%] -translate-x-1/2 items-center gap-2.5 rounded-full border border-metal bg-button px-5 py-1.5 text-center font-display text-xl font-semibold leading-tight text-button-ink"
        >
          <span aria-hidden className="realm-pip size-3 shrink-0 bg-gold" />
          {title}
          <span aria-hidden className="realm-pip size-3 shrink-0 bg-gold" />
        </h2>
      ) : null}
    </section>
  )
}

function Notice({
  title,
  pin = "gold",
  footer,
  takeLabel = "Take",
  onTake,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & {
  title: React.ReactNode
  pin?: keyof typeof pins
  /** A reward or signature under the text. */
  footer?: React.ReactNode
  takeLabel?: string
  /** Adds a button that tears the note off. Runs once the note has fallen, so remove it from your list here. */
  onTake?: () => void
}) {
  const [taken, setTaken] = React.useState(false)
  const note = React.useRef<HTMLLIElement>(null)

  return (
    <li
      ref={note}
      data-slot="fantasy-notice"
      data-taken={taken || undefined}
      className={cn(
        "group/note relative origin-top transition-[rotate,translate,opacity] duration-300 ease-[cubic-bezier(0.2,1.4,0.4,1)] [--tilt:-1.6deg] nth-[3n+2]:[--tilt:1.8deg] nth-[3n]:[--tilt:-0.7deg] rotate-(--tilt) hover:-translate-y-1 hover:rotate-0 focus-within:rotate-0 data-taken:pointer-events-none data-taken:translate-y-40 data-taken:rotate-18 data-taken:opacity-0 data-taken:duration-500 data-taken:ease-in motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <article className="relative flex h-full flex-col rounded-md bg-vellum bg-(image:--realm-grain) px-5 pb-4 pt-6 text-ink drop-shadow-[0_6px_7px_rgb(0_0_0/0.3)] transition-[filter] group-hover/note:drop-shadow-[0_12px_12px_rgb(0_0_0/0.34)]">
        <span aria-hidden className="pointer-events-none absolute inset-1 rounded border border-metal/80" />
        <h3 className="font-display text-xl font-semibold leading-tight">{title}</h3>
        <div className="mt-1.5 flex-1 leading-snug">{children}</div>
        {footer || onTake ? (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-metal pt-3">
            <span className="font-semibold">{footer}</span>
            {onTake ? (
              <button
                type="button"
                onClick={() => {
                  playSfx("page", note.current)
                  playFx("puff", note.current, { amount: 0.5, color: "vellum" })
                  setTaken(true)
                  window.setTimeout(onTake, 480)
                }}
                className="relative min-h-9 cursor-pointer rounded-full bg-ink px-4 text-sm font-bold text-vellum outline-none transition-[filter] hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {takeLabel}
              </button>
            ) : null}
          </div>
        ) : null}
      </article>
      <span aria-hidden className="absolute left-1/2 top-0 size-7 -translate-1/2 drop-shadow-[0_3px_1px_rgb(0_0_0/0.35)]">
        <span className="realm-pip absolute inset-0 bg-metal-ink" />
        <span className={cn("realm-pip absolute inset-[2px] bg-(image:--realm-sheen)", pins[pin])} />
      </span>
    </li>
  )
}

export { NoticeBoard, Notice }
