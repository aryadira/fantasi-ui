import * as React from "react"

import { Glyph, type GlyphName } from "@/components/fantasi/glyph"
import { playFx } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

type PathStep = { label: string; description?: string; glyph?: GlyphName }

/** Steps along a winding trail. Solid gold is the road already walked. */
function PathSteps({
  label,
  steps,
  value: valueProp,
  defaultValue = 0,
  onValueChange,
  readOnly = false,
  className,
  ...props
}: Omit<React.ComponentProps<"nav">, "children" | "defaultValue"> & {
  label: string
  steps: PathStep[]
  /** Index of the current step. */
  value?: number
  defaultValue?: number
  onValueChange?: (index: number) => void
  /** Shows progress without letting anyone jump between steps. */
  readOnly?: boolean
}) {
  const [innerValue, setInnerValue] = React.useState(defaultValue)
  const value = valueProp ?? innerValue
  const x = (index: number) => ((index + 0.5) / steps.length) * 100
  const y = (index: number) => (index % 2 ? 64 : 32)

  return (
    <nav aria-label={label} data-slot="fantasi-path-steps" className={cn("@container w-full", className)} {...props}>
      <div className="relative h-24">
        <svg aria-hidden viewBox="0 0 100 96" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible fill-none">
          {steps.slice(1).map((step, i) => {
            const bend = (x(i + 1) - x(i)) / 2
            const walked = i < value
            return (
              <path
                key={step.label}
                d={`M${x(i)} ${y(i)}C${x(i) + bend} ${y(i)} ${x(i + 1) - bend} ${y(i + 1)} ${x(i + 1)} ${y(i + 1)}`}
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                strokeWidth={walked ? 3 : 2.5}
                strokeDasharray={walked ? undefined : "0.1 8"}
                className={cn("transition-[stroke] duration-500", walked ? "stroke-gold" : "stroke-metal-ink/70")}
              />
            )
          })}
        </svg>
        <ol>
          {steps.map((step, index) => {
            const current = index === value
            const done = index < value
            const Marker = readOnly ? "span" : "button"
            return (
              <li key={step.label} className="absolute -translate-1/2" style={{ left: `${x(index)}%`, top: y(index) }}>
                {current ? (
                  <span aria-hidden className="pointer-events-none absolute -inset-3 animate-fantasi-glow rounded-full bg-[radial-gradient(circle,var(--gold),transparent_68%)] motion-reduce:animate-none" />
                ) : null}
                <Marker
                  {...(readOnly
                    ? {}
                    : {
                        type: "button" as const,
                        onClick: (event: React.MouseEvent) => {
                          if (current) return
                          playSfx(index > value ? "land" : "tick", event.currentTarget)
                          playFx("ring", event.currentTarget)
                          setInnerValue(index)
                          onValueChange?.(index)
                        },
                      })}
                  aria-current={current ? "step" : undefined}
                  className={cn(
                    "relative grid place-items-center rounded-full border-2 outline-none transition-[scale,background-color,color,border-color] duration-300 ease-[cubic-bezier(0.2,1.5,0.4,1)] motion-reduce:transition-none",
                    current ? "size-12 border-gold bg-button text-button-ink" : "size-9 border-metal",
                    done && "bg-gold text-ink",
                    !current && !done && "bg-card text-metal-ink",
                    !readOnly && "cursor-pointer hover:scale-112 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
                  )}
                >
                  {done ? (
                    <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-none stroke-current stroke-[2.5] [stroke-linecap:round] [stroke-linejoin:round]">
                      <path d="M3 8.5l3.5 3.5L13 4.5" />
                    </svg>
                  ) : step.glyph ? (
                    <Glyph name={step.glyph} className={current ? "size-7" : "size-5"} />
                  ) : (
                    <span aria-hidden className="font-display text-lg font-bold leading-none">{index + 1}</span>
                  )}
                  <span className="sr-only">
                    {step.label}
                    {step.description ? `, ${step.description}` : null}
                  </span>
                </Marker>
              </li>
            )
          })}
        </ol>
      </div>
      {/* Every label where there is room, otherwise only the current one. The markers already name themselves. */}
      <div aria-hidden className="mt-1 flex text-center">
        {steps.map((step, index) => (
          <div
            key={step.label}
            className={cn("min-w-0 flex-1 px-1.5 leading-tight @max-lg:hidden", index === value ? "@max-lg:block!" : "text-muted-foreground")}
          >
            <p className="font-display text-lg font-semibold leading-tight">{step.label}</p>
            {step.description ? <p className="mt-0.5 text-sm text-muted-foreground">{step.description}</p> : null}
          </div>
        ))}
      </div>
    </nav>
  )
}

export { PathSteps, type PathStep }
