import * as React from "react"

import { playFx, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

/** An arched double door. Its children stand on the other side. */
function CastleDoor({
  label = "Open the door",
  openLabel = "Close the door",
  locked = false,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  label?: string
  openLabel?: string
  /** A locked door rattles instead of opening. */
  locked?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const open = openProp ?? innerOpen
  const contentId = React.useId()
  const frame = React.useRef<HTMLDivElement>(null)

  function toggle() {
    const door = frame.current
    if (locked && !open) {
      playSfx("lock", door)
      shake(door, 4)
      return
    }
    playSfx("creak", door)
    if (open) window.setTimeout(() => playSfx("thud", door), 520)
    else playFx("motes", door)
    setInnerOpen(!open)
    onOpenChange?.(!open)
  }

  const leaf = (side: "left" | "right") => (
    <span
      aria-hidden
      onClick={open ? undefined : toggle}
      className={cn(
        "mat-panel absolute inset-y-0 w-1/2 bg-[color-mix(in_oklab,var(--lapis)_26%,var(--card))] transition-[transform,opacity] duration-900 ease-[cubic-bezier(0.5,0,0.3,1)] motion-reduce:transition-none",
        side === "left" ? "left-0 origin-left" : "right-0 origin-right",
        open
          ? cn("pointer-events-none", side === "left" ? "[transform:rotateY(-100deg)]" : "[transform:rotateY(100deg)]")
          : "cursor-pointer"
      )}
    >
      <svg viewBox="0 0 100 200" preserveAspectRatio="none" className={cn("absolute inset-0 size-full fill-none stroke-metal", side === "right" && "-scale-x-100")}>
        <g vectorEffect="non-scaling-stroke" className="[&>*]:[vector-effect:non-scaling-stroke]">
          <path d="M99.5 0V200" strokeWidth="2" />
          <path d="M9 190V66Q14 26 91 13V190Z" strokeWidth="1.5" />
          <path d="M15 184V70Q22 36 85 22V184Z" strokeWidth="1" strokeOpacity="0.5" />
          <path d="M15 122H85M50 122V184M15 153H85" strokeWidth="1" strokeOpacity="0.5" />
          <path d="M22 114C24 82 46 86 50 64 54 86 76 82 78 114M50 64V114M34 100c4-10 12-10 16 2 4-12 12-12 16-2" strokeWidth="1.5" />
        </g>
      </svg>
      <span className={cn("absolute top-[56%] size-7 rounded-full border-[3px] border-gold drop-shadow-[0_3px_2px_rgb(0_0_0/0.4)]", side === "left" ? "right-3" : "left-3")}>
        <span className="realm-pip absolute -top-2 left-1/2 size-3.5 -translate-x-1/2 bg-gold" />
      </span>
    </span>
  )

  return (
    <div
      data-slot="fantasy-castle-door"
      data-state={open ? "open" : "closed"}
      className={cn("relative w-full max-w-md pb-6 pt-3", className)}
      {...props}
    >
      <div
        ref={frame}
        className="relative border-(length:--realm-frame-w) border-metal bg-card p-2 drop-shadow-[0_12px_18px_rgb(0_0_0/0.3)] [border-radius:50%_50%_12px_12px/110px_110px_12px_12px]"
      >
        <div className="relative isolate min-h-72 overflow-hidden border border-metal/60 bg-[color-mix(in_oklab,var(--ink)_45%,#000)] [border-radius:50%_50%_8px_8px/102px_102px_8px_8px] [perspective:900px]">
          <div
            id={contentId}
            inert={!open}
            className={cn(
              "flex min-h-72 w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_45%,color-mix(in_oklab,var(--gold)_34%,var(--popover)),var(--popover)_70%)] px-8 pb-10 pt-14 text-center text-popover-foreground transition-[scale,filter] duration-900 ease-out motion-reduce:transition-none",
              open ? "scale-100" : "scale-90 brightness-50"
            )}
          >
            {children}
          </div>
          {leaf("left")}
          {leaf("right")}
        </div>
        <span aria-hidden className="realm-ornament absolute left-1/2 top-0 size-8 -translate-1/2 bg-gold" />
        <button
          type="button"
          aria-expanded={open}
          aria-controls={contentId}
          aria-label={open ? openLabel : label}
          onClick={toggle}
          className="absolute bottom-0 left-1/2 grid size-13 -translate-x-1/2 translate-y-1/2 cursor-pointer place-items-center rounded-full border-2 border-metal bg-button text-button-ink outline-none transition-[scale] duration-200 ease-out hover:scale-108 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring motion-reduce:transition-none"
        >
          <svg aria-hidden viewBox="0 0 32 32" className="size-7 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 14v-3a6 6 0 0 1 12 0v3" className={cn("origin-[22px_14px] transition-[rotate] duration-300 motion-reduce:transition-none", open && "rotate-28")} />
            <path d="M7 14h18v12H7z" className="fill-current" />
            <path d="M16 18v4" className="stroke-button" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export { CastleDoor }
