import * as React from "react"

import { playFx, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const POT = "M38 86h24v9c16 5 24 15 24 28 0 14-12 21-36 21s-36-7-36-21c0-13 8-23 24-28z"

/** A letter with an ink pot beside it. Every character uses some ink. */
function QuillTextarea({
  label,
  hint,
  maxLength = 240,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onChange,
  onFocus,
  remainingLabel = (count: number) => `${count} characters of ink left`,
  rows = 5,
  id,
  className,
  ...props
}: Omit<React.ComponentProps<"textarea">, "value" | "defaultValue"> & {
  label: React.ReactNode
  hint?: React.ReactNode
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  remainingLabel?: (count: number) => string
}) {
  const fallbackId = React.useId()
  const inputId = id ?? fallbackId
  const clip = React.useId()
  const pot = React.useRef<SVGSVGElement>(null)
  const quill = React.useRef<SVGGElement>(null)
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp ?? inner
  const left = Math.max(maxLength - value.length, 0)
  const ratio = left / maxLength
  const low = ratio <= 0.15

  return (
    <div data-slot="fantasi-quill-textarea" className={cn("w-full", className)}>
      <label htmlFor={inputId} className="mb-2 block text-lg font-semibold">{label}</label>
      <div className="relative pb-5 pr-10 sm:pr-14">
        <div className="relative rounded-[4px_26px_4px_4px] bg-vellum bg-(image:--realm-grain) shadow-[0_8px_18px_rgb(0_0_0/0.24)] outline-offset-3 outline-ring focus-within:outline-2">
          <span aria-hidden className="pointer-events-none absolute inset-2 rounded-[2px_20px_2px_2px] border border-ink/30" />
          <span aria-hidden className="realm-pip pointer-events-none absolute left-1/2 top-0 size-5 -translate-x-1/2 bg-ink/60" />
          <textarea
            id={inputId}
            rows={rows}
            maxLength={maxLength}
            value={value}
            aria-describedby={`${inputId}-ink`}
            onFocus={(event) => {
              playSfx("quill", event.currentTarget)
              onFocus?.(event)
            }}
            onChange={(event) => {
              const next = event.target.value
              if (next.length === maxLength) {
                playSfx("denied", event.currentTarget)
                shake(pot.current, 6)
              } else if (next.length > value.length && next.length % 24 === 0) {
                // A fresh dip every few words.
                playSfx("quill", event.currentTarget)
                quill.current?.animate(
                  [{ translate: "0 0" }, { translate: "0 9px", offset: 0.4 }, { translate: "0 0" }],
                  { duration: 360, easing: "ease-in-out" }
                )
                playFx("motes", pot.current, { amount: 0.3 })
              }
              setInner(next)
              onValueChange?.(next)
              onChange?.(event)
            }}
            className="relative block w-full resize-none bg-[repeating-linear-gradient(transparent_0_31px,color-mix(in_oklab,var(--ink)_20%,transparent)_31px_32px)] bg-local bg-[position:0_20px] px-7 py-5 text-lg leading-8 text-ink outline-none placeholder:italic placeholder:text-ink/75 disabled:cursor-not-allowed"
            {...props}
          />
        </div>
        <svg ref={pot} aria-hidden viewBox="0 0 100 150" className="pointer-events-none absolute -bottom-1 right-0 w-20 overflow-visible drop-shadow-[0_5px_6px_rgb(0_0_0/0.3)] sm:w-24">
          <clipPath id={clip}><path d={POT} /></clipPath>
          <g ref={quill}>
            <path d="M88-14C64-4 50 20 49 56l-2 68 3 1 4-61C76 54 92 24 88-14z" className="fill-vellum stroke-metal-ink" strokeWidth="1" strokeLinejoin="round" />
            <path d="M88-14C92 24 76 54 54 64l-1-9z" className="fill-lapis" fillOpacity="0.32" />
            <path d="M88-14C70 10 56 38 52 66l-4 58" className="fill-none stroke-metal-ink" strokeWidth="1.2" />
          </g>
          <path d={POT} className="fill-popover" fillOpacity="0.72" />
          <g clipPath={`url(#${clip})`}>
            <g className="transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateY(${144 - ratio * 42}px)` }}>
              <path d="M-20 0q15-5 30 0t30 0 30 0 30 0 30 0 30 0V60H-20Z" className={cn("animate-fantasi-wave motion-reduce:animate-none", low ? "fill-vermilion" : "fill-lapis")} />
            </g>
          </g>
          <path d="M22 118c1-7 6-12 13-14" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="3.5" strokeLinecap="round" />
          <path d={POT} className="fill-none stroke-metal" strokeWidth="1.8" />
          <path d="M32 82h36c2 0 2 6 0 6H32c-2 0-2-6 0-6z" className="fill-metal stroke-metal-ink" strokeWidth="0.8" />
          <path d="M33 84h33" stroke="#fff" strokeOpacity="0.75" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="flex flex-wrap justify-between gap-x-4 text-muted-foreground">
        <span>{hint}</span>
        <span id={`${inputId}-ink`} className={cn("tabular-nums", low && "font-semibold text-vermilion-ink")}>{remainingLabel(left)}</span>
      </div>
      <span role="status" className="sr-only">{left === 0 ? remainingLabel(0) : ""}</span>
    </div>
  )
}

export { QuillTextarea }
