import * as React from "react"

import { playFx } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

type TomeEntry = {
  value: string
  label: string
  /** Longer text shown on the left page. */
  description?: React.ReactNode
  hint?: string
  icon?: React.ReactNode
  /** Extra words that should find this entry. */
  keywords?: string
}

/** A command palette in an open book: search on the right, details on the left. */
function CommandTome({
  label,
  entries,
  placeholder = "Search the pages…",
  emptyLabel = "This page is blank.",
  onSelect,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "onSelect"> & {
  label: string
  entries: TomeEntry[]
  placeholder?: string
  emptyLabel?: string
  onSelect?: (value: string) => void
}) {
  const id = React.useId()
  const list = React.useRef<HTMLUListElement>(null)
  const [query, setQuery] = React.useState("")
  const [active, setActive] = React.useState(0)
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = entries.filter((entry) => {
    const text = `${entry.label} ${entry.hint ?? ""} ${entry.keywords ?? ""}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })
  const index = Math.min(active, found.length - 1)
  const entry = found[index]

  function move(next: number) {
    if (found.length === 0) return
    const wrapped = (next + found.length) % found.length
    setActive(wrapped)
    playSfx("tick", list.current)
    list.current?.children[wrapped]?.scrollIntoView({ block: "nearest" })
  }

  function choose(position: number) {
    const picked = found[position]
    if (!picked) return void playSfx("denied", list.current)
    setActive(position)
    playSfx("page", list.current)
    playFx("motes", list.current?.children[position], { amount: 0.5 })
    onSelect?.(picked.value)
  }

  const page = "relative min-w-0 bg-vellum bg-(image:--realm-grain) text-ink"
  const border = <span aria-hidden className="pointer-events-none absolute inset-2.5 rounded-[3px] border border-ink/30" />

  return (
    <div data-slot="fantasy-command-tome" className={cn("relative w-full max-w-3xl drop-shadow-[0_14px_22px_rgb(0_0_0/0.32)]", className)} {...props}>
      {/* Cover edge and ribbon */}
      <span aria-hidden className="absolute -inset-x-2 -bottom-2 top-1 rounded-[10px] border border-metal bg-lapis bg-[linear-gradient(90deg,rgb(0_0_0/0.3),transparent_12%,transparent_88%,rgb(0_0_0/0.3))]" />
      <span aria-hidden className="absolute -bottom-9 left-[58%] h-14 w-5 bg-vermilion bg-[linear-gradient(90deg,rgb(255_255_255/0.28),transparent_55%)] [clip-path:polygon(0_0,100%_0,100%_100%,50%_78%,0_100%)]" />
      <div className="relative grid sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className={cn(page, "hidden min-h-88 rounded-l-[6px] p-8 shadow-[inset_-34px_0_34px_-26px_rgb(80_50_20/0.5)] sm:block")}>
          {border}
          {entry ? (
            <div key={entry.value} className="grid animate-fantasy-arrive justify-items-center gap-3 text-center motion-reduce:animate-none">
              <span aria-hidden className="relative grid size-32 place-items-center">
                <svg viewBox="0 0 128 128" className="absolute inset-0 size-full fill-none stroke-ink/45">
                  <circle cx="64" cy="64" r="60" />
                  <circle cx="64" cy="64" r="54" strokeDasharray="1 5" />
                  <path d="M64 4v-6M64 124v6M4 64h-6M124 64h6" />
                </svg>
                <span className="[&_svg]:size-16">{entry.icon}</span>
              </span>
              <p className="font-display text-3xl font-bold leading-none">{entry.label}</p>
              <span aria-hidden className="realm-divider h-4 w-24 bg-ink/60" />
              <p className="text-pretty leading-snug">{entry.description}</p>
            </div>
          ) : null}
        </div>
        <div className={cn(page, "rounded-[6px] p-6 shadow-[inset_34px_0_34px_-26px_rgb(80_50_20/0.5)] sm:rounded-l-none")}>
          {border}
          <div className="relative flex items-center gap-3 border-b border-ink/40 px-2 pb-1 focus-within:border-ink focus-within:shadow-[0_1px_0_var(--ink)]">
            <svg aria-hidden viewBox="0 0 20 20" className="size-5 shrink-0 fill-none stroke-current stroke-[1.8]" strokeLinecap="round">
              <circle cx="8.5" cy="8.5" r="6" />
              <path d="M13 13l5 5" />
            </svg>
            <input
              role="combobox"
              aria-label={label}
              aria-expanded
              aria-autocomplete="list"
              aria-controls={`${id}-list`}
              aria-activedescendant={entry ? `${id}-${entry.value}` : undefined}
              value={query}
              placeholder={placeholder}
              onFocus={(event) => playSfx("quill", event.currentTarget)}
              onChange={(event) => {
                setQuery(event.target.value)
                setActive(0)
              }}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") move(index + 1)
                else if (event.key === "ArrowUp") move(index - 1)
                else if (event.key === "Enter") choose(index)
                else if (event.key === "Escape" && query) setQuery("")
                else return
                event.preventDefault()
              }}
              className="h-10 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:italic placeholder:text-ink/75"
            />
          </div>
          <ul ref={list} id={`${id}-list`} role="listbox" aria-label={label} className="relative mt-3 grid h-64 content-start gap-0.5 overflow-y-auto pr-1">
            {found.map((item, i) => (
              <li
                key={item.value}
                id={`${id}-${item.value}`}
                role="option"
                aria-selected={i === index}
                onPointerMove={() => i !== index && setActive(i)}
                onClick={() => choose(i)}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-full py-1.5 pl-3 pr-4 text-lg leading-tight transition-[padding,background-color] duration-150 motion-reduce:transition-none [&_svg]:size-7",
                  i === index && "bg-ink/10 pl-5"
                )}
              >
                {item.icon}
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                {item.hint ? <span className="shrink-0 text-base opacity-80">{item.hint}</span> : null}
              </li>
            ))}
            {found.length === 0 ? <li className="px-3 py-4 text-center italic opacity-80">{emptyLabel}</li> : null}
          </ul>
        </div>
      </div>
      <span role="status" className="sr-only">{query && found.length === 0 ? emptyLabel : ""}</span>
    </div>
  )
}

export { CommandTome, type TomeEntry }
