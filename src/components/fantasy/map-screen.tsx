import * as React from "react"

import { art } from "@/lib/fantasy-art"
import { gleam, playFx } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"
import { Button } from "@/components/fantasy/button"
import { ChapterTitle } from "@/components/fantasy/chapter-title"
import { CompassBar } from "@/components/fantasy/compass-bar"
import { Glyph } from "@/components/fantasy/glyph"
import { Quest, QuestLog, QuestObjective } from "@/components/fantasy/quest-log"
import { Scene } from "@/components/fantasy/scene"
import { WorldMap, type MapPlace } from "@/components/fantasy/world-map"

const places: (MapPlace & { bearing: number })[] = [
  { id: "harbor", name: "Pelabuhan Garam", x: 20, y: 46, icon: "anchor", note: "Ikan segar, kabar basi.", bearing: 280 },
  { id: "forest", name: "Hutan Bisik", x: 24, y: 68, icon: "leaf", note: "Pohonnya suka bergosip.", bearing: 225 },
  { id: "keep", name: "Kota Angin Timur", x: 49, y: 52, icon: "tower", note: "Gerbang tutup setelah lonceng ketujuh.", bearing: 0 },
  { id: "peak", name: "Tebing Lonceng", x: 70, y: 19, icon: "skull", note: "Yang turun lebih sedikit dari yang naik.", bearing: 48 },
  { id: "ruin", name: "Kota Tenggelam", x: 86, y: 54, locked: true, bearing: 110 },
]

/** World map with quests beside it. Pick a place and travel there. */
function MapScreen({ className, ...props }: Omit<React.ComponentProps<"div">, "children">) {
  const [chosen, setChosen] = React.useState("peak")
  const [here, setHere] = React.useState("keep")
  const [arrived, setArrived] = React.useState(false)
  const [done, setDone] = React.useState([true, false, false])
  const place = places.find(({ id }) => id === chosen)!

  function travel(event: React.MouseEvent) {
    playSfx("whoosh", event.currentTarget)
    playFx("burst", event.currentTarget)
    setHere(chosen)
    setArrived(true)
  }

  return (
    <Scene image={art("peaks")} onPointerMove={gleam} data-slot="fantasy-map-screen" className={cn("min-h-[42rem]", className)} {...props}>
      <div className="absolute inset-0 bg-[color-mix(in_oklab,var(--background)_60%,transparent)]" />
      <div className="relative grid gap-6 p-5 @4xl:p-8">
        <CompassBar
          label="Arah pandang"
          heading={place.bearing}
          directions={["U", "TL", "T", "TG", "S", "BD", "B", "BL"]}
          markers={places.filter(({ locked }) => !locked).map(({ id, bearing, name, icon }) => ({ id, bearing, label: name, glyph: icon ?? "star", tone: id === chosen ? "gold" : "lapis" }))}
          className="mx-auto w-full max-w-xl"
        />
        <div className="grid items-start gap-6 @4xl:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="grid gap-4">
            <WorldMap
              label="Peta Tanah Kesembilan"
              image={art("map")}
              places={places}
              routes={[["harbor", "forest"], ["harbor", "keep"], ["forest", "keep"], ["keep", "peak"], ["keep", "ruin"]]}
              value={chosen}
              onValueChange={setChosen}
              lockedLabel="belum ditemukan"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-lg">
                {here === chosen ? "Kamu ada di" : "Tujuan:"} <strong>{place.name}</strong>
              </p>
              <Button seal={<Glyph name="wing" />} sfx={false} disabled={here === chosen} onClick={travel}>Berangkat</Button>
            </div>
          </div>
          <QuestLog>
            <Quest title="Lonceng Tanpa Suara" giver="Dari Biarawan Oto" reward="300 emas" completed={done.every(Boolean)} completedLabel="Selesai">
              {["Tanya penjaga gerbang", "Naiki Tebing Lonceng", "Temukan bandul yang dicuri"].map((text, i) => (
                <QuestObjective key={text} checked={done[i]} onCheckedChange={(checked) => setDone(done.map((value, j) => (j === i ? checked : value)))}>
                  {text}
                </QuestObjective>
              ))}
            </Quest>
          </QuestLog>
        </div>
      </div>
      {arrived ? (
        <div className="absolute inset-0 z-10 grid place-content-center justify-items-center gap-6 bg-black/70 p-6">
          <ChapterTitle act="Kamu tiba di" title={place.name} subtitle={place.note} replayLabel="Putar lagi" />
          <Button size="sm" variant="outline" autoFocus onClick={() => setArrived(false)}>Kembali ke peta</Button>
        </div>
      ) : null}
    </Scene>
  )
}

export { MapScreen }
