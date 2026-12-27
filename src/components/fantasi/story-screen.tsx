import * as React from "react"

import { gleam } from "@/lib/fantasi-fx"
import { cn } from "@/lib/utils"
import { DialogueBox, type DialogueChoice } from "@/components/fantasi/dialogue-box"
import { EmberField } from "@/components/fantasi/ember-field"
import { RibbonBanner } from "@/components/fantasi/ribbon-banner"
import { Scene } from "@/components/fantasi/scene"

const scenes: Record<string, { lines: string[]; choices: DialogueChoice[] }> = {
  start: {
    lines: ["Kamu mendengarnya juga? Lonceng itu tidak punya bandul.", "Sudah sembilan malam ia berbunyi sendiri. Tiap malam satu bintang hilang."],
    choices: [
      { label: "Bintang mana yang hilang?", value: "stars" },
      { label: "Aku akan memeriksa menaranya.", value: "accept" },
      { label: "Mungkin cuma angin.", value: "wind" },
    ],
  },
  stars: {
    lines: ["Yang kecil-kecil dulu. Kemarin giliran yang biasa kupakai untuk pulang.", "Jadi secara teknis, sekarang aku tersesat."],
    choices: [
      { label: "Kalau begitu aku ikut mencari.", value: "accept" },
      { label: "Ulangi dari awal.", value: "start" },
    ],
  },
  wind: {
    lines: ["Angin tidak tahu lagu nina bobo. Lonceng itu tahu."],
    choices: [
      { label: "Baik, itu memang aneh. Aku periksa.", value: "accept" },
      { label: "Ulangi dari awal.", value: "start" },
    ],
  },
  accept: {
    lines: ["Bawa lentera ini. Kalau apinya membungkuk, kamu ikut membungkuk.", "Sampai jumpa di bawah bintang yang tersisa."],
    choices: [{ label: "Ulangi dari awal.", value: "start" }],
  },
}

/** The lantern keeper: a hooded figure holding a light. */
function Keeper() {
  const id = React.useId()
  const url = (part: string) => `url(#${id}${part})`
  const night = (amount: number) => `color-mix(in oklab, var(--lapis) ${amount}%, #0c1020)`
  return (
    <svg aria-hidden viewBox="0 0 300 380" className="h-full animate-fantasi-float overflow-visible drop-shadow-[0_20px_20px_rgb(0_0_0/0.6)] motion-reduce:animate-none">
      <defs>
        <linearGradient id={`${id}robe`} x1="0" y1="0" x2="1" y2="0.7">
          <stop offset="0" stopColor={night(48)} />
          <stop offset="0.5" stopColor={night(72)} />
          <stop offset="1" stopColor="color-mix(in oklab, var(--gold) 38%, var(--lapis))" />
        </linearGradient>
        <linearGradient id={`${id}gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0c2" />
          <stop offset="0.45" stopColor="var(--gold)" />
          <stop offset="1" stopColor="#7a4e1c" />
        </linearGradient>
        <radialGradient id={`${id}light`}>
          <stop offset="0" stopColor="#fff2c4" stopOpacity="0.95" />
          <stop offset="0.3" stopColor="var(--gold)" stopOpacity="0.5" />
          <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke="#0a0d1a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        {/* Robe */}
        <path d="M130 118C82 142 44 250 26 378h226c-8-110-30-226-72-260Z" fill={url("robe")} />
        <path d="M130 118C82 142 44 250 26 378h44c6-100 26-200 66-256Z" fill="#070a18" fillOpacity="0.4" stroke="none" />
        <path d="M112 176c-20 58-32 126-36 200M140 196c-8 60-12 120-12 180M172 196c6 60 8 120 6 180M194 172c18 60 28 130 32 204" fill="none" strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M148 190h16l10 188h-40Z" fill={night(34)} />
        <path d="M148 190l-14 188M164 190l10 188" fill="none" stroke={url("gold")} strokeWidth="3.5" />
        <path d="M156 224l8 12-8 12-8-12ZM156 270l8 12-8 12-8-12ZM156 316l8 12-8 12-8-12Z" fill={url("gold")} strokeWidth="1.2" />
        {/* Near sleeve, tucked in */}
        <path d="M100 150c-26 26-38 68-40 104 18 14 44 12 60-2 2-40 4-70 6-94Z" fill={night(62)} />
        <path d="M60 254c18 14 44 12 60-2l-1 10c-16 12-42 14-59 2Z" fill={url("gold")} />
        <path d="M84 176c-10 24-14 46-16 70M104 184c-4 24-6 44-6 68" fill="none" strokeOpacity="0.5" />
        {/* Hood */}
        <path d="M154 10C102 6 84 50 92 96c2 20 14 36 28 44 22 10 50 10 72 0 14-10 22-26 24-46C220 50 204 14 154 10Z" fill={url("robe")} />
        <path d="M154 10C102 6 84 50 92 96c2 20 14 36 28 44-10-40-10-96 34-130Z" fill="#070a18" fillOpacity="0.35" stroke="none" />
        <path d="M154 10c-12-10-28-12-42-6 10 2 18 8 22 14Z" fill={night(55)} />
        <path d="M158 38c-34 0-46 28-42 60 4 24 18 38 42 38s38-14 42-38c4-32-8-60-42-60Z" fill="#070912" stroke={url("gold")} strokeWidth="5" />
        <path d="M172 28c18 6 30 22 34 44" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" />
        <path d="M200 98c-4 24-18 38-42 38 14-6 26-18 30-36Z" fill="var(--gold)" fillOpacity="0.2" stroke="none" />
        <path d="M134 90q8-9 16 0M166 90q8-9 16 0" fill="none" stroke="color-mix(in oklab, var(--gold) 70%, white)" strokeWidth="4.5" className="animate-fantasi-glow motion-reduce:animate-none" />
        {/* Mantle */}
        <path d="M112 136c26 18 66 18 92 0l22 44c-20 2-26 12-36 8-8 10-20 4-32 14-12-10-24-4-32-14-12 4-18-6-38-8Z" fill={night(44)} />
        <path d="M88 180c20 2 26 12 38 8 8 10 20 4 32 14 12-10 24-4 32-14 10 4 16-6 36-8" fill="none" stroke={url("gold")} strokeWidth="3.5" />
        <path d="M112 136c26 18 66 18 92 0" fill="none" stroke={url("gold")} strokeWidth="3" />
        <path d="M158 150l10 13-10 13-10-13Z" fill="var(--vermilion)" stroke={url("gold")} strokeWidth="3" />
        <path d="M158 153l-7 10h7Z" fill="#fff" fillOpacity="0.5" stroke="none" />
      </g>
      <circle cx="262" cy="262" r="120" fill={url("light")} className="animate-fantasi-glow motion-reduce:animate-none" />
      <g stroke="#0a0d1a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        {/* Raised sleeve and hand */}
        <path d="M198 158c26 4 50 16 66 34l-10 26c-22-2-42 2-58 14-8-22-8-50 2-74Z" fill={url("robe")} />
        <path d="M264 192l-10 26 6 2 10-24Z" fill={url("gold")} />
        <path d="M212 178c16 4 30 12 42 22M208 200c14 0 26 2 40 8" fill="none" strokeOpacity="0.5" />
        <path d="M262 198c8-2 16 2 16 10s-6 12-14 10c-6-2-8-6-6-12Z" fill="#d9b196" />
        <path d="M268 204l8 2M266 210l8 1" fill="none" strokeWidth="1.4" />
        {/* Lantern */}
        <g className="origin-[266px_214px] animate-fantasi-sway motion-reduce:animate-none">
          <path d="M266 212v14" fill="none" stroke={url("gold")} strokeWidth="4" />
          <path d="M252 236l14-14 14 14 6 8h-40Z" fill={url("gold")} />
          <path d="M248 244h36l4 14v34l-4 12h-36l-4-12v-34Z" fill="#ffeab0" />
          <path d="M266 252c8 12 12 18 12 27 0 8-5 14-12 14s-12-6-12-14c0-9 4-15 12-27Z" fill="var(--vermilion)" stroke="none" />
          <path d="M266 268c4 6 6 10 6 15s-3 8-6 8-6-3-6-8 2-9 6-15Z" fill="#fff6d0" stroke="none" />
          <path d="M256 244v60M276 244v60M244 274h44" fill="none" stroke="#7a4e1c" strokeWidth="2.5" />
          <path d="M242 302h48l-6 10h-36Z" fill={url("gold")} />
          <path d="M266 312l5 8-5 10-5-10Z" fill="var(--vermilion)" />
        </g>
      </g>
    </svg>
  )
}

/** A cinematic conversation with branching answers. */
function StoryScreen({ className, ...props }: Omit<React.ComponentProps<"div">, "children">) {
  const [scene, setScene] = React.useState("start")

  return (
    <Scene place="forest" onPointerMove={gleam} data-slot="fantasi-story-screen" className={cn("flex min-h-[42rem] flex-col", className)} {...props}>
      <EmberField className="absolute inset-0" />
      {scene === "accept" ? (
        <div className="absolute inset-x-0 top-6 z-10 mx-auto w-full max-w-md animate-fantasi-arrive px-4 motion-reduce:animate-none">
          <RibbonBanner as="p" className="text-xl">Misi baru: Lonceng Tanpa Suara</RibbonBanner>
        </div>
      ) : null}
      <div className="relative -mb-16 grid min-h-72 flex-1 place-items-end justify-center pt-16 @3xl:justify-start @3xl:pl-[14%]">
        <div className="h-88 [mask-image:linear-gradient(#000_72%,transparent)]">
          <Keeper />
        </div>
      </div>
      <DialogueBox key={scene} variant="cinematic" speaker="Penjaga Lentera" lines={scenes[scene].lines} choices={scenes[scene].choices} onChoice={setScene} nextLabel="Lanjut" skipLabel="Lewati" />
    </Scene>
  )
}

export { StoryScreen }
