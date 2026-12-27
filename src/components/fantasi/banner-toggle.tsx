import * as React from "react"

import { playFx } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const tones = {
  vermilion: "bg-vermilion",
  verdigris: "bg-verdigris",
  lapis: "bg-lapis",
  amethyst: "bg-amethyst",
}

type BannerOption = { value: string; label: string; icon?: React.ReactNode; tone?: keyof typeof tones; disabled?: boolean }

/** A segmented control made of pennants. The chosen one unfurls all the way. */
function BannerToggle({
  label,
  options,
  value: valueProp,
  defaultValue = options[0]?.value,
  onValueChange,
  name,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  label: string
  options: BannerOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  name?: string
}) {
  const fallbackName = React.useId()
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp ?? inner

  return (
    <div role="radiogroup" aria-label={label} data-slot="fantasi-banner-toggle" className={cn("relative inline-block max-w-full px-4", className)} {...props}>
      <span aria-hidden className="mat-metal absolute inset-x-2 top-2 z-10 h-1.5 rounded-full bg-metal" />
      <span aria-hidden className="realm-pip absolute -left-1.5 top-0 z-10 size-5.5 bg-metal" />
      <span aria-hidden className="realm-pip absolute -right-1.5 top-0 z-10 size-5.5 bg-metal" />
      <div className="flex h-40 items-start gap-1.5 pt-2.5 sm:gap-2.5">
        {options.map((option, i) => {
          const checked = option.value === value
          return (
            <label
              key={option.value}
              className={cn("group relative w-20 min-w-0 cursor-pointer has-disabled:cursor-not-allowed has-disabled:opacity-50 sm:w-24", checked && "z-1")}
            >
              <input
                type="radio"
                name={name ?? fallbackName}
                value={option.value}
                checked={checked}
                disabled={option.disabled}
                className="peer sr-only"
                onChange={(event) => {
                  playSfx("whoosh", event.currentTarget)
                  playFx("motes", event.currentTarget.nextElementSibling, { amount: 0.6 })
                  setInner(option.value)
                  onValueChange?.(option.value)
                }}
              />
              <span
                className={cn(
                  "block origin-top drop-shadow-[0_6px_6px_rgb(0_0_0/0.28)] peer-focus-visible:[&>span]:shadow-[inset_0_0_0_3px_var(--ring)]",
                  checked && "animate-fantasi-sway [animation-duration:3.4s] motion-reduce:animate-none"
                )}
                style={{ animationDelay: `${i * -0.7}s` }}
              >
                <span
                  className={cn(
                    "relative flex flex-col items-center justify-end gap-1 px-1 text-center text-white transition-[height,filter] duration-400 ease-[cubic-bezier(0.2,1.4,0.4,1)] [clip-path:polygon(0_0,100%_0,100%_calc(100%-16px),50%_100%,0_calc(100%-16px))] motion-reduce:transition-none",
                    tones[option.tone ?? "lapis"],
                    checked ? "h-36 pb-7" : "h-22 pb-5 brightness-[0.82] group-hover:h-25 group-hover:brightness-95"
                  )}
                >
                  {/* Folds in the cloth and a gold hem */}
                  <span aria-hidden className="absolute inset-0 bg-[linear-gradient(rgb(0_0_0/0.34),transparent_18%),linear-gradient(90deg,rgb(255_255_255/0.16),transparent_22%,rgb(0_0_0/0.13)_48%,transparent_70%,rgb(0_0_0/0.18))]" />
                  <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-x-1.5 bottom-1.5 top-0 h-[calc(100%-6px)] w-[calc(100%-12px)] overflow-visible fill-none stroke-metal">
                    <path vectorEffect="non-scaling-stroke" strokeWidth="1.2" d="M0 0V88L50 100 100 88V0" />
                  </svg>
                  {option.icon ? (
                    <span aria-hidden className={cn("relative transition-[scale] duration-400 motion-reduce:transition-none [&_svg]:size-9", checked ? "scale-125" : "scale-90")}>
                      {option.icon}
                    </span>
                  ) : null}
                  <span className={cn("relative w-full truncate text-base leading-tight [text-shadow:0_1px_2px_rgb(0_0_0/0.5)]", checked && "font-bold")}>{option.label}</span>
                </span>
              </span>
            </label>
          )
        })}
      </div>
    </div>
  )
}

export { BannerToggle, type BannerOption }
