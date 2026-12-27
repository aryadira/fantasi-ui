import * as React from "react"

import { shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

function InscriptionInput({
  label,
  hint,
  error,
  id,
  className,
  onFocus,
  onBlur,
  onSelect,
  ...props
}: React.ComponentProps<"input"> & {
  label: React.ReactNode
  hint?: React.ReactNode
  error?: React.ReactNode
}) {
  const fallbackId = React.useId()
  const inputId = id ?? fallbackId
  const message = error ?? hint
  const messageId = `${inputId}-message`
  const field = React.useRef<HTMLDivElement>(null)
  const [caret, setCaret] = React.useState<number | null>(null)

  React.useEffect(() => {
    if (error) shake(field.current, 5)
  }, [error])

  /** Finds where the pen should touch the paper. */
  function follow(input: HTMLInputElement) {
    const css = getComputedStyle(input)
    const context = document.createElement("canvas").getContext("2d")!
    context.font = `${css.fontStyle} ${css.fontWeight} ${css.fontSize} ${css.fontFamily}`
    const hidden = input.type === "password"
    const text = input.value.slice(0, input.selectionStart ?? input.value.length)
    const width = context.measureText(hidden ? "•".repeat(text.length) : text).width
    setCaret(Math.min(width - input.scrollLeft + parseFloat(css.paddingLeft), input.clientWidth - 4))
  }

  return (
    <div data-slot="fantasi-inscription-input" className={cn("w-full", className)}>
      <label htmlFor={inputId} className="block font-semibold text-foreground">
        {label}
      </label>
      <div ref={field} className="relative mt-1.5">
        <input
          id={inputId}
          onFocus={(event) => {
            playSfx("quill", event.currentTarget)
            follow(event.currentTarget)
            onFocus?.(event)
          }}
          onSelect={(event) => {
            follow(event.currentTarget)
            onSelect?.(event)
          }}
          onBlur={(event) => {
            setCaret(null)
            onBlur?.(event)
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className="peer mat-pit h-12 w-full rounded-t-sm border-b-2 border-input bg-muted px-3 text-lg text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-vermilion-ink"
          {...props}
        />
        <svg
          aria-hidden
          viewBox="0 0 300 8"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-1 h-2 w-full fill-none stroke-metal-ink stroke-[3] transition-[clip-path] duration-500 ease-out [clip-path:inset(0_100%_0_0)] peer-focus:[clip-path:inset(0)] peer-aria-invalid:stroke-vermilion-ink motion-reduce:transition-none"
        >
          <path
            vectorEffect="non-scaling-stroke"
            d="M1 5c38-4 62 2 98 0s70-3 104-1 62 2 96-1"
          />
        </svg>
        <svg
          aria-hidden
          viewBox="0 0 32 32"
          className={cn(
            "pointer-events-none absolute bottom-3.5 left-0 size-9 origin-bottom-left transition-[translate,opacity,rotate] duration-150 ease-out motion-reduce:transition-none",
            caret === null ? "rotate-12 opacity-0" : "opacity-100"
          )}
          style={{ translate: `${caret ?? 0}px 0` }}
        >
          <path d="M30 2C18 3 9 9 7 21L1 31l2 .5L9 24C20 24 29 15 30 2Z" className="fill-vellum stroke-ink" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M30 2C29 15 20 24 9 24Z" fill="#000" fillOpacity="0.2" />
          <path d="M30 2L5 27M20 10l1 5M15 15l1 5" className="fill-none stroke-ink" strokeWidth="1" opacity="0.55" />
        </svg>
      </div>
      {message ? (
        <p
          id={messageId}
          className={cn("mt-2 text-sm", error ? "text-vermilion-ink" : "text-muted-foreground")}
        >
          {message}
        </p>
      ) : null}
    </div>
  )
}

export { InscriptionInput }
