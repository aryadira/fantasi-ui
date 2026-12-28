import * as React from "react"

import { cn } from "@/lib/utils"

const corners = [
  "left-(--realm-ornament-inset) top-(--realm-ornament-inset)",
  "right-(--realm-ornament-inset) top-(--realm-ornament-inset) rotate-90",
  "bottom-(--realm-ornament-inset) right-(--realm-ornament-inset) rotate-180",
  "bottom-(--realm-ornament-inset) left-(--realm-ornament-inset) -rotate-90",
]

function Frame({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="fantasy-frame"
      className={cn("relative isolate p-7 text-card-foreground drop-shadow-[0_6px_10px_rgb(0_0_0/0.22)]", className)}
      {...props}
    >
      <span
        aria-hidden
        className="notch mat-metal notch-panel absolute! inset-0 -z-10 [--edge-w:var(--realm-frame-w,4px)] [--edge:var(--metal)] [--fill:var(--card)] [--notch:18px]"
      />
      <span
        aria-hidden
        className="notch pointer-events-none absolute! inset-[9px] -z-10 opacity-55 [--edge-w:1px] [--edge:var(--metal-ink)] [--fill:var(--card)] [--notch:16px] before:[background-image:var(--realm-panel)]"
      />
      {corners.map((position) => (
        <span
          key={position}
          aria-hidden
          className={cn("realm-ornament pointer-events-none absolute size-(--realm-ornament-size) bg-metal bg-(image:--realm-sheen)", position)}
        />
      ))}
      {children}
    </div>
  )
}

function FrameHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="fantasy-frame-header"
      className={cn("mb-4 flex flex-col gap-1", className)}
      {...props}
    />
  )
}

function FrameTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="fantasy-frame-title"
      className={cn("font-display text-3xl font-semibold leading-none", className)}
      {...props}
    />
  )
}

function FrameDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="fantasy-frame-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  )
}

function FrameFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="fantasy-frame-footer"
      className={cn("mt-6 flex flex-wrap items-center gap-3", className)}
      {...props}
    />
  )
}

export { Frame, FrameHeader, FrameTitle, FrameDescription, FrameFooter }
