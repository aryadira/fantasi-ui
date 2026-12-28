import * as React from "react"

import { playFx, pop } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const tones = {
  vermilion: "fill-vermilion",
  verdigris: "fill-verdigris",
  lapis: "fill-lapis",
  amethyst: "fill-amethyst",
  gold: "fill-gold",
}

// Each cut: outline, then its lit and shaded facets and its table.
const cuts = [
  { base: "M24 11l13 13-13 13-13-13z", lit: "M24 11v13H11z", dark: "M24 37V24h13z", table: "M24 17l7 7-7 7-7-7z" },
  { base: "M18 11h12l7 7v12l-7 7H18l-7-7V18z", lit: "M18 11h12l-3 6H17v10l-6 3V18z", dark: "M30 37H18l3-6h10V21l6-3v12z", table: "M20 17h8l3 3v8l-3 3h-8l-3-3v-8z" },
  { base: "M24 9c8 8 12 13 12 18a12 11 0 0 1-24 0c0-5 4-10 12-18z", lit: "M24 9c-8 8-12 13-12 18l7-1c0-4 2-7 5-10z", dark: "M36 27a12 11 0 0 1-17 10l4-6c3 0 6-1 6-5z", table: "M24 17c4 4 6 7 6 10a6 5.5 0 0 1-12 0c0-3 2-6 6-10z" },
]

type GemOption = {
  value: string
  label: React.ReactNode
  hint?: React.ReactNode
  tone?: keyof typeof tones
  disabled?: boolean
}

/** One choice out of several: the chosen gem wakes in its setting. */
function GemRadio({
  label,
  options,
  value: valueProp,
  defaultValue,
  onValueChange,
  name,
  orientation = "vertical",
  className,
  ...props
}: Omit<React.ComponentProps<"fieldset">, "defaultValue" | "children"> & {
  label: React.ReactNode
  options: GemOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  orientation?: "vertical" | "horizontal"
}) {
  const fallbackName = React.useId()
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp ?? inner

  return (
    <fieldset data-slot="fantasy-gem-radio" className={cn("min-w-0", className)} {...props}>
      <legend className="mb-3 font-display text-2xl font-semibold leading-tight">{label}</legend>
      <div className={cn("flex gap-x-6 gap-y-3", orientation === "vertical" ? "flex-col" : "flex-wrap")}>
        {options.map((option, i) => {
          const cut = cuts[i % cuts.length]
          const checked = option.value === value
          return (
            <label key={option.value} className="group flex cursor-pointer items-center gap-4 has-disabled:cursor-not-allowed has-disabled:opacity-50">
              <input
                type="radio"
                name={name ?? fallbackName}
                value={option.value}
                checked={checked}
                disabled={option.disabled}
                className="peer sr-only"
                onChange={(event) => {
                  const setting = event.currentTarget.nextElementSibling
                  playSfx("pickup", event.currentTarget)
                  playFx("ring", setting, { color: option.tone ?? "vermilion" })
                  pop(setting)
                  setInner(option.value)
                  onValueChange?.(option.value)
                }}
              />
              <svg
                aria-hidden
                viewBox="0 0 48 48"
                className="size-15 shrink-0 overflow-visible rounded-full peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ring"
              >
                <circle cx="24" cy="24" r="21" className="fill-popover stroke-metal" strokeWidth="1.4" />
                <circle cx="24" cy="24" r="17.5" className="fill-ink/60 stroke-metal/50" strokeWidth="0.8" />
                {/* Four points of the setting, longer once the gem is chosen */}
                <g
                  className={cn(
                    "origin-center fill-metal transition-[rotate,scale] duration-500 ease-[cubic-bezier(0.2,1.5,0.4,1)] motion-reduce:transition-none",
                    checked ? "rotate-90 scale-110" : "scale-100"
                  )}
                >
                  {[0, 90, 180, 270].map((turn) => (
                    <path key={turn} d="M24-1l1.6 4.5L24 8l-1.6-4.500z" transform={`rotate(${turn} 24 24)`} />
                  ))}
                </g>
                <g
                  className={cn(
                    "origin-center transition-[scale,opacity,rotate] duration-300 ease-[cubic-bezier(0.2,1.6,0.4,1)] motion-reduce:transition-none",
                    tones[option.tone ?? "vermilion"],
                    checked ? "rotate-0 opacity-100" : "-rotate-12 scale-[0.62] opacity-80 group-hover:scale-75 group-hover:opacity-100"
                  )}
                >
                  <path d={cut.base} className={cn("blur-[5px] transition-opacity", checked ? "opacity-90" : "opacity-0")} />
                  <path d={cut.base} stroke="#fff" strokeOpacity="0.55" strokeWidth="0.8" />
                  <path d={cut.lit} fill="#fff" fillOpacity="0.5" />
                  <path d={cut.dark} fill="#000" fillOpacity="0.26" />
                  <path d={cut.table} fill="#fff" fillOpacity="0.2" />
                  <circle cx="19" cy="18" r="1.6" fill="#fff" />
                </g>
              </svg>
              <span className="min-w-0 leading-snug">
                <span className={cn("text-lg", checked && "font-semibold text-metal-ink")}>{option.label}</span>
                {option.hint ? <span className="block text-muted-foreground">{option.hint}</span> : null}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export { GemRadio, type GemOption }
