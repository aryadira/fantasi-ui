import * as React from "react"

import { cn } from "@/lib/utils"

/** Stones on one side; the other side mirrors them with the light swapped. */
const side = [
  // Shoulder
  { d: "M46 98L86 72 126 90 134 130 106 160 60 154 34 124Z", lit: "M46 98L86 72 110 82 80 112 34 124Z", shade: "M134 130L106 160 60 154 92 134 126 90Z", drift: [-1.1, -0.5] },
  // Upper arm
  { d: "M38 166L68 162 78 186 56 202 32 190Z", lit: "M38 166L68 162 54 178 32 190Z", shade: "M78 186L56 202 32 190 58 184Z", drift: [-1.4, 0.1] },
  // Fist
  { d: "M10 218L46 198 86 208 98 246 80 284 34 290 4 258Z", lit: "M10 218L46 198 66 203 40 228 4 258Z", shade: "M98 246L80 284 34 290 62 256 86 208Z", drift: [-1.6, 0.8] },
  // Hip shard
  { d: "M148 294L172 298 168 326 154 316Z", lit: "M148 294L172 298 156 304Z", shade: "M172 298L168 326 160 320 164 304Z", drift: [-0.6, 1.3] },
] as const

/**
 * A floating stone golem with a bell for a heart. Its stones drift apart and
 * its cracks burn brighter as `health` falls from 1 to 0.
 */
function StoneGuardian({
  health = 1,
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "children"> & { health?: number }) {
  const id = React.useId()
  const url = (part: string) => `url(#${id}${part})`
  const wear = 1 - Math.min(Math.max(health, 0), 1)
  const spread = wear * 15
  const angry = health < 0.34
  const eyes = angry ? "var(--vermilion)" : "var(--gold)"
  const move = (x: number, y: number) => ({
    style: { transform: `translate(${x * spread}px, ${y * spread}px)` },
    className: "transition-transform duration-700 ease-out motion-reduce:transition-none",
  })

  return (
    <svg data-slot="fantasi-stone-guardian" viewBox="0 -14 420 410" className={cn("overflow-visible", className)} {...props}>
      <defs>
        <linearGradient id={`${id}stone`} x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="color-mix(in oklab, var(--lapis) 26%, #8d95ad)" />
          <stop offset="0.55" stopColor="color-mix(in oklab, var(--lapis) 26%, #565c78)" />
          <stop offset="1" stopColor="color-mix(in oklab, var(--lapis) 18%, #2b2e44)" />
        </linearGradient>
        <linearGradient id={`${id}gold`} x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor="#fff0c2" />
          <stop offset="0.4" stopColor="var(--gold)" />
          <stop offset="1" stopColor="#7a4e1c" />
        </linearGradient>
        <linearGradient id={`${id}crystal`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="color-mix(in oklab, var(--lapis) 60%, white)" />
          <stop offset="1" stopColor="var(--lapis)" />
        </linearGradient>
        <radialGradient id={`${id}heart`}>
          <stop offset="0" stopColor="#fff2c8" />
          <stop offset="0.3" stopColor="var(--gold)" />
          <stop offset="0.7" stopColor="var(--vermilion)" stopOpacity="0.7" />
          <stop offset="1" stopColor="var(--vermilion)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}eye`}>
          <stop offset="0" stopColor={eyes} stopOpacity="0.9" />
          <stop offset="1" stopColor={eyes} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Rune rings */}
      <circle cx="210" cy="190" r="200" fill={url("heart")} opacity={0.16 + wear * 0.22} />
      <g fill="none" stroke="var(--gold)" className="origin-[210px_190px] animate-fantasi-turn motion-reduce:animate-none">
        <circle cx="210" cy="190" r="184" strokeOpacity="0.55" strokeWidth="1.5" />
        <circle cx="210" cy="190" r="170" strokeOpacity="0.35" strokeDasharray="2 10 34 10" strokeWidth="3" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={["M210 9v12M205 11l10 8", "M205 9v12h9M205 15h7", "M210 8l6 7-6 7-6-7Z"][i % 3]} strokeOpacity="0.8" strokeWidth="1.8" transform={`rotate(${i * 30} 210 190)`} />
        ))}
      </g>

      <g stroke="#0d101d" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        {/* Crystals and stones on both sides */}
        {[false, true].map((flip) => (
          <g key={String(flip)} transform={flip ? "translate(420 0) scale(-1 1)" : undefined}>
            <g {...move(-1.1, -0.5)}>
              <path d="M62 96L50 44 80 84ZM78 90L88 16 110 88ZM104 88L124 52 122 98Z" fill={url("crystal")} />
              <path d="M62 96L50 44 66 88ZM78 90L88 16 92 88ZM104 88L124 52 112 92Z" fill="#fff" fillOpacity={flip ? 0.15 : 0.5} stroke="none" />
            </g>
            {side.map(({ d, lit, shade, drift }) => (
              <g key={d} {...move(drift[0], drift[1])}>
                <path d={d} fill={url("stone")} />
                <path d={lit} fill={flip ? "#070a18" : "#fff"} fillOpacity={flip ? 0.16 : 0.24} stroke="none" />
                <path d={shade} fill={flip ? "#fff" : "#070a18"} fillOpacity={flip ? 0.08 : 0.36} stroke="none" />
              </g>
            ))}
            <g {...move(-1.1, -0.5)}>
              <path d="M44 100c8 4 10 12 18 10 6-2 8-10 16-8 8 1 10 8 18 4 6-3 10-12 24-16L86 72Z" fill="color-mix(in oklab, var(--verdigris) 80%, #1a2a20)" strokeWidth="1.5" />
              <path d="M54 95L86 75l18 9c-10 2-14 8-20 8-8 0-10-4-16-2-5 1-8 5-14 5Z" fill="#fff" fillOpacity={flip ? 0.08 : 0.22} stroke="none" />
              <path d="M80 116v30M80 118l12 8-12 8M80 132l12 8" fill="none" stroke="var(--gold)" strokeWidth="3" className="animate-fantasi-glow motion-reduce:animate-none" />
              <path d="M112 104l-8 16 10 10-6 20M104 120l-12-4" fill="none" stroke="var(--vermilion)" strokeWidth="2.5" opacity={wear * 1.2} />
            </g>
            <g {...move(-1.6, 0.8)}>
              <path d="M22 252l8 36M42 250l6 38M62 250l4 34" fill="none" strokeOpacity="0.75" strokeWidth="3" />
              <path d="M12 236l72-16 6 12-80 20Z" fill={url("gold")} strokeWidth="1.8" />
              <path d="M30 236l6-6 6 4-6 7ZM56 230l6-6 6 4-6 7Z" fill="var(--vermilion)" strokeWidth="1" />
              <path d="M78 250l-10 12 6 14" fill="none" stroke="var(--vermilion)" strokeWidth="2.5" opacity={wear * 1.2} />
            </g>
          </g>
        ))}

        {/* Lower body */}
        <g {...move(0, 1.2)}>
          <path d="M180 288h60l-8 44-22 24-22-24Z" fill={url("stone")} />
          <path d="M180 288h60l-30 12Z" fill="#fff" fillOpacity="0.22" stroke="none" />
          <path d="M240 288l-8 44-22 24v-56Z" fill="#070a18" fillOpacity="0.36" stroke="none" />
          <path d="M210 306l8 11-8 13-8-13Z" fill="var(--gold)" strokeWidth="1.5" />
        </g>
        <path {...move(0, 2.2)} d="M202 364h16l-8 24Z" fill={url("stone")} />

        {/* Chest with the bell */}
        <path d="M112 130L172 110 210 128 248 110 308 130 318 182 290 248 246 286H174L130 248 102 182Z" fill={url("stone")} />
        <path d="M112 130L172 110 196 121 158 156 134 206 102 182Z" fill="#fff" fillOpacity="0.24" stroke="none" />
        <path d="M308 130L318 182 290 248 246 286H206L262 240 284 186Z" fill="#070a18" fillOpacity="0.36" stroke="none" />
        <path d="M130 248L174 286H246L262 268H168Z" fill="#070a18" fillOpacity="0.22" stroke="none" />
        <path d="M122 142L172 124 190 132M298 142L248 124 230 132" fill="none" stroke="var(--gold)" strokeWidth="3" />
        <path d="M128 176l12 10-6 18M290 170l-14 14 8 18M284 202l-10 14" fill="none" stroke="var(--vermilion)" strokeWidth="2.5" opacity={0.2 + wear} />
        <path d="M210 134C172 134 158 168 158 206v56h104v-56C262 168 248 134 210 134Z" fill="#0b0d19" stroke={url("gold")} strokeWidth="7" />
        <path d="M210 134C172 134 158 168 158 206v56h104v-56C262 168 248 134 210 134Z" fill="none" strokeWidth="1.5" />
        <circle cx="210" cy="206" r="58" fill={url("heart")} stroke="none" className="animate-fantasi-glow motion-reduce:animate-none" />
        <g className="origin-top animate-fantasi-sway [transform-box:fill-box] motion-reduce:animate-none">
          <circle cx="210" cy="243" r="8" fill="#5b3a18" />
          <path d="M210 146a8 8 0 1 1-.1 0M210 160C190 160 187 184 185 204c-1.5 14-6 21-13 29h76c-7-8-11.5-15-13-29-2-20-5-44-25-44Z" fill={url("gold")} fillRule="evenodd" />
          <path d="M226 166c7 10 8 24 9 38 1.5 14 6 21 13 29h-22c3-22 4-46 0-67Z" fill="#3a1d08" fillOpacity="0.4" stroke="none" />
          <path d="M196 168c-5 14-5 34-9 52" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="4" />
          <path d="M187 200c14 4 32 4 46 0M186 208c14 4 34 4 48 0" fill="none" stroke="#5b3a18" strokeWidth="2" />
          <path d="M210 176l6 9-6 10-6-10Z" fill="var(--vermilion)" strokeWidth="1.2" />
          <path d="M168 231h84v8h-84Z" fill={url("gold")} />
          {wear > 0.4 ? <path d="M222 238l-6-16 7-10-5-12" fill="none" strokeWidth="2.5" /> : null}
        </g>

        {/* Head */}
        <g {...move(0, -1.3)}>
          <path d="M176 44C150 42 130 24 126-10c14 16 32 24 58 32ZM244 44c26-2 46-20 50-54-14 16-32 24-58 32Z" fill="var(--vellum)" />
          <path d="M126-10c4 20 20 36 50 44l-1 10C150 42 130 24 126-10ZM294-10c-4 20-20 36-50 44l1 10c25-2 45-20 49-54Z" fill="#4a3a52" fillOpacity="0.45" stroke="none" />
          <path d="M142 22l10-5M156 33l9-8M278 22l-10-5M264 33l-9-8" fill="none" strokeOpacity="0.5" strokeWidth="2" />
          <path d="M210 8L246 28 256 74 236 108 210 120 184 108 164 74 174 28Z" fill={url("stone")} />
          <path d="M210 8L174 28 164 74 186 58 200 30Z" fill="#fff" fillOpacity="0.28" stroke="none" />
          <path d="M246 28L256 74 236 108 210 120 230 82 228 36Z" fill="#070a18" fillOpacity="0.34" stroke="none" />
          <path d="M172 80L210 92 248 80 242 98 210 108 178 98Z" fill="#0b0d19" />
          <circle cx="191" cy="92" r="22" fill={url("eye")} stroke="none" className="animate-fantasi-glow motion-reduce:animate-none" />
          <circle cx="229" cy="92" r="22" fill={url("eye")} stroke="none" className="animate-fantasi-glow motion-reduce:animate-none" />
          <path d="M179 87l23 7-4 6-15-4ZM241 87l-23 7 4 6 15-4Z" fill={`color-mix(in oklab, ${eyes} 55%, white)`} strokeWidth="1" />
          <path d="M162 66L210 80 258 66 252 82 210 95 168 82Z" fill={url("gold")} />
          <path d="M210 28l10 17-10 20-10-20Z" fill={eyes} strokeWidth="1.8" />
          <path d="M210 28l-10 17 10 4Z" fill="#fff" fillOpacity="0.6" stroke="none" />
          <path d="M198 112v-7M210 116v-7M222 112v-7" fill="none" strokeWidth="2" />
        </g>
      </g>

      {/* Dust */}
      <g fill="var(--gold)">
        {[[60, 330], [130, 356], [300, 344], [362, 322], [262, 372]].map(([x, y], i) => (
          <circle key={x} cx={x} cy={y} r={2 + (i % 2)} className="animate-fantasi-rise motion-reduce:hidden" style={{ animationDelay: `${i * -0.6}s` }} />
        ))}
      </g>
    </svg>
  )
}

export { StoneGuardian }
