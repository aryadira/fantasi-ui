import * as React from "react"

import { playFx, pop } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

function SpellSlots({
  label,
  total,
  value: valueProp,
  defaultValue = total,
  onValueChange,
  readOnly = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  label: string
  total: number
  /** Slots still available. */
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  readOnly?: boolean
}) {
  const [innerValue, setInnerValue] = React.useState(defaultValue)
  const value = valueProp ?? innerValue

  function toggle(index: number, element: Element) {
    const next = index < value ? index : index + 1
    playSfx(next > value ? "restore" : "spend", element)
    playFx(next > value ? "motes" : "sparks", element, { color: "lapis-ink", amount: 0.6 })
    pop(element, 0.2)
    setInnerValue(next)
    onValueChange?.(next)
  }

  const gem = (filled: boolean) => (
    <span
      aria-hidden
      className={cn(
        "relative block transition-[filter] duration-500",
        filled && "drop-shadow-[0_0_6px_var(--lapis-ink)]",
        "size-9"
      )}
    >
      <span className="realm-pip absolute inset-0 bg-metal bg-(image:--realm-sheen)" />
      <span className="realm-pip absolute inset-[3px] bg-[color-mix(in_oklab,var(--ink)_80%,var(--lapis))]" />
      <span
        className={cn(
          "realm-pip absolute inset-[4.5px] bg-lapis bg-[linear-gradient(135deg,rgb(255_255_255/0.75)_0_30%,rgb(255_255_255/0.2)_30%_50%,rgb(0_0_0/0.12)_50%_72%,rgb(0_0_0/0.4)_72%)] transition-[scale,opacity] duration-300 ease-out motion-reduce:transition-none",
          filled ? "scale-100 opacity-100" : "scale-0 opacity-0"
        )}
      />
    </span>
  )

  return (
    <div
      role={readOnly ? "img" : "group"}
      aria-label={readOnly ? `${label}: ${value} / ${total}` : label}
      data-slot="fantasi-spell-slots"
      className={cn("inline-flex", className)}
      {...props}
    >
      {Array.from({ length: total }, (_, i) =>
        readOnly ? (
          <span key={i} className="p-0.5">
            {gem(i < value)}
          </span>
        ) : (
          <button
            key={i}
            type="button"
            aria-label={`${label} ${i + 1}`}
            aria-pressed={i < value}
            onClick={(event) => toggle(i, event.currentTarget)}
            className="cursor-pointer rounded-sm p-0.5 outline-none hover:brightness-110 focus-visible:ring-2 focus-visible:ring-ring"
          >
            {gem(i < value)}
          </button>
        )
      )}
    </div>
  )
}

export { SpellSlots }
