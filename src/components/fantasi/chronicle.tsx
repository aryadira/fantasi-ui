import * as React from "react"

import { Glyph, type GlyphName } from "@/components/fantasi/glyph"
import { playFx } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

type ChronicleEvent = {
  id: string
  date: string
  title: string
  icon?: GlyphName
  tone?: "lapis" | "vermilion" | "verdigris" | "amethyst"
  description?: React.ReactNode
  /** Still to come: drawn as an empty medallion. */
  upcoming?: boolean
}

/** A string of medallions, one per event. Open one to read it. */
function Chronicle({
  events,
  value: valueProp,
  defaultValue,
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"ol">, "children" | "defaultValue"> & {
  events: ChronicleEvent[]
  /** Id of the open event, or null when all are closed. */
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (id: string | null) => void
}) {
  const id = React.useId()
  const [inner, setInner] = React.useState<string | null>(defaultValue ?? null)
  const value = valueProp === undefined ? inner : valueProp

  return (
    <ol data-slot="fantasi-chronicle" className={cn("relative w-full max-w-md", className)} {...props}>
      {events.map((event, i) => {
        const open = value === event.id
        const last = i === events.length - 1
        return (
          <li key={event.id} className="relative pb-7 pl-20 last:pb-0" style={{ "--tone": `var(--${event.tone ?? "lapis"})` } as React.CSSProperties}>
            {last ? null : (
              <span aria-hidden className={cn("absolute bottom-0 left-7 top-14 w-px", events[i + 1].upcoming ? "bg-[repeating-linear-gradient(var(--metal)_0_4px,transparent_4px_9px)]" : "bg-metal")}>
                <span className="realm-pip absolute left-1/2 top-1/2 size-3 -translate-1/2 bg-metal" />
              </span>
            )}
            <h3>
              <button
                type="button"
                aria-expanded={event.description ? open : undefined}
                aria-controls={event.description ? `${id}${event.id}` : undefined}
                onClick={(click) => {
                  if (!event.description) return
                  const medal = click.currentTarget.querySelector("[data-medal]")
                  playSfx("page", click.currentTarget)
                  if (!open) playFx("ring", medal, { color: "gold" })
                  setInner(open ? null : event.id)
                  onValueChange?.(open ? null : event.id)
                }}
                className={cn("group block min-h-14 w-full text-left outline-none", event.description ? "cursor-pointer" : "cursor-default")}
              >
                <span
                  data-medal
                  aria-hidden
                  className={cn(
                    "absolute left-0 top-0 grid size-14 place-items-center rounded-full border border-metal shadow-[inset_0_0_0_3px_var(--card),inset_0_0_0_4px_color-mix(in_oklab,var(--metal)_60%,transparent),0_4px_10px_rgb(0_0_0/0.22)] transition-[scale,box-shadow] duration-200 ease-out group-hover:scale-105 group-focus-visible:ring-3 group-focus-visible:ring-ring motion-reduce:transition-none",
                    event.upcoming
                      ? "border-dashed bg-muted text-muted-foreground"
                      : "bg-[linear-gradient(145deg,color-mix(in_oklab,var(--tone)_45%,var(--ink)),color-mix(in_oklab,var(--tone)_90%,var(--ink)))] text-vellum",
                    open && "shadow-[inset_0_0_0_3px_var(--card),0_0_0_2px_var(--gold),0_0_20px_color-mix(in_oklab,var(--gold)_65%,transparent)]"
                  )}
                >
                  <Glyph name={event.icon ?? "star"} className={cn("size-8", event.upcoming && "opacity-50 grayscale")} />
                </span>
                <span className="block text-sm font-semibold text-metal-ink">{event.date}</span>
                <span className="block font-display text-xl font-semibold leading-tight">{event.title}</span>
              </button>
            </h3>
            {event.description ? (
              <div
                id={`${id}${event.id}`}
                inert={!open}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <div className="mat-panel realm-round mt-2 border-l-2 border-gold bg-card px-4 py-3 leading-snug text-card-foreground [--notch:6px]">
                    {event.description}
                  </div>
                </div>
              </div>
            ) : null}
          </li>
        )
      })}
    </ol>
  )
}

export { Chronicle, type ChronicleEvent }
