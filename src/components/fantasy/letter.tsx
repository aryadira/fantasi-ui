import * as React from "react"

import { playFx, pop } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const tones = {
  vermilion: "fill-vermilion",
  verdigris: "fill-verdigris",
  lapis: "fill-lapis",
  amethyst: "fill-amethyst",
}

/** A sealed envelope. Breaking the seal slides the letter out. */
function Letter({
  recipient,
  label = "Break the seal",
  openLabel = "Fold the letter away",
  tone = "vermilion",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Written on the front of the envelope. */
  recipient?: React.ReactNode
  label?: string
  openLabel?: string
  tone?: keyof typeof tones
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const open = openProp ?? innerOpen
  const contentId = React.useId()

  function toggle(event: React.MouseEvent) {
    const envelope = event.currentTarget
    const seal = envelope.querySelector("[data-seal]")
    if (open) playSfx("rollup", envelope)
    else {
      playSfx("shatter", envelope)
      playFx("crumble", seal, { color: tone, amount: 0.7 })
      pop(envelope, 0.05)
      window.setTimeout(() => playSfx("page", envelope), 420)
    }
    setInnerOpen(!open)
    onOpenChange?.(!open)
  }

  return (
    <div
      data-slot="fantasy-letter"
      data-state={open ? "open" : "closed"}
      className={cn("group/letter w-full max-w-md", className)}
      {...props}
    >
      <div
        id={contentId}
        inert={!open}
        className="relative z-20 mx-6 grid grid-rows-[0fr] transition-[grid-template-rows] duration-400 ease-in group-data-[state=open]/letter:grid-rows-[1fr] group-data-[state=open]/letter:delay-350 group-data-[state=open]/letter:duration-700 group-data-[state=open]/letter:ease-[cubic-bezier(0.2,1.1,0.4,1)] motion-reduce:transition-none"
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border border-b-0 border-metal bg-vellum bg-(image:--realm-grain) p-1.5 pb-0 text-ink [border-radius:8px_8px_0_0]">
            <div className="border border-b-0 border-metal/60 px-6 pb-12 pt-6 leading-relaxed [border-radius:5px_5px_0_0]">{children}</div>
          </div>
        </div>
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        aria-label={open ? openLabel : label}
        onClick={toggle}
        className="relative block w-full cursor-pointer rounded-xl outline-none drop-shadow-[0_12px_14px_rgb(0_0_0/0.32)] transition-[margin,filter] duration-500 hover:brightness-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring group-data-[state=open]/letter:-mt-9 group-data-[state=open]/letter:z-30 motion-reduce:transition-none"
      >
        <svg aria-hidden viewBox="0 0 400 230" className="block w-full overflow-visible">
          {/* The flap swings up behind the letter */}
          <g className="origin-[200px_14px] transition-transform duration-400 ease-in-out [transform-box:view-box] group-data-[state=closed]/letter:hidden">
            <rect x="4" y="12" width="392" height="30" className="fill-[color-mix(in_oklab,var(--vellum)_78%,var(--ink))]" />
          </g>
          <rect x="4" y="12" width="392" height="214" rx="12" className="fill-[color-mix(in_oklab,var(--vellum)_92%,var(--ink))] stroke-metal" strokeWidth="2" />
          <path d="M6 24L200 146 394 24V214Q394 224 384 224H16Q6 224 6 214Z" className="fill-vellum" />
          <path d="M8 220L160 118M392 220L240 118" className="stroke-metal" strokeWidth="1.5" />
          <path d="M6 24L200 146 394 24" className="fill-none stroke-metal" strokeWidth="1.5" />
          <g className="origin-[200px_14px] transition-[scale] duration-300 ease-in-out [transform-box:view-box] group-data-[state=open]/letter:scale-y-0 motion-reduce:transition-none">
            <path d="M5 25Q5 13 18 13H382Q395 13 395 25L212 150Q200 158 188 150Z" className="fill-[color-mix(in_oklab,var(--vellum)_96%,var(--metal))] stroke-metal" strokeWidth="2" strokeLinejoin="round" />
            <path d="M34 23H366L206 138Q200 142 194 138Z" className="fill-none stroke-metal/60" strokeWidth="1.2" />
          </g>
          <g data-seal className="origin-[200px_140px] transition-[scale,opacity] duration-200 [transform-box:view-box] group-data-[state=open]/letter:scale-140 group-data-[state=open]/letter:opacity-0 motion-reduce:transition-none">
            <path d="M200 106c13 0 20 5 27 13s10 14 9 24-8 22-17 28-24 7-34 2-20-17-21-29 5-22 13-29 14-9 23-9Z" className={tones[tone]} />
            <circle cx="200" cy="140" r="22" fill="none" stroke="#000" strokeOpacity="0.28" strokeWidth="2" />
            <path d="M178 126c5-9 14-12 22-11" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
            <path d="M200 123c1.9 11 6 15 17 17-11 2-15 6-17 17-1.9-11-6-15-17-17 11-2 15-6 17-17Z" fill="#000" fillOpacity="0.42" />
          </g>
        </svg>
        {recipient ? (
          <span className="absolute inset-x-6 bottom-[7%] truncate text-center font-display text-xl font-semibold leading-tight text-ink">{recipient}</span>
        ) : null}
      </button>
    </div>
  )
}

export { Letter }
