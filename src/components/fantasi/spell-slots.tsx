import * as React from "react"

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

  function toggle(index: number) {
    const next = index < value ? index : index + 1
    setInnerValue(next)
    onValueChange?.(next)
  }

  const gem = (filled: boolean) => (
    <svg aria-hidden viewBox="0 0 28 28" className="size-7">
      <path d="M14 1l11 13-11 13L3 14z" className="fill-muted stroke-lapis-ink" strokeWidth="1.5" />
      <g
        className={cn(
          "origin-center transition-[scale,opacity] duration-300 ease-out motion-reduce:transition-none",
          filled ? "scale-100 opacity-100" : "scale-0 opacity-0"
        )}
      >
        <path d="M14 5l7.6 9L14 23l-7.6-9z" className="fill-lapis" />
        <path d="M14 5l7.6 9H6.4z" fill="rgb(255 255 255 / 0.3)" />
      </g>
    </svg>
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
            onClick={() => toggle(i)}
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
