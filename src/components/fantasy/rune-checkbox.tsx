import * as React from "react"

import { playFx, pop } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const runes = {
  ward: "M22 15v24M22 28l-7-7M22 28l7-7",
  gate: "M16 38V17l12 6v15M16 27l12 6",
  path: "M16 38V17l11 6-11 6M22 26l6 12",
  sun: "M16 16v12l12-3v13",
  tree: "M22 15v24M16 20l12 6M16 27l12 6",
}

const STONE = "M22 2L36 15v24L22 52 8 39V15z"

/** A checkbox carved into a slender stone. Takes every native input prop. */
function RuneCheckbox({
  rune = "ward",
  hint,
  className,
  children,
  onChange,
  ...props
}: Omit<React.ComponentProps<"input">, "type"> & {
  rune?: keyof typeof runes
  /** Smaller text under the label. */
  hint?: React.ReactNode
}) {
  const id = React.useId()

  return (
    <label
      data-slot="fantasy-rune-checkbox"
      className={cn(
        "group inline-flex cursor-pointer items-center gap-4 text-lg leading-snug has-disabled:cursor-not-allowed has-disabled:opacity-50",
        className
      )}
    >
      <input
        type="checkbox"
        aria-describedby={hint ? id : undefined}
        className="peer sr-only"
        onChange={(event) => {
          const on = event.target.checked
          const stone = event.currentTarget.nextElementSibling
          playSfx(on ? "rune" : "erase", event.currentTarget)
          playFx(on ? "motes" : "puff", stone, { color: on ? "gold" : undefined, amount: on ? 0.7 : 0.4 })
          pop(stone)
          onChange?.(event)
        }}
        {...props}
      />
      <svg
        aria-hidden
        viewBox="0 0 44 54"
        className="h-14 w-[46px] shrink-0 overflow-visible rounded-full drop-shadow-[0_3px_4px_rgb(0_0_0/0.3)] transition-[translate] duration-200 ease-out group-hover:-translate-y-0.5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ring motion-reduce:transition-none"
      >
        <path d={STONE} className="fill-popover" />
        <path d={STONE} className="fill-lapis opacity-0 transition-opacity duration-300 group-has-checked:opacity-55" />
        {/* Facets around the flat face */}
        <path d="M22 2L36 15l-4 3-10-9z M22 2L8 15l4 3 10-9z" fill="#fff" fillOpacity="0.28" />
        <path d="M8 15l4 3v18l-4 3z" fill="#fff" fillOpacity="0.14" />
        <path d="M36 15l-4 3v18l4 3z" fill="#000" fillOpacity="0.16" />
        <path d="M22 52L36 39l-4-3-10 9z M22 52L8 39l4-3 10 9z" fill="#000" fillOpacity="0.26" />
        <path d={STONE} className="fill-none stroke-metal" strokeWidth="1.4" strokeLinejoin="round" />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={runes[rune]} className="stroke-input" strokeWidth="2" />
          <g className="opacity-0 transition-opacity duration-300 group-has-checked:opacity-100">
            <path d={runes[rune]} className="animate-fantasy-glow stroke-(--realm-glow) blur-[3px] motion-reduce:animate-none" strokeWidth="6" />
            <path
              d={runes[rune]}
              pathLength={1}
              className="stroke-[color-mix(in_oklab,var(--realm-glow)_45%,#fff)] transition-[stroke-dashoffset] duration-500 [stroke-dasharray:1] [stroke-dashoffset:1] group-has-checked:[stroke-dashoffset:0] motion-reduce:transition-none"
              strokeWidth="2.2"
            />
          </g>
        </g>
      </svg>
      <span className="min-w-0">
        {children}
        {hint ? <span id={id} className="block text-base text-muted-foreground">{hint}</span> : null}
      </span>
    </label>
  )
}

export { RuneCheckbox }
