import * as React from "react"

import { gleam, playFx, pop, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"
import { Glyph, type GlyphName } from "@/components/fantasy/glyph"

type Skill = {
  id: string
  name: string
  description?: React.ReactNode
  glyph: GlyphName
  /** Position on the canvas in percent. Roots usually sit at the bottom. */
  x: number
  y: number
  requires?: string[]
  cost?: number
  tone?: "vermilion" | "verdigris" | "lapis" | "amethyst"
}

const defaultMessages = {
  points: (points: number) => `${points} points left`,
  learned: "Learned",
  available: (cost: number) => `Costs ${cost}`,
  locked: (names: string[]) => `Needs ${names.join(", ")}`,
  poor: (cost: number) => `Needs ${cost} points`,
}

/** Abilities strung together like a constellation. Click a lit star to learn it. */
function SkillTree({
  label,
  skills,
  points: pointsProp,
  defaultPoints = 3,
  value: valueProp,
  defaultValue = [],
  onLearn,
  messages,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  label: string
  skills: Skill[]
  /** Points to spend. */
  points?: number
  defaultPoints?: number
  /** Ids of learned skills. */
  value?: string[]
  defaultValue?: string[]
  onLearn?: (id: string, learned: string[], pointsLeft: number) => void
  messages?: Partial<typeof defaultMessages>
}) {
  const text = { ...defaultMessages, ...messages }
  const [innerPoints, setInnerPoints] = React.useState(defaultPoints)
  const [innerValue, setInnerValue] = React.useState(defaultValue)
  const [focus, setFocus] = React.useState(skills[0]?.id)
  const points = pointsProp ?? innerPoints
  const learned = valueProp ?? innerValue
  const detailId = React.useId()
  const byId = new Map(skills.map((skill) => [skill.id, skill]))

  function stateOf({ id, requires = [], cost = 1 }: Skill): { state: "learned" | "locked" | "available"; note: string } {
    if (learned.includes(id)) return { state: "learned", note: text.learned }
    const missing = requires.filter((need) => !learned.includes(need))
    if (missing.length > 0) return { state: "locked", note: text.locked(missing.map((need) => byId.get(need)?.name ?? need)) }
    if (cost > points) return { state: "locked", note: text.poor(cost) }
    return { state: "available", note: text.available(cost) }
  }

  function learn(skill: Skill, element: Element) {
    setFocus(skill.id)
    const { state } = stateOf(skill)
    if (state === "learned") return
    if (state === "locked") {
      playSfx("denied", element)
      return shake(element, 4)
    }
    const next = [...learned, skill.id]
    const left = points - (skill.cost ?? 1)
    playSfx("complete", element)
    playFx("burst", element, { color: skill.tone ?? "lapis" })
    pop(element, 0.25)
    setInnerValue(next)
    setInnerPoints(left)
    onLearn?.(skill.id, next, left)
  }

  const shown = byId.get(focus ?? "")

  return (
    <div data-slot="fantasy-skill-tree" className={cn("w-full max-w-lg", className)} {...props}>
      <div role="group" aria-label={label} className="relative aspect-[5/4] w-full">
        <svg aria-hidden viewBox="0 0 100 80" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          {skills.flatMap((skill) =>
            (skill.requires ?? []).map((need) => {
              const from = byId.get(need)
              if (!from) return null
              const d = `M${from.x} ${from.y * 0.8}L${skill.x} ${skill.y * 0.8}`
              const reached = learned.includes(need)
              const done = reached && learned.includes(skill.id)
              return (
                <g key={`${need}-${skill.id}`} fill="none" strokeLinecap="round">
                  <path d={d} stroke="var(--input)" strokeWidth="1.5" strokeDasharray={reached ? undefined : "1 6"} vectorEffect="non-scaling-stroke" />
                  <path d={d} stroke="var(--gold)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" className="drop-shadow-[0_0_1px_var(--gold)] transition-opacity duration-700 motion-reduce:transition-none" style={{ opacity: done ? 1 : 0 }} />
                  {reached && !done ? (
                    <path d={d} stroke="var(--gold-ink)" strokeWidth="2.5" strokeDasharray="1 14" vectorEffect="non-scaling-stroke" className="[animation:fantasy-sap_900ms_linear_infinite] motion-reduce:animate-none" />
                  ) : null}
                </g>
              )
            })
          )}
        </svg>
        {skills.map((skill) => {
          const { state, note } = stateOf(skill)
          const tone = `var(--${skill.tone ?? "lapis"})`
          return (
            <button
              key={skill.id}
              type="button"
              aria-label={`${skill.name}. ${note}`}
              aria-pressed={state === "learned"}
              aria-disabled={state === "locked" || undefined}
              aria-describedby={focus === skill.id ? detailId : undefined}
              onClick={(event) => learn(skill, event.currentTarget)}
              onFocus={() => setFocus(skill.id)}
              onPointerEnter={() => setFocus(skill.id)}
              onPointerMove={gleam}
              className="absolute size-14 -translate-1/2 cursor-pointer rounded-full outline-none transition-[scale] duration-200 hover:scale-108 focus-visible:ring-3 focus-visible:ring-ring motion-reduce:transition-none sm:size-16"
              style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
            >
              <svg aria-hidden viewBox="0 0 64 64" className="absolute inset-0 size-full overflow-visible">
                {state === "learned" ? <circle cx="32" cy="32" r="33" fill={tone} className="blur-md" fillOpacity="0.55" /> : null}
                <circle cx="32" cy="32" r="28" fill={state === "learned" ? tone : "var(--card)"} className="transition-[fill] duration-500" />
                {state === "learned" ? <path d="M4 32a28 28 0 0 1 56 0c-16-7-40-7-56 0Z" fill="white" fillOpacity="0.2" /> : null}
                <circle cx="32" cy="32" r="28" fill="none" stroke={state === "locked" ? "var(--input)" : "color-mix(in oklab, var(--metal) 50%, var(--metal-ink))"} strokeWidth="1.8" />
                {state === "available" ? <circle cx="32" cy="32" r="33" fill="none" stroke="var(--gold-ink)" strokeWidth="1.5" className="animate-fantasy-glow motion-reduce:animate-none" /> : null}
                {state === "locked" ? null : (
                  <g fill="var(--metal)">
                    {[0, 90, 180, 270].map((turn) => (
                      <path key={turn} d="M32-1c.5 3 1.5 4 4.5 4.5C33.5 4 32.5 5 32 8c-.5-3-1.5-4-4.5-4.5C30.5 3 31.5 2 32-1Z" transform={`rotate(${turn} 32 32)`} />
                    ))}
                  </g>
                )}
              </svg>
              <Glyph
                name={skill.glyph}
                className={cn(
                  "absolute left-1/2 top-1/2 size-7 -translate-1/2 transition-[color,opacity]",
                  state === "learned" ? "text-white" : state === "available" ? "text-gold-ink" : "text-muted-foreground opacity-45 grayscale"
                )}
              />
            </button>
          )
        })}
      </div>
      <div className="mt-5 flex min-h-20 items-start justify-between gap-4 border-t border-metal/60 pt-4">
        <div id={detailId} className="min-w-0">
          {shown ? (
            <>
              <p className="font-display text-2xl font-semibold leading-tight">{shown.name}</p>
              {shown.description ? <p className="leading-snug text-muted-foreground">{shown.description}</p> : null}
              <p className="mt-0.5 font-semibold text-metal-ink">{stateOf(shown).note}</p>
            </>
          ) : null}
        </div>
        <p role="status" className="realm-round flex shrink-0 items-center gap-1.5 bg-button px-3.5 py-1 font-semibold text-button-ink [--notch:7px]">
          <span aria-hidden className="realm-pip size-3 bg-current" />
          {text.points(points)}
        </p>
      </div>
      <style href="fantasy-skill-tree" precedence="default">
        {"@keyframes fantasy-sap{to{stroke-dashoffset:-15}}"}
      </style>
    </div>
  )
}

export { SkillTree, type Skill }
