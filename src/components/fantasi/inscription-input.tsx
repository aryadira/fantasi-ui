import * as React from "react"

import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

function InscriptionInput({
  label,
  hint,
  error,
  id,
  className,
  onFocus,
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

  return (
    <div data-slot="fantasi-inscription-input" className={cn("w-full", className)}>
      <label htmlFor={inputId} className="block font-semibold text-foreground">
        {label}
      </label>
      <div className="relative">
        <input
          id={inputId}
          onFocus={(event) => {
            playSfx("quill", event.currentTarget)
            onFocus?.(event)
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className="peer h-10 w-full border-b border-input bg-transparent text-lg text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-vermilion-ink"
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
