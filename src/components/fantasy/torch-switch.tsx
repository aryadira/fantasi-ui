import * as React from "react"
import { Switch } from "radix-ui"

import { playFx } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

function TorchSwitch({ className, onClick, ...props }: React.ComponentProps<typeof Switch.Root>) {
  return (
    <Switch.Root
      data-slot="fantasy-torch-switch"
      className={cn(
        "group relative inline-flex h-8 w-16 shrink-0 cursor-pointer items-center mat-pit rounded-full border-2 border-input bg-muted outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-metal-ink data-[state=checked]:bg-[color-mix(in_oklab,var(--gold)_55%,var(--card))] data-[state=checked]:shadow-[inset_0_2px_5px_rgb(0_0_0/0.3),0_0_18px_color-mix(in_oklab,var(--gold)_55%,transparent)]",
        className
      )}
      onClick={(event) => {
        // Runs before the state changes.
        const lit = event.currentTarget.dataset.state === "checked"
        const box = event.currentTarget.getBoundingClientRect()
        playSfx(lit ? "extinguish" : "ignite", event.currentTarget)
        playFx(lit ? "puff" : "sparks", event.currentTarget, {
          amount: 0.7,
          color: lit ? undefined : "gold",
          at: { x: box.right - 18, y: box.top + 10 },
        })
        onClick?.(event)
      }}
      {...props}
    >
      <Switch.Thumb className="pointer-events-none relative block size-7 -translate-y-0.5 translate-x-0.5 transition-transform duration-300 ease-out data-[state=checked]:translate-x-[34px] motion-reduce:transition-none">
        <svg aria-hidden viewBox="0 0 28 28" className="size-full overflow-visible">
          <g className="origin-[14px_17px] scale-0 opacity-0 transition-[scale,opacity] duration-300 group-data-[state=checked]:scale-100 group-data-[state=checked]:opacity-100">
            <g className="origin-[14px_17px] animate-fantasy-flame motion-reduce:animate-none">
              <path
                d="M14-3c1 5 7 7 7 13 0 5-3 8-7 8s-7-3-7-8c0-3 2-4 3-7 1 2 2 3 3 3 1-3-1-5 1-9Z"
                className="fill-vermilion"
              />
              <path d="M14 6c1 3 4 4 4 7 0 3-2 5-4 5s-4-2-4-5c0-2 3-3 4-7Z" className="fill-gold" />
            </g>
          </g>
          <path
            d="M14 13c2-2-2-4 0-7s-1-4 0-6"
            className="fill-none stroke-muted-foreground transition-opacity duration-300 group-data-[state=checked]:opacity-0"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M8 16h12l-1.5 4h-9z" className="fill-metal-ink" />
          <path d="M11 20h6l-1.2 8h-3.6z" className="fill-wood" />
        </svg>
      </Switch.Thumb>
    </Switch.Root>
  )
}

export { TorchSwitch }
