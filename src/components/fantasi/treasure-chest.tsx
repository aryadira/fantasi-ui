import * as React from "react"

import { playFx, pop, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const pigments = {
  common: "var(--metal)",
  uncommon: "var(--verdigris)",
  rare: "var(--lapis)",
  epic: "var(--amethyst)",
  legendary: "var(--gold)",
}

/** Its children rise out of the light when it opens. */
function TreasureChest({
  label = "Open the chest",
  openLabel = "Close the chest",
  rarity = "legendary",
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
  /** Colors the enamel and the light inside. */
  rarity?: keyof typeof pigments
  /** A locked chest rattles instead of opening. */
  locked?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const open = openProp ?? innerOpen
  const id = React.useId()
  const contentId = `${id}-loot`

  function toggle(event: React.MouseEvent) {
    const chest = event.currentTarget
    if (locked && !open) {
      playSfx("denied", chest)
      shake(chest, 5)
      return
    }
    playSfx(open ? "thud" : "creak", chest)
    pop(chest, 0.08)
    if (!open)
      window.setTimeout(() => {
        const box = chest.getBoundingClientRect()
        playSfx("complete", chest)
        playFx("burst", chest, { at: { x: box.left + box.width / 2, y: box.top + box.height * 0.45 } })
      }, 260)
    setInnerOpen(!open)
    onOpenChange?.(!open)
  }

  return (
    <div
      data-slot="fantasi-treasure-chest"
      data-state={open ? "open" : "closed"}
      className={cn("group/chest relative isolate flex w-full max-w-sm flex-col items-center", className)}
      style={{ "--loot": pigments[rarity] } as React.CSSProperties}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-4 bottom-20 -z-10 origin-bottom scale-y-50 bg-[conic-gradient(from_-46deg_at_50%_100%,transparent,color-mix(in_oklab,var(--loot)_60%,transparent)_4%,transparent_6%,color-mix(in_oklab,var(--gold)_55%,transparent)_9%,transparent_12%,color-mix(in_oklab,var(--loot)_65%,transparent)_15%,transparent_18%,color-mix(in_oklab,var(--gold)_45%,transparent)_21%,transparent_25.5%)] opacity-0 blur-[2px] transition-[opacity,scale] duration-700 ease-out [mask:linear-gradient(transparent,#000)] group-data-[state=open]/chest:scale-y-100 group-data-[state=open]/chest:opacity-100 motion-reduce:transition-none"
      />
      <div
        id={contentId}
        inert={!open}
        className="flex w-full translate-y-24 scale-50 justify-center opacity-0 transition-[translate,scale,opacity] duration-300 ease-in group-data-[state=open]/chest:translate-y-0 group-data-[state=open]/chest:scale-100 group-data-[state=open]/chest:opacity-100 group-data-[state=open]/chest:delay-200 group-data-[state=open]/chest:duration-600 group-data-[state=open]/chest:ease-[cubic-bezier(0.2,1.35,0.4,1)] motion-reduce:transition-none"
      >
        {children}
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        aria-label={open ? openLabel : label}
        onClick={toggle}
        className="mt-1 w-52 max-w-full cursor-pointer rounded-2xl outline-none drop-shadow-[0_12px_12px_rgb(0_0_0/0.35)] transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <svg aria-hidden viewBox="0 0 240 168" className="block w-full overflow-visible">
          <defs>
            <linearGradient id={`${id}-enamel`} x1="0" y1="0" x2="0.5" y2="1">
              <stop offset="0" stopColor="color-mix(in oklab, var(--loot) 30%, color-mix(in oklab, var(--lapis) 80%, white))" />
              <stop offset="1" stopColor="color-mix(in oklab, var(--loot) 12%, color-mix(in oklab, var(--lapis) 60%, black))" />
            </linearGradient>
            <radialGradient id={`${id}-light`}>
              <stop offset="0" stopColor="white" />
              <stop offset="0.35" stopColor="var(--gold)" />
              <stop offset="1" stopColor="var(--loot)" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* The inside of the lid */}
          <g className="origin-[120px_88px] scale-y-[0.1] opacity-0 transition-[scale,opacity] duration-150 group-data-[state=open]/chest:scale-y-100 group-data-[state=open]/chest:opacity-100 group-data-[state=open]/chest:delay-150 group-data-[state=open]/chest:duration-300 group-data-[state=open]/chest:ease-[cubic-bezier(0.2,1.6,0.4,1)] motion-reduce:transition-none">
            <path d="M34 90L28 56Q30 26 66 24H174Q210 26 212 56L206 90Z" fill={`url(#${id}-enamel)`} className="stroke-metal" strokeWidth="3" strokeLinejoin="round" />
            <path d="M44 88L39 60Q42 36 70 34H170Q198 36 201 60L196 88Z" className="fill-[color-mix(in_oklab,var(--ink)_40%,#000)] stroke-metal/50" strokeWidth="1" />
          </g>
          <ellipse cx="120" cy="88" rx="92" ry="34" fill={`url(#${id}-light)`} className="origin-[120px_88px] scale-50 opacity-0 transition-[scale,opacity] duration-500 group-data-[state=open]/chest:scale-100 group-data-[state=open]/chest:opacity-100 group-data-[state=open]/chest:delay-150 motion-reduce:transition-none" />
          {/* The lid, seen from the front */}
          <g className="origin-[120px_88px] transition-[scale,opacity] duration-200 ease-in group-data-[state=closed]/chest:delay-100 group-data-[state=open]/chest:scale-y-[0.1] group-data-[state=open]/chest:opacity-0 motion-reduce:transition-none">
            <path d="M26 90V72Q26 34 66 34H174Q214 34 214 72V90Z" fill={`url(#${id}-enamel)`} className="stroke-metal" strokeWidth="3" strokeLinejoin="round" />
            <path d="M34 82V72Q35 42 66 42H174Q205 42 206 72V82" className="fill-none stroke-metal/60" strokeWidth="1.2" />
            <path d="M66 34V90M174 34V90" className="stroke-metal" strokeWidth="2" />
            <path d="M84 78c10 0 12-22 36-22s26 22 36 22M96 68c-6-10 2-16 8-12M144 68c6-10-2-16-8-12" className="fill-none stroke-metal" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M44 46Q52 40 66 40" className="fill-none stroke-white/60" strokeWidth="3" strokeLinecap="round" />
          </g>
          <path d="M30 88H210V136Q210 154 192 154H48Q30 154 30 136Z" fill={`url(#${id}-enamel)`} className="stroke-metal" strokeWidth="3" strokeLinejoin="round" />
          <path d="M38 98H202V134Q202 146 190 146H50Q38 146 38 134Z" className="fill-none stroke-metal/60" strokeWidth="1.2" />
          <path d="M66 90V154M174 90V154" className="stroke-metal" strokeWidth="2" />
          <path d="M78 122c10-14 20-14 26 0-6 14-16 14-26 0ZM162 122c-10-14-20-14-26 0 6 14 16 14 26 0Z" className="fill-none stroke-metal" strokeWidth="1.6" />
          <path d="M52 158l4-6M188 158l-4-6M44 154l-4 8h14l4-8M196 154l4 8h-14l-4-8" className="fill-metal stroke-metal" strokeWidth="1" />
          <g className="origin-[120px_104px] transition-[scale] duration-300 group-data-[state=open]/chest:scale-90">
            <circle cx="120" cy="104" r="19" className="fill-metal" />
            <circle cx="120" cy="104" r="15" className="fill-[color-mix(in_oklab,var(--ink)_70%,#000)]" />
            <path d="M120 90c1.6 9 5 12.4 14 14-9 1.6-12.4 5-14 14-1.6-9-5-12.4-14-14 9-1.6 12.4-5 14-14Z" className="fill-gold" />
            <path d="M120 90c1.6 9 5 12.4 14 14h-14z" fill="#fff" fillOpacity="0.55" />
          </g>
        </svg>
      </button>
    </div>
  )
}

export { TreasureChest }
