import * as React from "react"

import { art } from "@/lib/fantasy-art"
import { playFx } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"
import { Button } from "@/components/fantasy/button"
import { CampfireSaves, type CampfireSave } from "@/components/fantasy/campfire-saves"
import { ChapterTitle } from "@/components/fantasy/chapter-title"
import { EmberField } from "@/components/fantasy/ember-field"
import { gleam } from "@/lib/fantasy-fx"
import { Glyph } from "@/components/fantasy/glyph"
import { Scene } from "@/components/fantasy/scene"

const saves: (CampfireSave | null)[] = [
  { id: "a", name: "Kirana, tingkat 48", place: "Kota Angin Timur", time: "tadi malam", progress: 62 },
  { id: "b", name: "Bagas, tingkat 31", place: "Tebing Lonceng", time: "3 hari lalu", progress: 28 },
  null,
]

/** Title, save slots and the opening chapter, in one flow. */
function TitleScreen({ className, ...props }: Omit<React.ComponentProps<"div">, "children">) {
  const [stage, setStage] = React.useState<"title" | "saves" | "enter">("title")
  const go = (next: typeof stage) => (event: React.MouseEvent) => {
    playSfx(next === "enter" ? "horn" : "chime", event.currentTarget)
    playFx("motes", event.currentTarget)
    setStage(next)
  }

  return (
    <Scene image={art("gate")} onPointerMove={gleam} data-slot="fantasy-title-screen" className={cn("min-h-[42rem] [--scene-focus:50%_12%]", className)} {...props}>
      <div aria-hidden className="absolute inset-0 [--shade:color-mix(in_oklab,var(--background)_58%,transparent)] bg-[linear-gradient(180deg,var(--shade),transparent_58%),linear-gradient(0deg,var(--shade),transparent_32%)]" />
      <EmberField className="absolute inset-0" />
      {stage === "title" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-between px-6 py-12 text-center">
          <div className="mt-[3%] animate-fantasy-arrive motion-reduce:animate-none">
            <p className="tracking-wide text-[color-mix(in_oklab,var(--gold)_70%,white)]">Kisah Penjaga Cakrawala</p>
            <h2 className="mt-2 font-display text-[clamp(2.75rem,11cqw,6.5rem)] font-bold leading-[0.95] text-white [text-shadow:0_2px_0_rgb(0_0_0/0.25),0_0_40px_color-mix(in_oklab,var(--gold)_60%,transparent)]">
              Langit Kesembilan
            </h2>
            <span aria-hidden className="realm-divider mx-auto mt-5 block h-7 w-56 bg-gold" />
          </div>
          <button
            type="button"
            onClick={go("saves")}
            className="group flex w-full max-w-lg cursor-pointer flex-col items-center gap-3 rounded-md py-4 text-xl text-white outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span className="h-px w-full bg-[linear-gradient(to_right,transparent,var(--gold),transparent)] transition-[scale] duration-500 group-hover:scale-x-110" />
            <span className="animate-fantasy-glow [text-shadow:0_1px_6px_rgb(0_0_0/0.8)] motion-reduce:animate-none">Sentuh untuk membuka gerbang</span>
            <span className="h-px w-full bg-[linear-gradient(to_right,transparent,var(--gold),transparent)] transition-[scale] duration-500 group-hover:scale-x-110" />
          </button>
        </div>
      ) : stage === "saves" ? (
        <div className="relative mx-auto grid max-w-2xl animate-fantasy-arrive gap-5 px-5 py-10 motion-reduce:animate-none">
          <h2 className="text-center font-display text-3xl font-bold">Lanjutkan dari mana?</h2>
          <CampfireSaves className="mx-auto" label="Simpanan" saves={saves} image={art("campfire")} defaultValue="a" emptyLabel="Perjalanan baru" />
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" onClick={() => setStage("title")}>Kembali</Button>
            <Button seal={<Glyph name="star" />} sfx={false} onClick={go("enter")}>Masuk ke dunia</Button>
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 grid place-content-center justify-items-center gap-8 bg-black/45 p-6">
          <ChapterTitle act="Babak Satu" title="Angin yang Pulang" subtitle="Menaranya berdentang, padahal tidak ada yang menarik talinya." replayLabel="Putar lagi" className="max-w-3xl" />
          <Button variant="outline" size="sm" onClick={() => setStage("title")}>Ke layar judul</Button>
        </div>
      )}
    </Scene>
  )
}

export { TitleScreen }
