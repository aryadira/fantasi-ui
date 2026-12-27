import * as React from "react"

import { cn } from "@/lib/utils"

const mix = (color: string, amount: number, other: string) => `color-mix(in oklab, ${color} ${amount}%, ${other})`
const LINE = "#141829"
const STEEL = "#dfe6f2"

/** Everything that sets one hero apart, from skin to iris. */
const looks = {
  kirana: { tone: "gold", skin: ["#ffe6d3", "#eab498"], hair: ["#f3dcb0", "#c89a5f", "#7c5230"], eye: "#3f9d8f", broad: 1 },
  bagas: { tone: "vermilion", skin: ["#e2aa80", "#a9683f"], hair: ["#b4523a", "#74291f", "#3a1414"], eye: "#d08a2c", broad: 1.2 },
  sekar: { tone: "verdigris", skin: ["#f3cba8", "#c98a63"], hair: ["#7a5a48", "#46302a", "#221618"], eye: "#5da34c", broad: 1 },
  wulan: { tone: "amethyst", skin: ["#fbeaf0", "#d3a9c2"], hair: ["#aeb0e6", "#5a559f", "#2a2656"], eye: "#8d6be0", broad: 0.98 },
} as const

type HeroName = keyof typeof looks

/** Fills shared by the parts of one figure. */
type Paint = {
  cloth: string
  clothDark: string
  white: string
  dark: string
  gold: string
  skin: string
  skinShade: string
  hair: string
  hairLight: string
  hairDark: string
  steel: string
  wood: string
  glow: string
  /** Soft light around a magic object. */
  halo: string
}

/** The long weapon each hero leans on. Its shaft stands at x = 213. */
function Weapon({ name, paint }: { name: HeroName; paint: Paint }) {
  const { gold, steel, wood, cloth, clothDark, glow } = paint
  const shaft = (top: number) => (
    <>
      <path d={`M210.5 ${top}h5v${436 - top}h-5Z`} fill={name === "sekar" ? wood : "#3b4260"} />
      <path d={`M210.5 ${top}h1.6v${436 - top}h-1.6Z`} fill="#fff" fillOpacity="0.35" stroke="none" />
      <path d="M208.5 430h9l-4.5 14Z M209 120h8v5h-8Z M209 262h8v5h-8Z" fill={gold} />
    </>
  )
  if (name === "kirana")
    return (
      <g>
        <path d="M216 78c18 6 22 20 40 18 10-1 14 6 26 4-8 10-20 14-30 10-18-6-22-20-36-22Z" fill={cloth} className="origin-left animate-fantasi-sway [transform-box:fill-box] motion-reduce:animate-none" />
        {shaft(60)}
        <path d="M213 0c12 20 14 38 7 58l-7 12-7-12c-7-20-5-38 7-58Z" fill={steel} />
        <path d="M213 0c12 20 14 38 7 58l-7 12Z" fill="#6d7da6" fillOpacity="0.55" stroke="none" />
        <path d="M219 64c17-6 27-20 29-40-12 6-24 14-31 28ZM207 64c-17-6-27-20-29-40 12 6 24 14 31 28Z" fill={gold} />
        <path d="M221 58c10-5 17-13 21-24M205 58c-10-5-17-13-21-24" fill="none" stroke="#fff" strokeOpacity="0.6" />
        <path d="M213 62l6 8-6 9-6-9Z" fill={glow} />
      </g>
    )
  if (name === "bagas")
    return (
      <g>
        {shaft(26)}
        <path d="M213 12l7 14h-14Z" fill={gold} />
        <path d="M217 40c20-6 36-18 46-32 14 26 14 64 0 92-10-14-26-26-46-32Z" fill={steel} />
        <path d="M263 8c14 26 14 64 0 92l-7-9c10-24 10-50 0-74Z" fill="#fff" fillOpacity="0.75" stroke="none" />
        <path d="M217 56c14 0 26 2 37 6-1 10-3 20-6 28-8-9-18-17-31-22Z" fill="#6d7da6" fillOpacity="0.5" stroke="none" />
        <path d="M209 44c-14-2-24-8-31-16-2 18-2 34 0 50 7-8 17-13 31-14Z" fill="#8e9bbd" />
        <path d="M206 38h14v32h-14Z" fill={gold} />
        <path d="M213 44l5 10-5 10-5-10Z" fill={glow} />
        <path d="M230 50c8-3 15-7 21-12M230 60c8 2 15 5 20 9" fill="none" stroke={gold} strokeWidth="2" />
        <path d="M207 74h12v34h-12Z" fill={clothDark} />
        <path d="M207 80l12 5M207 89l12 5M207 98l12 5" fill="none" stroke="#000" strokeOpacity="0.4" />
      </g>
    )
  if (name === "sekar")
    return (
      <g>
        {shaft(70)}
        <path d="M213 82c-8-26-2-54 22-60 22-5 36 14 27 30-8 14-27 8-24-5" fill="none" stroke={LINE} strokeWidth="9.5" strokeLinecap="round" />
        <path d="M213 84c-8-28-2-56 22-62 22-5 36 14 27 30-8 14-27 8-24-5" fill="none" stroke="var(--wood)" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M209 66c0-20 8-37 26-42 12-3 22 2 26 10" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="237" cy="48" r="44" fill={paint.halo} stroke="none" className="animate-fantasi-glow motion-reduce:animate-none" />
        <path d="M237 32l9 15-9 17-9-17Z" fill={glow} />
        <path d="M237 32l9 15-9 17Z" fill="#000" fillOpacity="0.16" stroke="none" />
        <path d="M208 62c-14-2-22-11-22-24 14 0 22 8 24 20ZM216 78c10 0 20 6 24 16-12 3-22-3-25-12ZM250 22c6-9 16-12 26-8-4 10-14 14-24 12Z" fill={cloth} />
        <path d="M207 60c-6-6-11-12-16-18M218 81c7 2 12 6 17 10M254 23c6-3 12-5 17-6" fill="none" stroke="#fff" strokeOpacity="0.5" />
      </g>
    )
  return (
    <g>
      {shaft(68)}
      <circle cx="213" cy="36" r="64" fill={paint.halo} stroke="none" className="animate-fantasi-glow motion-reduce:animate-none" />
      <path d="M226 0c-26 2-44 20-43 41 1 20 18 33 38 31 14-1 25-9 30-20-10 6-22 6-30-1-14-12-12-36 5-51Z" fill={steel} />
      <path d="M183 41c1 20 18 33 38 31 14-1 25-9 30-20-14 12-30 14-44 7-12-5-20-10-24-18Z" fill="#7f7cc0" fillOpacity="0.65" stroke="none" />
      <path d="M232 14c1.5 9 4.5 12 13 13.5-8.5 1.5-11.5 4.5-13 13.5-1.5-9-4.5-12-13-13.5 8.5-1.5 11.5-4.5 13-13.5Z" fill={gold} className="origin-center animate-fantasi-twinkle [transform-box:fill-box] motion-reduce:animate-none" />
      <path d="M206 68h14l-3 12h-8Z" fill={gold} />
      <path d="M216 80c8 10 4 20 10 30M210 80c-6 10-2 18-8 28" fill="none" stroke={gold} strokeWidth="1.5" />
      <path d="M226 110l4 7-4 7-4-7ZM202 108l4 7-4 7-4-7Z" fill={cloth} />
    </g>
  )
}

/** Cloaks, tails and hair that hang behind the body. */
function Behind({ name, paint }: { name: HeroName; paint: Paint }) {
  const { cloth, clothDark, gold, hair, hairDark, white } = paint
  const sway = "origin-top animate-fantasi-sway [transform-box:fill-box] motion-reduce:animate-none"
  if (name === "kirana")
    return (
      <>
        <g className={sway}>
          <path d="M122 128C94 158 74 226 58 312c14-7 23 3 36-8 9 13 21 9 31 0 9 9 41 9 50 0 10 9 22 13 31 0 13 11 22 1 36 8-16-86-36-154-64-184Z" fill={clothDark} />
          <path d="M122 128C94 158 74 226 58 312c14-7 23 3 36-8 6-62 16-120 34-170ZM178 128c28 30 48 98 64 184-14-7-23 3-36-8-6-62-16-120-34-170Z" fill={cloth} />
          <path d="M112 156c-14 40-24 86-30 142M188 156c14 40 24 86 30 142M101 170c-13 38-22 80-29 124M199 170c13 38 22 80 29 124" fill="none" stroke="#000" strokeOpacity="0.22" strokeWidth="2" />
          <path d="M58 312c14-7 23 3 36-8 9 13 21 9 31 0 9 9 41 9 50 0 10 9 22 13 31 0 13 11 22 1 36 8" fill="none" stroke={gold} strokeWidth="3" />
        </g>
        <path d="M117 66c-10 24-10 46 1 62 20 10 44 10 64 0 11-16 11-38 1-62Z" fill={hairDark} />
      </>
    )
  if (name === "bagas")
    return (
      <g className={sway}>
        <path d="M112 180c-12 50-22 100-28 156 12-4 18 6 30 0l36-90 36 90c12 6 18-4 30 0-6-56-16-106-28-156Z" fill={clothDark} />
        <path d="M112 180c-12 50-22 100-28 156 12-4 18 6 30 0l20-120ZM188 180c12 50 22 100 28 156-12-4-18 6-30 0l-20-120Z" fill={cloth} />
        <path d="M84 336c12-4 18 6 30 0M216 336c-12-4-18 6-30 0" fill="none" stroke={gold} strokeWidth="3" />
        <path d="M108 226c-6 32-10 66-13 98M192 226c6 32 10 66 13 98" fill="none" stroke="#000" strokeOpacity="0.25" strokeWidth="2" />
      </g>
    )
  if (name === "sekar")
    return (
      <>
        <path d="M118 64c-8 26-8 46 2 60h60c10-14 10-34 2-60Z" fill={hairDark} />
        <g className={sway}>
          <path d="M130 196c-18 50-34 114-42 186 16 8 30 4 42-4l20 6 20-6c12 8 26 12 42 4-8-72-24-136-42-186Z" fill={clothDark} />
          <path d="M130 196c-18 50-34 114-42 186 16 8 30 4 42-4 0-60 6-122 14-182ZM170 196c18 50 34 114 42 186-16 8-30 4-42-4 0-60-6-122-14-182Z" fill={white} />
          <path d="M121 236c-10 42-16 90-19 144M179 236c10 42 16 90 19 144M133 250c-4 40-6 84-6 126M167 250c4 40 6 84 6 126" fill="none" stroke="#4a5170" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M88 382c16 8 30 4 42-4M212 382c-16 8-30 4-42-4" fill="none" stroke={cloth} strokeWidth="5" />
        </g>
      </>
    )
  return (
    <>
      <g className={sway}>
        <path d="M122 128C90 180 66 280 54 398c20-10 34 6 52-6 14 12 28 8 44 2 16 6 30 10 44-2 18 12 32-4 52 6-12-118-36-218-68-270Z" fill={clothDark} />
        <path d="M122 128C90 180 66 280 54 398c20-10 34 6 52-6 0-90 8-180 24-256ZM178 128c32 52 56 152 68 270-20-10-34 6-52-6 0-90-8-180-24-256Z" fill={cloth} fillOpacity="0.75" />
        <path d="M54 398c20-10 34 6 52-6 14 12 28 8 44 2 16 6 30 10 44-2 18 12 32-4 52 6" fill="none" stroke={gold} strokeWidth="2.5" />
        <g fill={gold} stroke="none">
          {[[84, 300, 5], [72, 352, 4], [98, 354, 3], [96, 252, 3], [216, 300, 5], [228, 352, 4], [202, 354, 3], [204, 252, 3], [88, 326, 2], [212, 326, 2]].map(([x, y, r]) => (
            <path key={`${x},${y}`} d={`M${x} ${y - r}q${r * 0.2} ${r * 0.8} ${r} ${r}q${-r * 0.8} ${r * 0.2} ${-r} ${r}q${-r * 0.2} ${-r * 0.8} ${-r} ${-r}q${r * 0.8} ${-r * 0.2} ${r} ${-r}Z`} />
          ))}
        </g>
      </g>
      <path d="M116 60c-14 50-10 120-24 178 10 8 20 4 26-4 6 10 18 8 24 0h16c6 8 18 10 24 0 6 8 16 12 26 4-14-58-10-128-24-178Z" fill={hair} />
      <path d="M124 110c-8 40-6 84-14 120M136 124c-4 36-2 76-6 110M176 110c8 40 6 84 14 120M164 124c4 36 2 76 6 110" fill="none" stroke={hairDark} strokeWidth="2.5" strokeOpacity="0.7" />
    </>
  )
}

/** Legs, outfit and arms. */
function Outfit({ name, paint }: { name: HeroName; paint: Paint }) {
  const { cloth, clothDark, white, dark, gold, skin, skinShade, glow, wood } = paint
  const boots = name === "sekar" || name === "bagas" ? wood : name === "kirana" ? white : dark
  const sleeve = name === "bagas" ? skin : name === "kirana" ? white : cloth
  const glove = name === "wulan" || name === "kirana" ? dark : name === "bagas" ? white : skin
  return (
    <>
      {/* Legs */}
      <path d="M126 220c-3 44 0 80 2 112 0 30 0 54 2 76h16c2-28 4-56 3-82 2-36 3-70 2-106Z" fill={dark} />
      <path d="M149 220c1 42 4 76 7 108 1 28 4 54 8 80l16-2c-1-26-2-52-4-80 1-34 2-72-1-106Z" fill={dark} />
      <path d="M130 236c-1 34 1 64 3 92M156 240c1 32 3 60 5 86" fill="none" stroke="#fff" strokeOpacity="0.16" strokeWidth="3" />
      {/* Boots */}
      <path d="M126 338c8 4 16 4 24 0-1 22-2 44-2 66 0 10 1 16-1 24-8 5-28 5-35 1 0-8 11-13 15-23 0-22-1-46-1-68Z" fill={boots} />
      <path d="M153 338c8 4 16 4 24 0 2 22 4 44 6 66 5 10 14 15 14 24-7 5-25 5-32 1-2-8-2-14-3-24-3-22-6-44-9-67Z" fill={boots} />
      <path d="M140 341c6 0 8-1 10-3-1 22-2 44-2 66 0 10 1 16-1 24-3 2-7 3-11 3 4-28 5-60 4-90ZM167 341c4 0 8-1 10-3 2 22 4 44 6 66 5 10 14 15 14 24-3 2-8 3-13 4-9-24-14-60-17-91Z" fill="#1b2140" fillOpacity="0.28" stroke="none" />
      <path d="M112 429c7 4 27 4 35-1v5c-8 5-28 5-35 1ZM165 429c7 4 25 4 32-1v5c-7 5-25 5-32 1Z" fill="#20263c" />
      <path d="M123 331c9 6 20 6 29 0l-1 13c-8 5-19 5-27 0ZM151 331c9 6 20 6 29 0l-1 13c-8 5-18 5-26 0Z" fill={gold} />
      <path d="M138 334l5 7-5 8-5-8ZM166 334l5 7-5 8-5-8Z" fill={glow} />
      <path d="M128 372c7 3 14 3 21 0M157 372c7 3 15 3 22 0M128 384c7 3 14 3 20 0M159 384c7 3 15 3 22 0" fill="none" stroke={gold} strokeWidth="2" />

      {/* Resting arm */}
      <path d="M124 130c-13 3-18 19-21 38-3 17-6 30-7 42l15 4c6-19 12-37 16-56Z" fill={sleeve} />
      <path d="M126 146c-3 22-9 46-16 68l-6-2c6-22 11-42 14-64Z" fill="#1b2140" fillOpacity="0.2" stroke="none" />
      <path d="M95 204c5 3 11 5 17 5l-2 14c-6 0-12-1-17-4Z" fill={name === "bagas" ? wood : gold} />
      <path d="M95 219c4 3 10 4 15 4 3 9 0 20-6 24-3-1-3-4-3-7-1 3-2 5-4 5-4-7-5-17-2-26Z" fill={glove} />

      {/* Body */}
      {name === "bagas" ? (
        <>
          <path d="M120 130c9-5 51-5 60 0 3 22-3 46-9 68h-42c-6-22-12-46-9-68Z" fill={skin} />
          <path d="M150 134v58M132 156c7 6 14 6 18 1 4 5 11 5 18-1M138 172h9M153 172h9M139 184h8M153 184h8" fill="none" stroke={skinShade} strokeWidth="2.2" />
          <path d="M120 130c5-3 11-4 17-4 2 26 0 50-4 74h-6c-6-23-11-48-7-70ZM180 130c-5-3-11-4-17-4-2 26 0 50 4 74h6c6-23 11-48 7-70Z" fill={cloth} />
          <path d="M137 126c2 26 0 50-4 74M163 126c-2 26 0 50 4 74" fill="none" stroke={gold} strokeWidth="2.5" />
          <path d="M128 200h44c7 20 9 42 9 58-9 6-17 2-23 6l-8-26-8 26c-6-4-14 0-23-6 0-16 2-38 9-58Z" fill={dark} />
        </>
      ) : (
        <>
          <path d="M123 130c8-5 46-5 54 0 3 22-3 44-9 66h-36c-6-22-12-44-9-66Z" fill={name === "kirana" ? white : name === "sekar" ? cloth : dark} />
          <path d="M156 126c9 0 17 1 21 4 3 22-3 44-9 66h-14c4-22 5-46 2-70Z" fill="#1b2140" fillOpacity="0.2" stroke="none" />
          {name === "kirana" ? (
            <>
              <path d="M131 194h38c9 22 18 48 22 78-9 7-18 0-27 7-6-8-10-17-14-29-4 14-11 25-20 32-7-7-15-4-24-10 5-30 16-56 25-78Z" fill={white} />
              <path d="M155 196h14c9 22 18 48 22 78-9 7-18 0-27 7-6-8-10-17-14-29 3-18 4-36 5-56Z" fill="#6a78a8" fillOpacity="0.3" stroke="none" />
              <path d="M106 270c9 7 17 4 24 11 9-7 16-18 20-31 4 12 8 21 14 29 9-7 18 0 27-7" fill="none" stroke={gold} strokeWidth="3" />
              <path d="M129 130c5 26 12 46 21 64 9-18 16-38 21-64l-7-3c-3 18-8 32-14 46-6-14-11-28-14-46Z" fill={cloth} />
              <path d="M136 206c-5 18-11 36-20 56M164 206c5 18 11 36 18 58" fill="none" stroke="#6a78a8" strokeOpacity="0.45" strokeWidth="2" />
            </>
          ) : name === "sekar" ? (
            <>
              <path d="M131 194h38c12 38 20 84 24 136-12 6-20-2-30 4l-13-8-13 8c-10-6-18 2-30-4 4-52 12-98 24-136Z" fill={cloth} />
              <path d="M156 196h13c12 38 20 84 24 136-12 6-20-2-30 4l-9-6c2-46 3-90 2-134Z" fill="#0f2a2a" fillOpacity="0.3" stroke="none" />
              <path d="M139 198h22c3 38 4 74 3 110-9 5-19 5-28 0-1-36 0-72 3-110Z" fill={white} />
              <path d="M107 330c12 6 20-2 30 4l13-8 13 8c10-6 18 2 30-4M136 308c9 5 19 5 28 0" fill="none" stroke={gold} strokeWidth="2.5" />
              <path d="M150 292v-58M150 276c-8-2-11-8-11-15 8 1 11 7 11 15ZM150 276c8-2 11-8 11-15-8 1-11 7-11 15ZM150 256c-7-2-9-7-9-13 7 1 9 6 9 13ZM150 256c7-2 9-7 9-13-7 1-9 6-9 13ZM150 236c-4-5-4-10 0-15 4 5 4 10 0 15Z" fill={cloth} stroke={clothDark} strokeWidth="1.5" />
              <path d="M132 130l12 64M168 130l-12 64" fill="none" stroke={gold} strokeWidth="2" />
              <path d="M138 146h24M140 158h20M142 170h16M143 182h14" fill="none" stroke={white} strokeWidth="1.8" />
            </>
          ) : (
            <>
              <path d="M131 194h38c10 30 14 62 14 96-6-8-14-12-20-20l-13 22-13-22c-6 8-14 12-20 20 0-34 4-66 14-96Z" fill={cloth} />
              <path d="M155 196h14c10 30 14 62 14 96-6-8-14-12-20-20l-13 22c4-32 5-64 5-98Z" fill="#120c30" fillOpacity="0.32" stroke="none" />
              <path d="M117 290c6-8 14-12 20-20l13 22 13-22c6 8 14 12 20 20" fill="none" stroke={gold} strokeWidth="2.5" />
              <path d="M124 134c8 10 16 24 26 26 10-2 18-16 26-26-2 22-8 42-26 60-18-18-24-38-26-60Z" fill={cloth} />
              <path d="M124 134c8 10 16 24 26 26 10-2 18-16 26-26M150 160v34" fill="none" stroke={gold} strokeWidth="2" />
              <path d="M150 218a13 13 0 1 0 9 22 10 10 0 1 1-9-22Z" fill={gold} />
            </>
          )}
        </>
      )}
      {/* Belt */}
      <path d="M129 190c14 6 28 6 42 0l1 13c-14 6-30 6-44 0Z" fill={name === "wulan" ? cloth : wood} />
      <path d="M129 192c14 6 28 6 42 0M128 202c14 6 30 6 44 0" fill="none" stroke={gold} strokeWidth="1.8" />
      <path d="M150 188l10 11-10 11-10-11Z" fill={gold} />
      <path d="M150 193l5 6-5 6-5-6Z" fill={glow} />
    </>
  )
}

/** The arm that holds the weapon, drawn over its shaft. */
function HoldingArm({ name, paint }: { name: HeroName; paint: Paint }) {
  const { cloth, clothDark, white, dark, gold, skin, wood, glow } = paint
  const sleeve = name === "bagas" ? skin : name === "kirana" ? white : cloth
  const glove = name === "wulan" || name === "kirana" ? dark : name === "bagas" ? white : skin
  return (
    <>
      <path d="M176 130c14 3 20 19 24 37 4 16 9 30 14 41l-14 8c-10-18-19-36-26-58Z" fill={sleeve} />
      <path d="M174 158c7 22 16 40 26 58l5-3c-9-19-17-38-22-58Z" fill="#1b2140" fillOpacity="0.2" stroke="none" />
      <path d="M198 206l17-7 4 12-17 9Z" fill={name === "bagas" ? wood : gold} />
      <path d="M202 219l17-8c5 6 5 19-2 23-7 3-15-2-15-15Z" fill={glove} />
      <path d="M206 224l14-5M207 229l13-5" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="1.5" />
      {/* Shoulders and collar */}
      {name === "bagas" ? (
        <>
          <path d="M150 122c-16-4-36-2-52 12 2 6 0 10-3 14 6 0 9 2 10 7 5-3 9-2 13 2 2-5 6-7 11-6 1-6 6-10 21-14 15 4 20 8 21 14 5-1 9 1 11 6 4-4 8-5 13-2 1-5 4-7 10-7-3-4-5-8-3-14-16-14-36-16-52-12Z" fill="#e8dcc6" />
          <path d="M106 138c6-4 12-6 18-6M112 148c4-4 9-6 14-7M194 138c-6-4-12-6-18-6M188 148c-4-4-9-6-14-7M132 130c6-1 12 0 18 3 6-3 12-4 18-3" fill="none" stroke="#927a5a" strokeWidth="2" />
        </>
      ) : (
        <>
          <path d="M126 127c-14-1-24 9-26 24 9-2 19-4 27-11ZM174 127c14-1 24 9 26 24-9-2-19-4-27-11Z" fill={name === "sekar" ? white : cloth} />
          <path d="M100 151c9-2 19-4 27-11M200 151c-9-2-19-4-27-11" fill="none" stroke={gold} strokeWidth="2.8" />
          <path d="M108 142c4-6 9-9 15-11M192 142c-4-6-9-9-15-11" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" />
        </>
      )}
      <path d="M142 104h16l2 20c-6 7-14 7-20 0Z" fill={skin} />
      <path d="M142 108c5 9 11 11 16 11v-13Z" fill="#7a3550" fillOpacity="0.32" stroke="none" />
      {name === "bagas" ? (
        <path d="M139 124c4 8 7 13 11 18 4-5 7-10 11-18" fill="none" stroke={gold} strokeWidth="2" />
      ) : (
        <>
          <path d="M132 120c9 9 27 9 36 0l5 11c-13 10-33 10-46 0Z" fill={name === "wulan" ? dark : name === "sekar" ? clothDark : cloth} />
          <path d="M127 131c13 10 33 10 46 0" fill="none" stroke={gold} strokeWidth="2.2" />
          {name === "kirana" ? <path d="M150 136c-10-9-22-9-29-3 7 9 18 11 29 5 11 6 22 4 29-5-7-6-19-6-29 3ZM148 138l-9 26 8-3 3-20 3 20 8 3-9-26Z" fill={cloth} /> : null}
        </>
      )}
      <path d="M150 130l7 9-7 10-7-10Z" fill={gold} />
      <path d="M150 134l3.5 5-3.5 5-3.5-5Z" fill={glow} />
    </>
  )
}

function Eye({ x, color, narrow }: { x: number; color: string; narrow?: boolean }) {
  const left = x < 150
  return (
    <g transform={`translate(${x} 88) scale(${left ? 1 : -1} ${narrow ? 0.78 : 1})`} stroke="none">
      <path d="M-9-2C-6-8 4-9 8-4 9 2 6 8 0 8-6 8-9 3-9-2Z" fill="#fff" />
      <path d="M-9-2C-6-8 4-9 8-4c0 1 .3 2 .2 3C3-5-4-4-9 0Z" fill="#8a7fa8" fillOpacity="0.45" />
      <ellipse cx="0" cy="0.5" rx="5" ry="7" fill={mix(color, 55, "#0c1020")} />
      <ellipse cx="0" cy="3.5" rx="3.8" ry="3.8" fill={mix(color, 75, "white")} />
      <ellipse cx="0" cy="0" rx="2" ry="3" fill="#0b0d18" />
      <circle cx={left ? -1.8 : 1.8} cy="-3" r="1.9" fill="#fff" />
      <path d="M-11.5-1C-8-9 4-11 9-4 4-7-4-7-8-2Z" fill="#2a1a28" />
      <path d="M-11.5-1l-3-2 4-1Z" fill="#2a1a28" />
      <path d="M-5 8.5C-1 9.8 3 9.5 6 7" fill="none" stroke="#2a1a28" strokeOpacity="0.55" strokeWidth="1" />
    </g>
  )
}

function Head({ name, paint }: { name: HeroName; paint: Paint }) {
  const { skin, skinShade, hair, hairLight, hairDark, gold, cloth, glow, white } = paint
  const { eye } = looks[name]
  const bagas = name === "bagas"
  return (
    <>
      <path d="M124 84c-5-3-8 1-7 6s5 9 9 7ZM176 84c5-3 8 1 7 6s-5 9-9 7Z" fill={skin} />
      <path d={bagas ? "M123 72c0 20 2 32 10 40 7 6 12 9 17 9s10-3 17-9c8-8 10-20 10-40 0-20-54-20-54 0Z" : "M123 72c0 20 4 31 13 39 6 6 10 9 14 9s8-3 14-9c9-8 13-19 13-39 0-20-54-20-54 0Z"} fill={skin} />
      <path d="M123 72c0-6 5-10 12-12 12 14 30 18 42 14-1 6-1 8-2 12-14-2-30-4-40-12-4 6-8 10-12 12Z" fill={skinShade} fillOpacity="0.55" stroke="none" />
      <path d="M168 78c4 12 2 26-10 38 11-5 18-18 19-40Z" fill={skinShade} fillOpacity="0.5" stroke="none" />
      <Eye x={137} color={eye} narrow={bagas} />
      <Eye x={163} color={eye} narrow={bagas} />
      <path d={bagas ? "M126 78l18 2-1-4-14-3ZM174 78l-18 2 1-4 14-3Z" : "M128 76c4-4 10-5 15-3-5 0-10 1-15 3ZM172 76c-4-4-10-5-15-3 5 0 10 1 15 3Z"} fill={hairDark} stroke="none" />
      <ellipse cx="130" cy="101" rx="5" ry="2.5" fill="#e8605a" fillOpacity={bagas ? 0.15 : 0.32} stroke="none" />
      <ellipse cx="170" cy="101" rx="5" ry="2.5" fill="#e8605a" fillOpacity={bagas ? 0.15 : 0.32} stroke="none" />
      <path d="M150 97l-1.5 4" fill="none" stroke={skinShade} strokeWidth="1.6" strokeLinecap="round" />
      <path d={bagas ? "M143 109c5 2 10 1 15-2" : "M145 108c3 3 7 3 10 0"} fill="none" stroke="#7a2f3a" strokeWidth="1.6" strokeLinecap="round" />
      {bagas ? (
        <>
          <path d="M158 72l8 24M160 80l6-2M163 88l6-2" fill="none" stroke="#8f4a34" strokeWidth="1.5" />
          <path d="M133 110c5 9 11 12 17 12s12-3 17-12c-4 3-7 4-10 3-2 3-12 3-14 0-3 1-6 0-10-3Z" fill={hairDark} fillOpacity="0.55" stroke="none" />
        </>
      ) : null}

      {/* Hair */}
      {name === "kirana" ? (
        <>
          <path d="M146 40c-3-12 2-22 12-26-1 9 1 16 6 24Z" fill={hair} />
          <path d="M150 32c-27-3-41 18-40 44 0 20 4 35 13 47-1-9 0-16 2-23l3 9c0-12 3-22 9-31l1 8c5-5 8-10 9-17 5 8 13 13 23 15l-3-8c5 4 9 10 10 18l2-7c4 11 3 23 0 37 10-12 13-29 12-48-1-27-15-45-41-44Z" fill={hair} />
          <path d="M118 66c4-18 16-27 32-28-12 6-19 14-22 26l-3-5ZM154 40c13 1 24 9 28 24l-7-6 1 8c-5-12-12-20-22-26Z" fill={hairLight} fillOpacity="0.85" stroke="none" />
          <path d="M146 40c-10 10-16 22-18 36M154 42c0 10 4 18 12 24M166 44c8 8 12 18 14 30" fill="none" stroke={hairDark} strokeOpacity="0.55" strokeWidth="1.5" />
          <path d="M178 54c6-14 16-20 28-19-4 3-6 7-6 11 3-1 5-1 7 1-7 8-16 12-28 12Z" fill={white} />
          <path d="M180 56c6-7 13-12 21-16" fill="none" stroke={gold} strokeWidth="1.8" />
          <path d="M176 50l7 8-7 9-6-9Z" fill={gold} />
        </>
      ) : bagas ? (
        <>
          <path d="M120 84c-4-10-8-14-13-18 6 0 8-2 9-6-4-5-6-10-6-16 6 4 10 4 14 1 0-7 2-13 7-19 2 6 5 8 9 8 4-7 10-11 18-13-1 6 1 9 4 11 6-3 12-3 19 0-5 3-6 7-5 11 6 1 10 4 13 10-6-1-9 1-10 5 4 5 4 11 2 17-3-4-6-6-9-6l-2 10c-3-6-6-10-11-12l-1 7c-7-3-12-7-15-12-3 6-8 10-14 12l-1-7c-5 4-8 10-8 17Z" fill={hair} />
          <path d="M122 56c4-10 12-17 22-19-6 6-9 12-10 20ZM152 32c8 1 15 4 20 10-6-1-12-1-17 2ZM116 62c2-4 5-7 9-8-1 6-3 10-6 14Z" fill={hairLight} fillOpacity="0.8" stroke="none" />
          <path d="M122 66c18-7 38-7 56 0l1 8c-19-6-39-6-58 0Z" fill={cloth} />
          <path d="M150 61l7 7-7 8-7-8Z" fill={gold} />
        </>
      ) : name === "sekar" ? (
        <>
          <path d="M150 34c-26-2-40 16-39 42 0 16 3 28 9 38 0-16 3-30 9-41 9-3 16-9 21-18 5 9 12 15 21 18 6 11 9 25 9 41 6-10 9-22 9-38 1-26-13-44-39-42Z" fill={hair} />
          <path d="M118 68c3-17 14-27 30-29-9 9-15 18-24 26ZM152 39c16 2 27 12 30 29l-6-3c-9-8-15-17-24-26Z" fill={hairLight} fillOpacity="0.75" stroke="none" />
          <path d="M150 36v19M140 42c-4 10-10 18-19 24M160 42c4 10 10 18 19 24" fill="none" stroke={hairDark} strokeOpacity="0.65" strokeWidth="1.5" />
          {/* Braid over the shoulder */}
          <path d="M119 108c-7 5-8 12-3 18-7 5-8 13-2 18-6 5-7 13-1 18-5 5-5 12 0 17-3 7-2 15 3 22 7-5 10-13 8-21 6-4 7-11 3-17 7-5 8-12 3-18 7-5 8-13 2-18 5-6 4-13-1-18Z" fill={hair} />
          <path d="M116 126c5 1 9-2 11-8M114 144c6 1 11-3 13-9M113 162c6 1 10-3 13-9M114 178c5 0 8-3 10-8" fill="none" stroke={hairDark} strokeWidth="1.8" />
          <path d="M111 177c5 3 9 3 14 1l1 5c-5 3-10 3-15 0Z" fill={gold} />
          <path d="M172 56c-2-12 4-20 16-24 3 11-2 20-13 24ZM176 58c8-7 18-7 27 1-8 8-18 8-27 2ZM168 54c-9-4-13-12-10-22 9 3 13 11 12 21Z" fill={cloth} />
          <circle cx="173" cy="57" r="5" fill={gold} />
        </>
      ) : (
        <>
          <path d="M150 34c-27-2-40 17-39 44 0 18 1 34 3 50 7-10 10-24 10-40l3 5c0-8 1-14 3-20h40c2 6 3 12 3 20l3-5c0 16 3 30 10 40 2-16 3-32 3-50 1-27-12-46-39-44Z" fill={hair} />
          <path d="M126 60l4 22 5-16 3 17 6-17 6 18 6-18 6 17 3-17 5 16 4-22Z" fill={hair} />
          <path d="M117 64c14-9 52-9 66 0-6-1-9 1-11 5-3-3-7-4-11 0-4-4-8-4-11 0-3-4-7-4-11 0-4-4-8-3-11 0-2-4-5-6-11-5Z" fill={hairLight} fillOpacity="0.8" stroke="none" />
          {/* Night watch hat */}
          <path d="M88 60c14-14 36-20 62-20s48 6 62 20c-14 6-36 8-62 8s-48-2-62-8Z" fill={paint.dark} />
          <path d="M112 50c4-30 22-46 48-52 14 2 24 12 26 22-8-6-14-6-18-2 10 10 17 20 20 32-22 10-54 10-76 0Z" fill={paint.dark} />
          <path d="M112 50c4-30 22-46 48-52-16 12-26 30-28 57-8-1-14-2-20-5Z" fill="#8c86d8" fillOpacity="0.35" stroke="none" />
          <path d="M113 45c22 9 52 9 74 0l2 8c-24 10-54 10-78 0Z" fill={cloth} />
          <path d="M88 60c14 6 36 8 62 8s48-2 62-8" fill="none" stroke={gold} strokeWidth="2.5" />
          <path d="M150 40a10 10 0 1 0 8 16 8 8 0 1 1-8-16Z" fill={gold} />
          <path d="M186 20l5 8-5 9-5-9Z" fill={glow} />
        </>
      )}
    </>
  )
}

/** Four travellers standing with their weapons, painted in the realm's pigments. */
function HeroFigure({
  name,
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "name" | "children"> & { name: HeroName }) {
  const id = React.useId()
  const look = looks[name]
  const tone = `var(--${look.tone})`
  const url = (part: string) => `url(#${id}${part})`
  const paint: Paint = {
    cloth: url("cloth"),
    clothDark: mix(tone, 44, "#1a1636"),
    white: url("white"),
    dark: url("dark"),
    gold: url("gold"),
    skin: url("skin"),
    skinShade: look.skin[1],
    hair: url("hair"),
    hairLight: look.hair[0],
    hairDark: look.hair[2],
    steel: url("steel"),
    wood: "var(--wood)",
    glow: mix(`var(--${name === "bagas" ? "gold" : name === "kirana" ? "lapis" : look.tone})`, 62, "white"),
    halo: url("halo"),
  }
  const ramp = (part: string, stops: string[], slant = 0.4) => (
    <linearGradient id={id + part} x1="0" y1="0" x2={slant} y2="1">
      {stops.map((color, i) => (
        <stop key={i} offset={i / (stops.length - 1)} stopColor={color} />
      ))}
    </linearGradient>
  )

  return (
    <svg data-slot="fantasi-hero-figure" viewBox="40 -8 250 456" className={cn("overflow-visible", className)} {...props}>
      <defs>
        {ramp("cloth", [mix(tone, 78, "white"), tone, mix(tone, 62, "#10142a")])}
        {ramp("white", ["#ffffff", mix("var(--vellum)", 80, "white"), mix("var(--vellum)", 62, "#6a78a8")])}
        {ramp("dark", ["#59648c", "#343c5c", "#1f2540"])}
        {ramp("gold", ["#fff3cf", "#e3b85f", "#96682a"], 1)}
        {ramp("skin", [look.skin[0], mix(look.skin[0], 70, look.skin[1])])}
        {ramp("hair", [mix(look.hair[1], 70, look.hair[0]), look.hair[1], mix(look.hair[1], 45, look.hair[2])], 0.2)}
        <radialGradient id={`${id}halo`}>
          <stop offset="0" stopColor={paint.glow} stopOpacity="0.75" />
          <stop offset="1" stopColor={paint.glow} stopOpacity="0" />
        </radialGradient>
        {ramp("steel", ["#ffffff", STEEL, "#8d9bc0"], 1)}
      </defs>
      <ellipse cx="152" cy="432" rx="84" ry="10" fill="#000" opacity="0.4" />
      <g stroke={LINE} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <g transform={`translate(${150 - 150 * look.broad} 0) scale(${look.broad} 1)`}>
          <Behind name={name} paint={paint} />
          <Outfit name={name} paint={paint} />
        </g>
        <g transform={`translate(${(look.broad - 1) * 63} 0) rotate(5 213 228)`}>
          <Weapon name={name} paint={paint} />
        </g>
        <g transform={`translate(${150 - 150 * look.broad} 0) scale(${look.broad} 1)`}>
          <HoldingArm name={name} paint={paint} />
        </g>
        <Head name={name} paint={paint} />
      </g>
    </svg>
  )
}

export { HeroFigure, type HeroName }
