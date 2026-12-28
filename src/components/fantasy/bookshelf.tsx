import * as React from "react"

import { Glyph, type GlyphName } from "@/components/fantasy/glyph"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const tones = {
  lapis: "[--cover:var(--lapis)] text-white",
  verdigris: "[--cover:var(--verdigris)] text-white",
  amethyst: "[--cover:var(--amethyst)] text-white",
  vermilion: "[--cover:var(--vermilion)] text-white",
  gold: "[--cover:var(--gold)] text-ink",
  vellum: "[--cover:var(--vellum)] text-ink",
}

const heights = ["min-h-52", "min-h-46", "min-h-56", "min-h-49", "min-h-54"]

type ShelfBook = {
  value: string
  label: string
  /** Makes the spine a link. */
  href?: string
  tone?: keyof typeof tones
  glyph?: GlyphName
}

/** Navigation by book spines. The chosen book stands out of the row. */
function Bookshelf({
  label,
  books,
  value: valueProp,
  defaultValue,
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"nav">, "children" | "defaultValue"> & {
  label: string
  books: ShelfBook[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}) {
  const [innerValue, setInnerValue] = React.useState(defaultValue)
  const value = valueProp ?? innerValue

  return (
    <nav aria-label={label} data-slot="fantasy-bookshelf" className={cn("relative w-fit max-w-full", className)} {...props}>
      <ul className="flex items-end gap-1 overflow-x-auto px-5 pt-7 [scrollbar-width:thin]">
        {books.map((book, index) => {
          const current = book.value === value
          const Tag = book.href ? "a" : "button"
          return (
            <li key={book.value} className="shrink-0">
              <Tag
                {...(book.href ? { href: book.href } : { type: "button" as const })}
                aria-current={current ? (book.href ? "page" : "true") : undefined}
                onPointerEnter={(event: React.PointerEvent) => event.pointerType === "mouse" && playSfx("tick", event.currentTarget)}
                onClick={(event: React.MouseEvent) => {
                  playSfx("pickup", event.currentTarget)
                  setInnerValue(book.value)
                  onValueChange?.(book.value)
                }}
                className={cn(
                  "relative flex w-12 cursor-pointer flex-col items-center gap-2 overflow-hidden rounded-t-md border border-b-0 border-metal bg-(--cover) bg-[linear-gradient(90deg,rgb(0_0_0/0.28),rgb(255_255_255/0.22)_24%,transparent_48%,rgb(0_0_0/0.22))] px-1 pb-3 pt-4 outline-none transition-[translate,filter] duration-300 ease-[cubic-bezier(0.2,1.5,0.4,1)] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current motion-reduce:transition-none",
                  heights[index % heights.length],
                  tones[book.tone ?? (["lapis", "verdigris", "amethyst", "vermilion"] as const)[index % 4]],
                  current ? "-translate-y-4 -mb-4 pb-7" : "translate-y-0 hover:-translate-y-2"
                )}
              >
                <span aria-hidden className="h-1.5 w-full shrink-0 border-y border-metal" />
                {book.glyph ? <Glyph name={book.glyph} className="size-6 shrink-0" /> : <span aria-hidden className="realm-pip size-4 shrink-0 bg-current" />}
                <span className="flex-1 whitespace-nowrap text-center font-display text-lg font-semibold leading-none [writing-mode:vertical-rl]">{book.label}</span>
                <span aria-hidden className="h-1.5 w-full shrink-0 border-y border-metal" />
                {current ? <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gold" /> : null}
              </Tag>
            </li>
          )
        })}
      </ul>
      <div aria-hidden className="mat-panel relative h-4 rounded-b-md border border-metal bg-card drop-shadow-[0_8px_8px_rgb(0_0_0/0.28)]">
        <span className="realm-ornament absolute -left-2 top-1/2 size-5 -translate-y-1/2 bg-metal" />
        <span className="realm-ornament absolute -right-2 top-1/2 size-5 -translate-y-1/2 bg-metal" />
      </div>
    </nav>
  )
}

export { Bookshelf, type ShelfBook }
