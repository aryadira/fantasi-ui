import * as React from "react"

import { art } from "@/lib/fantasy-art"
import { gleam, playFx, pop } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"
import { AttributeRadar } from "@/components/fantasy/attribute-radar"
import { Button } from "@/components/fantasy/button"
import { Constellation } from "@/components/fantasy/constellation"
import { EmberField } from "@/components/fantasy/ember-field"
import { EquipmentDoll, type Equipment } from "@/components/fantasy/equipment-doll"
import { Glyph, type GlyphName } from "@/components/fantasy/glyph"
import { HeroFigure, heroArt, type HeroName } from "@/components/fantasy/hero-figure"
import { MagicCircle } from "@/components/fantasy/magic-circle"
import { Portrait } from "@/components/fantasy/portrait"
import { ResourceBar } from "@/components/fantasy/resource-bar"
import { Scene } from "@/components/fantasy/scene"

type Hero = {
  id: HeroName
  name: string
  title: string
  glyph: GlyphName
  tone: "gold" | "vermilion" | "verdigris" | "amethyst"
  level: number
  stars: number
  stats: [string, string][]
  radar: number[]
}

const heroes: Hero[] = [
  { id: "kirana", name: "Kirana", title: "Penunggang Angin Timur", glyph: "wing", tone: "gold", level: 48, stars: 5, stats: [["Darah", "12.480"], ["Serangan", "1.204"], ["Pertahanan", "689"], ["Kritikal", "42%"]], radar: [12, 19, 13, 9, 17, 11] },
  { id: "bagas", name: "Bagas", title: "Kapak dari Lembah Bara", glyph: "axe", tone: "vermilion", level: 46, stars: 4, stats: [["Darah", "15.902"], ["Serangan", "1.386"], ["Pertahanan", "812"], ["Kritikal", "24%"]], radar: [19, 8, 6, 17, 9, 7] },
  { id: "sekar", name: "Sekar", title: "Tabib Hutan Bisik", glyph: "leaf", tone: "verdigris", level: 47, stars: 4, stats: [["Darah", "11.215"], ["Serangan", "874"], ["Pertahanan", "701"], ["Kritikal", "18%"]], radar: [6, 11, 17, 12, 15, 16] },
  { id: "wulan", name: "Wulan", title: "Penjaga Malam Kesembilan", glyph: "moon", tone: "amethyst", level: 45, stars: 5, stats: [["Darah", "10.377"], ["Serangan", "1.450"], ["Pertahanan", "588"], ["Kritikal", "51%"]], radar: [9, 15, 19, 8, 12, 14] },
]
const attributes = ["Kekuatan", "Kelincahan", "Akal", "Nyali", "Pesona", "Hoki"]
const equipment: Equipment = {
  head: { name: "Mahkota Fajar", icon: <Glyph name="crown" />, rarity: "legendary" },
  weapon: { name: "Taring Senja", icon: <Glyph name="sword" />, rarity: "legendary" },
  ring: { name: "Cincin Pudar", icon: <Glyph name="ring" />, rarity: "rare" },
  relic: { name: "Mata Kucing", icon: <Glyph name="gem" />, rarity: "epic" },
  cloak: { name: "Jubah Angin", icon: <Glyph name="wing" />, rarity: "epic" },
  body: { name: "Zirah Sungai", icon: <Glyph name="armor" />, rarity: "rare" },
  shield: null,
  feet: { name: "Sepatu Kurir", icon: <Glyph name="boots" />, rarity: "uncommon" },
}
const pages = [
  ["stats", "Atribut"],
  ["gear", "Perlengkapan"],
  ["stars", "Rasi Bintang"],
] as const

/** Character screen: switch heroes, read stats, change gear, light the stars. */
function HeroScreen({ className, ...props }: Omit<React.ComponentProps<"div">, "children">) {
  const [id, setId] = React.useState<HeroName>("kirana")
  const [page, setPage] = React.useState<(typeof pages)[number][0]>("stats")
  const [levels, setLevels] = React.useState<Record<string, number>>({})
  const [worn, setWorn] = React.useState(equipment)
  const stage = React.useRef<HTMLDivElement>(null)
  const hero = heroes.find((entry) => entry.id === id)!
  const level = hero.level + (levels[id] ?? 0)

  // Fetch the other heroes early, so switching shows them at once.
  React.useEffect(() => {
    for (const { id } of heroes) new Image().src = heroArt(id)
  }, [])

  function train() {
    setLevels({ ...levels, [id]: (levels[id] ?? 0) + 1 })
    playSfx("complete", stage.current)
    playFx("burst", stage.current, { color: hero.tone })
    pop(stage.current, 0.05)
  }

  return (
    <Scene image={art("peaks")} onPointerMove={gleam} data-slot="fantasy-hero-screen" className={cn("min-h-[44rem]", className)} {...props}>
      <div className="absolute inset-0 [--shade:color-mix(in_oklab,var(--background)_84%,transparent)] bg-[linear-gradient(180deg,var(--shade)_10rem,transparent_18rem),linear-gradient(0deg,var(--shade)_35%,transparent_75%)] @4xl:bg-[linear-gradient(90deg,color-mix(in_oklab,var(--background)_68%,transparent),transparent_36%,transparent_46%,var(--shade)_74%)]" />
      <EmberField className="absolute inset-0" density={0.7} />
      <div className="relative grid grid-cols-[minmax(0,1fr)] gap-6 p-5 @4xl:grid-cols-[12rem_minmax(0,1fr)_23rem] @4xl:p-8">
        <div role="group" aria-label="Pilih karakter" className="flex flex-wrap justify-center gap-1 @md:gap-3 @4xl:col-span-3">
          {heroes.map((entry) => (
            <button
              key={entry.id}
              type="button"
              aria-pressed={entry.id === id}
              onClick={(event) => {
                playSfx("choose", event.currentTarget)
                setId(entry.id)
              }}
              className={cn(
                "cursor-pointer rounded-full outline-none transition-[scale,opacity] duration-200 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                entry.id === id ? "scale-110" : "opacity-60 hover:opacity-100"
              )}
            >
              <Portrait name={entry.name} glyph={entry.glyph} tone={entry.tone} size="sm" />
            </button>
          ))}
        </div>

        <div role="group" aria-label="Halaman karakter" className="relative flex flex-wrap justify-center gap-1 @4xl:mt-16 @4xl:flex-col @4xl:items-stretch @4xl:justify-start @4xl:pl-5">
          <span aria-hidden className="absolute inset-y-0 left-1.5 hidden w-px bg-[linear-gradient(transparent,var(--metal),transparent)] @4xl:block" />
          {pages.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={page === value}
              onClick={(event) => {
                playSfx("page", event.currentTarget)
                setPage(value)
              }}
              className={cn(
                "group relative cursor-pointer rounded-md px-2 py-2 text-left @md:px-3 @md:text-lg outline-none transition-[translate,color] duration-200 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                page === value ? "font-bold text-metal-ink @4xl:translate-x-2" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span aria-hidden className={cn("realm-pip absolute top-1/2 hidden size-4 -translate-y-1/2 bg-gold transition-[scale] duration-200 @4xl:-left-6 @4xl:block", page === value ? "scale-100" : "scale-40 opacity-60")} />
              {label}
            </button>
          ))}
        </div>

        <div ref={stage} className="relative mx-auto flex h-88 w-full max-w-md justify-center @4xl:h-[30rem]">
          <MagicCircle aria-hidden className="absolute -bottom-32 size-80 opacity-60 [transform:perspective(600px)_rotateX(62deg)]" />
          <HeroFigure
            key={hero.id}
            alt={hero.name}
            name={hero.id}
            className="relative -mt-[8%] h-[116%] shrink-0 animate-fantasy-arrive drop-shadow-[0_16px_14px_rgb(12_20_36/0.45)] motion-reduce:animate-none"
          />
        </div>

        <div key={`${id}${page}`} className="mx-auto w-full max-w-md animate-fantasy-arrive motion-reduce:animate-none">
          <h2 className="font-display text-4xl font-bold leading-none">{hero.name}</h2>
          <p className="mt-1 text-muted-foreground">{hero.title}</p>
          <p role="img" aria-label={`${hero.stars} bintang`} className="mt-2 flex gap-0.5">
            {Array.from({ length: hero.stars }, (_, i) => (
              <span key={i} className="realm-pip size-5 bg-gold" />
            ))}
          </p>
          {page === "stats" ? (
            <div className="mt-5 grid gap-5">
              <ResourceBar label={`Tingkat ${level}`} value={(level * 1370) % 9000} max={9000} tone="xp" />
              <dl>
                {hero.stats.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 px-3 py-1.5 odd:bg-[color-mix(in_oklab,var(--card)_70%,transparent)]">
                    <dt>{label}</dt>
                    <dd className="font-bold tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
              <AttributeRadar label={`Atribut ${hero.name}`} tone={hero.tone} stats={attributes.map((label, i) => ({ label, value: hero.radar[i] }))} className="mx-auto max-w-56" />
              <Button seal={<Glyph name="star" />} sfx={false} onClick={train} className="justify-self-center">Latih sampai tingkat {level + 1}</Button>
            </div>
          ) : page === "gear" ? (
            <EquipmentDoll
              label="Perlengkapan"
              equipment={worn}
              figure={<Glyph key={id} name={hero.glyph} className="size-28 animate-fantasy-arrive drop-shadow-[0_0_18px_var(--gold)] motion-reduce:animate-none" />}
              onValueChange={(slot) => setWorn({ ...worn, [slot]: worn[slot] ? null : equipment[slot] })}
              labels={{ head: "Kepala", weapon: "Senjata", ring: "Cincin", relic: "Jimat", cloak: "Jubah", body: "Badan", shield: "Perisai", feet: "Kaki", empty: "kosong" }}
              className="mt-5"
            />
          ) : (
            <Constellation
              label={`Rasi ${hero.name}`}
              defaultValue={["a", "b"]}
              className="mt-5"
              stars={[
                { id: "a", name: "Mata Angin", x: 50, y: 14, size: 1.1 },
                { id: "b", name: "Bahu Kiri", x: 27, y: 32 },
                { id: "c", name: "Bahu Kanan", x: 74, y: 30 },
                { id: "d", name: "Jantung", x: 50, y: 50, size: 1.4 },
                { id: "e", name: "Lutut", x: 34, y: 74 },
                { id: "f", name: "Jejak", x: 68, y: 84 },
              ]}
              links={[["a", "b"], ["a", "c"], ["b", "d"], ["c", "d"], ["d", "e"], ["d", "f"]]}
            />
          )}
        </div>
      </div>
    </Scene>
  )
}

export { HeroScreen }
