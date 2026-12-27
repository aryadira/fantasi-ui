import * as React from "react"

import { prefersReducedMotion } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const TURN_MS = 750

/** Shows two pages side by side, or one where there is no room. Turn them with the corners or the arrow keys. */
function Spellbook({
  label,
  pages,
  page: pageProp,
  defaultPage = 0,
  onPageChange,
  previousLabel = "Previous page",
  nextLabel = "Next page",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  pages: React.ReactNode[]
  /** Index of the page on the left. */
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  previousLabel?: string
  nextLabel?: string
}) {
  const [innerPage, setInnerPage] = React.useState(defaultPage)
  const [wide, setWide] = React.useState(true)
  const [turn, setTurn] = React.useState<{ from: number; forward: boolean } | null>(null)
  const book = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef<number | undefined>(undefined)
  const step = wide ? 2 : 1
  const page = Math.floor(Math.min(Math.max(pageProp ?? innerPage, 0), pages.length - 1) / step) * step

  React.useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWide(entry.contentRect.width >= 520))
    observer.observe(book.current!)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer.current)
    }
  }, [])

  function go(forward: boolean) {
    const next = page + (forward ? step : -step)
    if (turn || next < 0 || next >= pages.length) return
    playSfx("page", book.current)
    if (!prefersReducedMotion()) {
      setTurn({ from: page, forward })
      timer.current = window.setTimeout(() => setTurn(null), TURN_MS)
    }
    setInnerPage(next)
    onPageChange?.(next)
  }

  const sheet = (index: number, side: "left" | "right") => (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col bg-vellum bg-(image:--realm-grain) px-6 pb-3 pt-7 text-ink",
        side === "left" ? "rounded-l-md shadow-[inset_-22px_0_22px_-18px_rgb(60_45_20/0.4)]" : "rounded-r-md shadow-[inset_22px_0_22px_-18px_rgb(60_45_20/0.4)]",
        !wide && "rounded-md"
      )}
    >
      <div className="flex-1">{pages[index]}</div>
      {index < pages.length ? (
        <p aria-hidden className="mt-4 flex items-center justify-center gap-2 text-sm tabular-nums">
          <span className="realm-pip size-2 bg-metal-ink/70" />
          {index + 1}
          <span className="realm-pip size-2 bg-metal-ink/70" />
        </p>
      ) : null}
    </div>
  )

  // While a leaf turns, the pages under it already belong to where it is going or coming from.
  const under = turn && wide ? (turn.forward ? [turn.from, page + 1] : [page, turn.from + 1]) : [page, page + 1]
  const leaf = turn && wide ? (turn.forward ? { front: turn.from + 1, back: page } : { front: page + 1, back: turn.from }) : null

  const corner = (forward: boolean) => {
    const next = page + (forward ? step : -step)
    return (
      <button
        type="button"
        aria-label={forward ? nextLabel : previousLabel}
        disabled={next < 0 || next >= pages.length}
        onClick={() => go(forward)}
        className={cn(
          "group/corner absolute bottom-0 z-20 size-12 cursor-pointer outline-none disabled:hidden",
          forward ? "right-0" : "left-0 -scale-x-100"
        )}
      >
        <svg aria-hidden viewBox="0 0 48 48" className="absolute bottom-0 right-0 size-9 overflow-visible transition-[width,height] duration-300 ease-out group-hover/corner:size-12 group-focus-visible/corner:size-12 motion-reduce:transition-none">
          <path d="M48 0L0 48H48Z" className="fill-[color-mix(in_oklab,var(--lapis)_30%,color-mix(in_oklab,var(--ink)_80%,#000))]" />
          <path d="M48 0L0 48Q4 14 10 10 16 4 48 0Z" className="fill-vellum stroke-metal group-focus-visible/corner:stroke-ring group-focus-visible/corner:stroke-3" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M22 20l5 5-5 5" className="fill-none stroke-ink" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" transform="translate(-4 -5)" />
        </svg>
      </button>
    )
  }

  return (
    <div
      ref={book}
      role="group"
      aria-label={label}
      data-slot="fantasi-spellbook"
      onKeyDown={(event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
        if (/^(INPUT|TEXTAREA|SELECT)$/.test((event.target as HTMLElement).tagName)) return
        event.preventDefault()
        go(event.key === "ArrowRight")
      }}
      className={cn("relative w-full max-w-3xl", className)}
      {...props}
    >
      <style href="fantasi-spellbook" precedence="default">{`
        @keyframes fantasi-page-forward { from { transform: rotateY(0deg) } to { transform: rotateY(-180deg) } }
        @keyframes fantasi-page-back { from { transform: rotateY(-180deg) } to { transform: rotateY(0deg) } }
        @keyframes fantasi-page-in { from { opacity: 0; transform: translateX(var(--from)) } }
      `}</style>
      <div className="realm-round relative border-(length:--realm-frame-w) border-metal bg-[color-mix(in_oklab,var(--lapis)_55%,color-mix(in_oklab,var(--ink)_80%,#000))] p-3 drop-shadow-[0_16px_20px_rgb(0_0_0/0.35)] [--notch:5px]">
        {["left-1 top-1", "right-1 top-1 rotate-90", "bottom-1 right-1 rotate-180", "bottom-1 left-1 -rotate-90"].map((position) => (
          <span key={position} aria-hidden className={cn("absolute size-7 rounded-tl-xl border-l-2 border-t-2 border-gold", position)} />
        ))}
        <div className="relative min-h-80 [perspective:1800px]">
          {/* The edges of the pages underneath */}
          <span aria-hidden className="absolute -inset-x-1 inset-y-0.5 rounded-lg bg-[repeating-linear-gradient(90deg,var(--vellum)_0_1px,color-mix(in_oklab,var(--vellum)_75%,var(--ink))_1px_2px)]" />
          <span aria-hidden className="absolute inset-0 rounded-md bg-vellum" />
          <div key={wide ? "spread" : page} className={cn("relative flex min-h-80", !wide && "motion-safe:[animation:fantasi-page-in_350ms_ease-out]")} style={{ "--from": "18px" } as React.CSSProperties}>
            {sheet(under[0], "left")}
            {wide ? sheet(under[1], "right") : null}
          </div>
          {leaf ? (
            <div
              aria-hidden
              className="absolute inset-y-0 right-0 z-10 w-1/2 origin-left [transform-style:preserve-3d]"
              style={{ animation: `${turn!.forward ? "fantasi-page-forward" : "fantasi-page-back"} ${TURN_MS}ms cubic-bezier(0.45,0.05,0.35,1) both` }}
            >
              <div className="absolute inset-0 flex [backface-visibility:hidden]">{sheet(leaf.front, "right")}</div>
              <div className="absolute inset-0 flex [backface-visibility:hidden] [transform:rotateY(180deg)]">{sheet(leaf.back, "left")}</div>
            </div>
          ) : null}
          {corner(false)}
          {corner(true)}
          <span aria-hidden className={cn("absolute -bottom-9 z-0 h-10 w-5 bg-vermilion [clip-path:polygon(0_0,100%_0,100%_100%,50%_72%,0_100%)]", wide ? "left-1/2 -translate-x-1/2" : "left-16")} />
        </div>
      </div>
      <span role="status" className="sr-only">
        {page + 1}
        {wide && page + 1 < pages.length ? `–${page + 2}` : ""} / {pages.length}
      </span>
    </div>
  )
}

function SpellbookTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 className={cn("mb-3 border-b border-metal pb-2 font-display text-2xl font-semibold leading-tight", className)} {...props} />
}

export { Spellbook, SpellbookTitle }
