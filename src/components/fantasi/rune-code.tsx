import * as React from "react"

import { playFx, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const SHARD = "M24 1L46 15v38L24 67 2 53V15z"

/** A one-time code carved into shards. It is a single input, so pasting works. */
function RuneCode({
  label,
  length = 6,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onComplete,
  status = "idle",
  message,
  pattern = "[0-9]",
  id,
  className,
  onFocus,
  onBlur,
  onSelect,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "maxLength"> & {
  label: React.ReactNode
  length?: number
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onComplete?: (value: string) => void
  status?: "idle" | "error" | "success"
  message?: React.ReactNode
  /** Regular expression for one allowed character. */
  pattern?: string
}) {
  const fallbackId = React.useId()
  const inputId = id ?? fallbackId
  const row = React.useRef<HTMLDivElement>(null)
  const [inner, setInner] = React.useState(defaultValue)
  const [caret, setCaret] = React.useState<number | null>(null)
  const value = valueProp ?? inner

  React.useEffect(() => {
    if (status === "idle") return
    playSfx(status === "error" ? "denied" : "complete", row.current)
    if (status === "error") shake(row.current, 8)
    else playFx("burst", row.current, { color: "verdigris-ink" })
  }, [status])

  return (
    <div data-slot="fantasi-rune-code" data-status={status} className={cn("w-full max-w-md", className)}>
      <label htmlFor={inputId} className="mb-3 block text-lg font-semibold">{label}</label>
      <div ref={row} className="relative">
        <div aria-hidden className="grid gap-1 sm:gap-2" style={{ gridTemplateColumns: `repeat(${length}, minmax(0, 1fr))` }}>
          {Array.from({ length }, (_, i) => {
            const active = caret !== null && Math.min(caret, length - 1) === i
            const filled = Boolean(value[i])
            return (
              <svg
                key={i}
                viewBox="0 0 48 68"
                className={cn(
                  "w-full overflow-visible transition-[translate,color] duration-200 ease-out motion-reduce:transition-none",
                  active && "-translate-y-1.5",
                  status === "error" ? "text-vermilion-ink" : status === "success" ? "text-verdigris-ink" : "text-gold-ink"
                )}
              >
                <path d={SHARD} className={cn("fill-current blur-[7px] transition-opacity duration-300", active ? "opacity-60" : filled ? "opacity-25" : "opacity-0")} />
                <path d={SHARD} className="fill-popover" />
                <path d="M24 1L46 15l-5 4-17-11z M24 1L2 15l5 4 17-11z" fill="#fff" fillOpacity="0.3" />
                <path d="M2 15l5 4v30l-5 4z" fill="#fff" fillOpacity="0.14" />
                <path d="M46 15l-5 4v30l5 4zM24 67L46 53l-5-4-17 11zM24 67L2 53l5-4 17 11z" fill="#000" fillOpacity="0.16" />
                <path d={SHARD} className={cn("fill-none transition-[stroke]", active ? "stroke-ring" : "stroke-metal")} strokeWidth={active ? 2.2 : 1.2} strokeLinejoin="round" />
                {filled ? (
                  <text key={value[i]} x="24" y="45" textAnchor="middle" className="origin-center animate-fantasi-arrive fill-current font-display text-[32px] font-bold motion-reduce:animate-none">
                    {value[i]}
                  </text>
                ) : (
                  <path
                    d="M24 25c.9 6.5 2.7 8.2 9 9-6.3.8-8.1 2.5-9 9-.9-6.5-2.7-8.2-9-9 6.3-.8 8.1-2.5 9-9z"
                    className={active ? "animate-fantasi-glow fill-current motion-reduce:animate-none" : "fill-input/70"}
                  />
                )}
              </svg>
            )
          })}
        </div>
        <input
          id={inputId}
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-invalid={status === "error" || undefined}
          aria-describedby={message ? `${inputId}-message` : undefined}
          value={value}
          onChange={(event) => {
            const allowed = new RegExp(pattern, "i")
            const next = Array.from(event.target.value.toUpperCase()).filter((c) => allowed.test(c)).slice(0, length).join("")
            if (next === value) return
            const longer = next.length > value.length
            playSfx(longer ? "rune" : "erase", event.currentTarget)
            if (longer) playFx("motes", row.current?.firstElementChild?.children[next.length - 1], { color: "gold", amount: 0.4 })
            setInner(next)
            setCaret(next.length)
            onValueChange?.(next)
            if (next.length === length) onComplete?.(next)
          }}
          onFocus={(event) => {
            const end = event.currentTarget.value.length
            event.currentTarget.setSelectionRange(end, end)
            setCaret(end)
            onFocus?.(event)
          }}
          onSelect={(event) => {
            setCaret(event.currentTarget.selectionStart)
            onSelect?.(event)
          }}
          onBlur={(event) => {
            setCaret(null)
            onBlur?.(event)
          }}
          className="absolute inset-0 w-full cursor-text opacity-0 disabled:cursor-not-allowed"
          {...props}
        />
      </div>
      <p id={`${inputId}-message`} role="status" className={cn("mt-3 min-h-6", status === "error" ? "text-vermilion-ink" : status === "success" ? "text-verdigris-ink" : "text-muted-foreground")}>
        {message}
      </p>
    </div>
  )
}

export { RuneCode }
