import * as React from "react"

import { playSfx, useSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

/** Mutes and unmutes every Fantasy sound on the page. */
function SoundToggle({
  label = "Sound effects",
  className,
  onClick,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & { label?: string }) {
  const [enabled, setEnabled] = useSfx()

  return (
    <button
      type="button"
      data-slot="fantasy-sound-toggle"
      aria-label={label}
      aria-pressed={enabled}
      onClick={(event) => {
        setEnabled(!enabled)
        if (!enabled) playSfx("restore", event.currentTarget)
        onClick?.(event)
      }}
      className={cn(
        "grid size-9 shrink-0 cursor-pointer place-items-center rounded-sm text-metal-ink outline-none hover:brightness-110 focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <svg aria-hidden viewBox="0 0 32 32" className="size-7 overflow-visible fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* A herald's trumpet with a banner */}
        <path d="M2 12h16c4 0 6-2 8-5v14c-2-3-4-5-8-5H2z" className="fill-metal" />
        <path d="M6 16v11l3.5-3 3.5 3V16" className="fill-vermilion" />
        <g
          className={cn(
            "transition-opacity duration-200 motion-reduce:transition-none",
            enabled ? "opacity-100" : "opacity-0"
          )}
        >
          <path d="M29 10l2.5-2M29.5 14H33M29 18l2.5 2" />
        </g>
        <path
          d="M5 3l22 25"
          pathLength={1}
          className={cn(
            "stroke-vermilion-ink stroke-[2.5] transition-[stroke-dashoffset,opacity] duration-200 [stroke-dasharray:1] motion-reduce:transition-none",
            enabled ? "opacity-0 [stroke-dashoffset:1]" : "opacity-100 [stroke-dashoffset:0]"
          )}
        />
      </svg>
    </button>
  )
}

export { SoundToggle }
