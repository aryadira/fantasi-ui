import * as React from "react"

import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

function Rod({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("absolute inset-0 -z-10 block", className)}>
      <span className="absolute inset-y-[22%] left-0 w-3 rounded-l-full mat-metal bg-metal" />
      <span className="absolute inset-y-[22%] right-0 w-3 rounded-r-full mat-metal bg-metal" />
      <span className="absolute inset-x-2.5 inset-y-0 rounded-[3px] mat-wood bg-wood" />
    </span>
  )
}

function Scroll({
  title,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const open = openProp ?? innerOpen
  const contentId = React.useId()

  function toggle(event: React.MouseEvent) {
    playSfx(open ? "rollup" : "unroll", event.currentTarget)
    setInnerOpen(!open)
    onOpenChange?.(!open)
  }

  return (
    <div
      data-slot="fantasi-scroll"
      data-state={open ? "open" : "closed"}
      className={cn("w-full", className)}
      {...props}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={toggle}
        className="relative isolate z-10 flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 rounded-sm px-8 py-2 text-left font-display text-2xl font-medium leading-tight text-[#f6edd2] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Rod />
        <span className="min-w-0">{title}</span>
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          className={cn(
            "size-4 shrink-0 fill-none stroke-current stroke-2 transition-transform duration-500 motion-reduce:transition-none",
            open && "rotate-180"
          )}
        >
          <path d="M2 5l6 6 6-6" />
        </svg>
      </button>
      <div
        id={contentId}
        inert={!open}
        className={cn(
          "mx-5 grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.3,1.25,0.5,1)] motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="min-h-0 overflow-hidden bg-vellum bg-(image:--realm-grain) text-ink shadow-[inset_10px_0_12px_-10px_rgb(74_48_20/0.55),inset_-10px_0_12px_-10px_rgb(74_48_20/0.55)]">
          <div className="bg-[linear-gradient(rgb(74_48_20/0.35),transparent_18px,transparent_calc(100%-18px),rgb(74_48_20/0.35))] px-7 py-7">{children}</div>
        </div>
      </div>
      <div className="relative isolate h-5">
        <Rod />
      </div>
    </div>
  )
}

export { Scroll }
