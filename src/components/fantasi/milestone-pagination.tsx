import * as React from "react"

import { playFx } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

function visiblePages(page: number, count: number, siblings: number) {
  const pages = new Set([1, count])
  for (let i = page - siblings; i <= page + siblings; i++) if (i > 1 && i < count) pages.add(i)
  const sorted = [...pages].filter((n) => n >= 1).sort((a, b) => a - b)
  // A negative number stands for the pebbles where pages are skipped.
  return sorted.flatMap((n, i) => {
    const gap = i ? n - sorted[i - 1] : 1
    return gap === 1 ? [n] : gap === 2 ? [n - 1, n] : [-n, n]
  })
}

/** Page numbers carved on roadside stones. */
function MilestonePagination({
  label = "Pagination",
  count,
  page: pageProp,
  defaultPage = 1,
  onPageChange,
  siblings = 1,
  getHref,
  previousLabel = "Previous page",
  nextLabel = "Next page",
  className,
  ...props
}: Omit<React.ComponentProps<"nav">, "children"> & {
  label?: string
  count: number
  /** Starts at 1. */
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  /** Stones on each side of the current one. */
  siblings?: number
  /** Turns the stones into links. */
  getHref?: (page: number) => string
  previousLabel?: string
  nextLabel?: string
}) {
  const [innerPage, setInnerPage] = React.useState(defaultPage)
  const page = pageProp ?? innerPage

  function go(next: number, element: Element) {
    if (next === page) return
    playSfx("thud", element)
    playFx("puff", element, { amount: 0.5 })
    setInnerPage(next)
    onPageChange?.(next)
  }

  const target = (n: number, disabled = false) =>
    getHref && !disabled
      ? { as: "a" as const, props: { href: getHref(n), onClick: (event: React.MouseEvent) => go(n, event.currentTarget) } }
      : { as: "button" as const, props: { type: "button" as const, disabled, onClick: (event: React.MouseEvent) => go(n, event.currentTarget) } }

  const arrow = (forward: boolean) => {
    const next = page + (forward ? 1 : -1)
    const { as: Tag, props: action } = target(next, next < 1 || next > count)
    return (
      <Tag
        {...(action as object)}
        aria-label={forward ? nextLabel : previousLabel}
        className="grid size-7 sm:size-8 shrink-0 cursor-pointer place-items-center self-center rounded-full border border-metal bg-card text-metal-ink outline-none transition-[background-color,translate] duration-200 ease-out hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-40"
      >
        <svg aria-hidden viewBox="0 0 16 16" className={cn("size-3.5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]", !forward && "rotate-180")}>
          <path d="M5.5 2.5L11 8l-5.5 5.5" />
        </svg>
      </Tag>
    )
  }

  return (
    <nav aria-label={label} data-slot="fantasi-milestone-pagination" className={cn("flex max-w-full justify-center gap-1 sm:gap-1.5", className)} {...props}>
      {arrow(false)}
      <ol className="flex items-end gap-0.5 border-b sm:gap-1 border-metal px-1">
        {visiblePages(page, count, siblings).map((n) => {
          if (n < 0)
            return (
              <li key={n} aria-hidden className="flex w-5 items-end sm:w-6 justify-center gap-0.5 pb-px">
                <span className="h-1.5 w-2 rounded-t-full bg-metal/70" />
                <span className="h-2.5 w-2.5 rounded-t-full bg-metal" />
                <span className="h-1.5 w-1.5 rounded-t-full bg-metal/70" />
              </li>
            )
          const current = n === page
          const { as: Tag, props: action } = target(n)
          return (
            <li key={n}>
              <Tag
                {...(action as object)}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "relative grid w-7.5 sm:w-8 cursor-pointer place-items-center rounded-t-full border border-b-0 border-metal pt-2 text-sm font-bold tabular-nums outline-none transition-[height,background-color,color] duration-300 ease-[cubic-bezier(0.2,1.5,0.4,1)] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
                  current ? "h-14 border-gold bg-button text-button-ink" : "mat-panel h-10 bg-card text-card-foreground hover:h-12"
                )}
              >
                {current ? <span aria-hidden className="realm-pip absolute left-1/2 top-1.5 size-3.5 -translate-x-1/2 bg-gold" /> : null}
                <span className={current ? "pt-3" : undefined}>{n}</span>
              </Tag>
            </li>
          )
        })}
      </ol>
      {arrow(true)}
    </nav>
  )
}

export { MilestonePagination }
