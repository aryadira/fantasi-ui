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
  return (
    <svg aria-hidden viewBox="0 0 260 360" className="h-full animate-fantasi-float overflow-visible drop-shadow-[0_20px_20px_rgb(0_0_0/0.6)] motion-reduce:animate-none">
      <defs>
        <radialGradient id="keeper-light">
          <stop offset="0" stopColor="var(--gold)" stopOpacity="0.85" />
          <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M124 26C76 26 62 70 66 110 40 160 26 260 20 356h214c-6-96-22-196-46-246 4-40-14-84-64-84Z" fill="color-mix(in oklab, var(--lapis) 50%, #0c1020)" stroke="#0c1020" strokeWidth="2" />
      <path d="M124 26c50 0 68 44 64 84 24 50 40 150 46 246h-90c20-110 14-230-20-330Z" fill="#000" opacity="0.22" />
      <path d="M126 58c-28 0-38 24-34 50 4 24 16 36 34 36s30-12 34-36c4-26-6-50-34-50Z" fill="#0b0e1a" />
      <path d="M108 104q7-7 14 0M132 104q7-7 14 0" fill="none" stroke="var(--gold)" strokeWidth="4" strokeLinecap="round" />
      <path d="M88 158c24 14 54 14 78 0l-8 26c-20 8-42 8-62 0Z" fill="var(--gold)" opacity="0.85" stroke="#0c1020" strokeWidth="2" />
      <path d="M126 176l9 11-9 11-9-11Z" fill="var(--vermilion)" stroke="#0c1020" strokeWidth="1.5" />
      <path d="M70 360c0-50 8-100 22-140M182 360c0-50-8-100-22-140" fill="none" stroke="var(--gold)" strokeOpacity="0.4" strokeWidth="2" />
      <path d="M176 190c26 4 42 14 52 30l-14 10c-12-10-26-14-42-14Z" fill="color-mix(in oklab, var(--lapis) 60%, #0c1020)" stroke="#0c1020" strokeWidth="2" />
      <circle cx="226" cy="270" r="96" fill="url(#keeper-light)" className="animate-fantasi-glow motion-reduce:animate-none" />
      <g className="origin-[226px_224px] animate-fantasi-sway motion-reduce:animate-none">
        <path d="M226 222v16" stroke="var(--metal)" strokeWidth="3" />
        <path d="M212 238h28l6 12v36l-6 12h-28l-6-12v-36Z" fill="color-mix(in oklab, var(--gold) 65%, white)" stroke="var(--metal)" strokeWidth="4" strokeLinejoin="round" />
        <path d="M226 254c5 9 9 12 9 20s-4 13-9 13-9-5-9-13 4-11 9-20Z" fill="var(--vermilion)" />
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
