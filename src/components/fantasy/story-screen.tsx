import * as React from "react"

import { art } from "@/lib/fantasy-art"
import { gleam } from "@/lib/fantasy-fx"
import { cn } from "@/lib/utils"
import { DialogueBox, type DialogueChoice } from "@/components/fantasy/dialogue-box"
import { EmberField } from "@/components/fantasy/ember-field"
import { RibbonBanner } from "@/components/fantasy/ribbon-banner"
import { Scene } from "@/components/fantasy/scene"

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

/** The lantern keeper, with a light that breathes. */
function Keeper() {
  return (
    <div className="relative aspect-[3/4] h-full animate-fantasy-float motion-reduce:animate-none">
      <img src={art("keeper")} alt="" width={864} height={1152} draggable={false} className="size-full max-w-none select-none object-contain drop-shadow-[0_16px_16px_rgb(12_20_36/0.5)]" />
      <span className="absolute left-[70%] top-[41%] size-3/5 -translate-1/2 animate-fantasy-glow bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--gold)_65%,transparent),transparent)] mix-blend-screen motion-reduce:animate-none" />
    </div>
  )
}

/** A cinematic conversation with branching answers. */
function StoryScreen({ className, ...props }: Omit<React.ComponentProps<"div">, "children">) {
  const [scene, setScene] = React.useState("start")

  return (
    <Scene image={art("forest")} onPointerMove={gleam} data-slot="fantasy-story-screen" className={cn("flex min-h-[42rem] flex-col", className)} {...props}>
      <EmberField className="absolute inset-0" />
      {scene === "accept" ? (
        <div className="absolute inset-x-0 top-6 z-10 mx-auto w-full max-w-md animate-fantasy-arrive px-4 motion-reduce:animate-none">
          <RibbonBanner as="p" className="text-xl">Misi baru: Lonceng Tanpa Suara</RibbonBanner>
        </div>
      ) : null}
      <div className="relative -mb-44 grid min-h-72 flex-1 place-items-end justify-center pt-8 @3xl:justify-start @3xl:pl-[10%]">
        <div aria-hidden className="h-[34rem] [mask-image:linear-gradient(#000_55%,transparent_82%)]">
          <Keeper />
        </div>
      </div>
      <DialogueBox key={scene} variant="cinematic" speaker="Penjaga Lentera" lines={scenes[scene].lines} choices={scenes[scene].choices} onChoice={setScene} nextLabel="Lanjut" skipLabel="Lewati" />
    </Scene>
  )
}

export { StoryScreen }
