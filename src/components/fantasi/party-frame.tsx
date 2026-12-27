import * as React from "react"

import { playFx, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"
import { Glyph, type GlyphName } from "@/components/fantasi/glyph"

type PartyMember = {
  id: string
  name: string
  health: number
  maxHealth?: number
  /** From 0 to 100. Fills the ring around the portrait. */
  energy?: number
  level?: number
  /** Shown in the portrait when there is no picture. */
  glyph?: GlyphName
  /** URL of a square picture. */
  portrait?: string
  tone?: "vermilion" | "verdigris" | "lapis" | "amethyst" | "gold"
}

function Member({
  member,
  selected,
  align,
  label,
  onSelect,
}: {
  member: PartyMember
  selected: boolean
  align: "left" | "right"
  label: string
  onSelect: (element: Element) => void
}) {
  const { name, health, maxHealth = 100, energy, level, glyph = "helm", portrait, tone = "lapis" } = member
  const face = React.useRef<HTMLSpanElement>(null)
  const previous = React.useRef(health)
  const ratio = Math.min(Math.max(health / maxHealth, 0), 1)
  const down = health <= 0
  const low = !down && ratio <= 0.3
  const right = align === "right"

  React.useEffect(() => {
    const change = health - previous.current
    previous.current = health
    if (change === 0) return
    playFx(change > 0 ? "motes" : "sparks", face.current, { color: change > 0 ? "verdigris" : "vermilion", amount: 0.5 })
    if (change < 0) shake(face.current, health <= 0 ? 9 : 4)
  }, [health])

  return (
    <li>
      <button
        type="button"
        aria-label={label}
        aria-pressed={selected}
        onClick={(event) => onSelect(event.currentTarget)}
        className={cn(
          "group flex w-full cursor-pointer items-center gap-3 rounded-full outline-none transition-[translate] duration-300 ease-[cubic-bezier(.3,1.4,.5,1)] focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
          right ? "text-right" : "flex-row-reverse text-left",
          selected && (right ? "-translate-x-4" : "translate-x-4")
        )}
      >
        <span className="min-w-0 flex-1">
          <span className={cn("flex items-baseline gap-2 [text-shadow:0_0_6px_var(--background)]", right ? "justify-end" : "flex-row-reverse justify-end")}>
            {level === undefined ? null : <span className="shrink-0 text-sm font-semibold tabular-nums text-muted-foreground">Lv. {level}</span>}
            <span className={cn("truncate font-semibold leading-tight", down && "text-muted-foreground line-through")}>{name}</span>
          </span>
          <span className={cn("relative mt-1 flex h-2 overflow-hidden rounded-full bg-[color-mix(in_oklab,var(--ink)_70%,black)] ring-1 ring-metal/50", right && "justify-end")}>
            <span className="absolute inset-y-0 bg-vellum/90 transition-[width] delay-300 duration-500 motion-reduce:transition-none" style={{ width: `${ratio * 100}%` }} />
            <span className={cn("relative rounded-full shadow-[inset_0_1.5px_0_rgb(255_255_255/0.4)] transition-[width,background-color] duration-300 motion-reduce:transition-none", low ? "bg-vermilion" : "bg-verdigris")} style={{ width: `${ratio * 100}%` }} />
          </span>
        </span>
        <span ref={face} className="relative block size-14 shrink-0">
          {low ? <span className="absolute inset-0 animate-fantasi-glow rounded-full shadow-[0_0_14px_4px_var(--vermilion)] [animation-duration:700ms] motion-reduce:animate-none" /> : null}
          <span
            className={cn("absolute inset-[5px] grid place-items-center overflow-hidden rounded-full", down && "grayscale")}
            style={{ background: `radial-gradient(circle at 50% 15%, color-mix(in oklab, var(--${tone}) 60%, white), var(--${tone}) 55%, color-mix(in oklab, var(--${tone}) 50%, black))` }}
          >
            {portrait ? (
              <img src={portrait} alt="" className={cn("size-full object-cover", down && "opacity-40")} />
            ) : (
              <Glyph name={down ? "skull" : glyph} className={cn("size-7", tone === "gold" && !down ? "text-ink" : "text-white")} />
            )}
          </span>
          <svg viewBox="0 0 56 56" className="absolute inset-0 size-full overflow-visible">
            <circle cx="28" cy="28" r="25" fill="none" stroke={low ? "var(--vermilion-ink)" : "var(--metal)"} strokeWidth={selected ? 3 : 1.5} strokeOpacity={energy === undefined || selected ? 1 : 0.5} className="transition-[stroke-width]" />
            {energy === undefined || down ? null : (
              <circle cx="28" cy="28" r="25" pathLength={100} fill="none" stroke="var(--gold)" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${Math.min(Math.max(energy, 0), 100)} 100`} transform="rotate(-90 28 28)" className="transition-[stroke-dasharray] duration-500 motion-reduce:transition-none" />
            )}
            {selected ? <path d="M28-6c1.2 7 3 8.8 10 10-7 1.2-8.8 3-10 10-1.2-7-3-8.8-10-10 7-1.2 8.8-3 10-10Z" fill="var(--gold)" stroke="var(--ink)" strokeWidth="0.8" /> : null}
          </svg>
        </span>
      </button>
    </li>
  )
}

/** Your companions down one side of the screen, slim enough to forget until they need you. */
function PartyFrame({
  label = "Party",
  members,
  value: valueProp,
  defaultValue,
  onValueChange,
  align = "right",
  memberLabel = ({ name, health, maxHealth = 100 }) => (health > 0 ? `${name}, ${health} of ${maxHealth} health` : `${name}, down`),
  className,
  ...props
}: Omit<React.ComponentProps<"ul">, "children" | "defaultValue"> & {
  label?: string
  members: PartyMember[]
  /** Id of the selected member. */
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  /** Side the portraits sit on. */
  align?: "left" | "right"
  memberLabel?: (member: PartyMember) => string
}) {
  const [inner, setInner] = React.useState(defaultValue ?? members[0]?.id)
  const value = valueProp ?? inner

  return (
    <ul aria-label={label} data-slot="fantasi-party-frame" className={cn("grid w-56 max-w-full gap-3", align === "right" ? "pl-4" : "pr-4", className)} {...props}>
      {members.map((member) => (
        <Member
          key={member.id}
          member={member}
          selected={member.id === value}
          align={align}
          label={memberLabel(member)}
          onSelect={(element) => {
            if (member.id === value) return
            playSfx("choose", element)
            setInner(member.id)
            onValueChange?.(member.id)
          }}
        />
      ))}
    </ul>
  )
}

export { PartyFrame, type PartyMember }
