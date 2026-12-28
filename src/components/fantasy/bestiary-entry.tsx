import * as React from "react"

import { Glyph, type GlyphName } from "@/components/fantasy/glyph"
import { playFx, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

type Affinity = { icon: GlyphName; label: string; tone?: "vermilion" | "verdigris" | "lapis" | "amethyst" | "gold" }

type Beast = { body: string; shade: string; light?: string; dark?: string; eyes: string }
const beasts = {
  wolf: {
    body: "M50 94L35 77 19 62 23 42 14 6 35 24 50 29 65 24 86 6 77 42 81 62 65 77Z",
    shade: "M50 29L65 24 86 6 77 42 81 62 65 77 50 94Z",
    light: "M50 44L61 64 56 82 50 88 44 82 39 64ZM20 15L31 28 25 36ZM14 6L35 24 23 42 27 26Z",
    dark: "M43 77h14l-7 9ZM80 15L69 28 75 36Z",
    eyes: "M28 47L43 54 35 58ZM72 47L57 54 65 58Z",
  },
  wyrm: {
    body: "M8 60L33 43 28 27 43 35 47 8 60 30 80 16 75 38C90 48 95 68 90 96H56C61 84 57 74 48 71L30 77 11 73 21 66Z",
    shade: "M75 38C90 48 95 68 90 96H72C80 76 74 58 58 48L80 16ZM11 73L21 66 40 65 48 71 30 77Z",
    light: "M33 43L47 40 58 48 34 52 8 60ZM43 35L47 8 52 32Z",
    dark: "M15 58l5-1-3 4ZM62 60c8 8 10 20 8 34",
    eyes: "M40 47L53 45 47 53Z",
  },
  wraith: {
    body: "M50 4C28 8 23 32 23 52 19 70 9 82 13 97 21 89 26 99 34 92 42 101 50 91 58 101 66 92 74 99 79 89 87 97 91 82 81 70 77 52 77 32 72 8 50 4Z",
    shade: "M50 4C72 8 77 32 77 52 81 70 91 82 87 97 79 89 74 99 66 92 58 101 56 60 70 30 50 4Z",
    light: "M50 4C32 8 26 30 27 50 30 34 36 18 50 4Z",
    dark: "M50 18C36 22 33 38 38 53 43 63 57 63 62 53 67 38 64 22 50 18Z",
    eyes: "M40 38c5-1 7 1 8 5-5 1-8-1-8-5ZM60 38c-5-1-7 1-8 5 5 1 8-1 8-5Z",
  },
} satisfies Record<string, Beast>

/** A field guide page. Touch the beast and it notices. */
function BestiaryEntry({
  name,
  kind,
  beast = "wolf",
  tone = "vermilion",
  danger = 1,
  dangerLabel = "Danger",
  weaknesses = [],
  weaknessLabel = "Weak to",
  resists = [],
  resistLabel = "Resists",
  provokeLabel = "Provoke",
  className,
  children,
  ...props
}: React.ComponentProps<"article"> & {
  name: string
  kind?: React.ReactNode
  /** A built-in drawing, or your own SVG or image. */
  beast?: keyof typeof beasts | React.ReactElement
  tone?: "vermilion" | "verdigris" | "lapis" | "amethyst"
  /** From 1 to 5. */
  danger?: number
  dangerLabel?: string
  weaknesses?: Affinity[]
  weaknessLabel?: string
  resists?: Affinity[]
  resistLabel?: string
  provokeLabel?: string
}) {
  const drawing = typeof beast === "string" ? (beasts[beast] as Beast) : null

  const affinities = (label: string, list: Affinity[]) =>
    list.length ? (
      <div>
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="mt-1 flex gap-2">
          {list.map((item) => (
            <span
              key={item.label}
              title={item.label}
              className="grid size-10 place-items-center rounded-full border border-metal bg-[color-mix(in_oklab,var(--ink)_88%,#000)] shadow-[inset_0_0_0_2px_rgb(255_255_255/0.12)]"
              style={{ color: `var(--${item.tone ?? "gold"})` }}
            >
              <Glyph name={item.icon} label={item.label} className="size-6" />
            </span>
          ))}
        </dd>
      </div>
    ) : null

  return (
    <article
      data-slot="fantasy-bestiary-entry"
      className={cn("relative w-full max-w-xs pt-52 text-popover-foreground drop-shadow-[0_12px_20px_rgb(0_0_0/0.28)]", className)}
      {...props}
    >
      <button
        type="button"
        aria-label={`${provokeLabel}: ${name}`}
        onClick={(event) => {
          playSfx("thunder", event.currentTarget)
          playFx("burst", event.currentTarget, { color: tone })
          shake(event.currentTarget, 9)
        }}
        className="group absolute left-1/2 top-0 z-10 h-64 w-[74%] -translate-x-1/2 cursor-pointer overflow-hidden rounded-t-full border-2 border-metal shadow-[inset_0_0_0_4px_rgb(255_255_255/0.12),0_8px_18px_rgb(0_0_0/0.3)] outline-none focus-visible:ring-3 focus-visible:ring-ring"
        style={{ "--beast": `var(--${tone})` } as React.CSSProperties}
      >
        <span aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,color-mix(in_oklab,var(--beast)_72%,var(--vellum)),color-mix(in_oklab,var(--beast)_35%,var(--ink))_48%,color-mix(in_oklab,var(--ink)_80%,#000)_85%)]" />
        <span aria-hidden className="absolute left-1/2 top-[14%] aspect-square w-[82%] -translate-x-1/2">
          <span className="absolute inset-0 animate-fantasy-turn rounded-full border border-dashed border-metal/50 motion-reduce:animate-none" />
        </span>
        {drawing ? (
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            strokeLinejoin="round"
            className="absolute inset-x-0 bottom-3 mx-auto h-[72%] origin-bottom overflow-visible transition-[scale] duration-500 ease-out group-hover:scale-108 motion-reduce:transition-none"
          >
            <path d={drawing.body} fill="color-mix(in oklab, var(--beast) 42%, var(--ink))" stroke="color-mix(in oklab, var(--ink) 60%, #000)" strokeWidth="1.2" />
            <path d={drawing.shade} fill="#000" fillOpacity="0.28" />
            {drawing.light ? <path d={drawing.light} fill="#fff" fillOpacity="0.22" /> : null}
            {drawing.dark ? <path d={drawing.dark} fill="color-mix(in oklab, var(--ink) 40%, #000)" /> : null}
            <g className="animate-fantasy-glow [filter:drop-shadow(0_0_3px_var(--gold))] motion-reduce:animate-none">
              <path d={drawing.eyes} fill="var(--gold)" />
            </g>
          </svg>
        ) : (
          <span className="absolute inset-0 grid place-items-center">{beast}</span>
        )}
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-[linear-gradient(transparent,color-mix(in_oklab,var(--ink)_70%,#000))]" />
      </button>
      <div className="notch notch-panel [--edge-w:var(--realm-frame-w,2px)] [--edge:var(--metal)] [--fill:var(--popover)] [--notch:16px]">
        <div className="px-6 pb-6 pt-16 text-center">
          <h3 className="font-display text-2xl font-semibold leading-tight">{name}</h3>
          {kind ? <p className="text-muted-foreground">{kind}</p> : null}
          <p role="img" aria-label={`${dangerLabel}: ${danger} / 5`} className="mt-2 flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((level) => (
              <Glyph key={level} name="skull" className={cn("size-5", level <= danger ? "text-vermilion" : "text-muted opacity-60")} />
            ))}
          </p>
          <dl className="mt-4 flex justify-center gap-7">
            {affinities(weaknessLabel, weaknesses)}
            {affinities(resistLabel, resists)}
          </dl>
          {children ? <div className="mt-4 border-t border-metal/50 pt-4 leading-snug">{children}</div> : null}
        </div>
      </div>
    </article>
  )
}

export { BestiaryEntry, type Affinity }
