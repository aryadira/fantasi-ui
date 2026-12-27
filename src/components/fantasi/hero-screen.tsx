import * as React from "react"

import { gleam, playFx, pop } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"
import { AttributeRadar } from "@/components/fantasi/attribute-radar"
import { Button } from "@/components/fantasi/button"
import { Constellation } from "@/components/fantasi/constellation"
import { EmberField } from "@/components/fantasi/ember-field"
import { EquipmentDoll, type Equipment } from "@/components/fantasi/equipment-doll"
import { Glyph, type GlyphName } from "@/components/fantasi/glyph"
import { MagicCircle } from "@/components/fantasi/magic-circle"
import { Portrait } from "@/components/fantasi/portrait"
import { ResourceBar } from "@/components/fantasi/resource-bar"
import { Scene } from "@/components/fantasi/scene"

type Hero = {
  id: string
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

/** A cloaked wanderer, tinted by the hero's pigment. */
function Wanderer({ hero }: { hero: Hero }) {
  const cloth = `var(--${hero.tone})`
  const dark = `color-mix(in oklab, ${cloth} 55%, #0c1020)`
  return (
    <svg key={hero.id} role="img" aria-label={hero.name} viewBox="0 0 240 380" className="relative h-full animate-fantasi-arrive overflow-visible drop-shadow-[0_18px_16px_rgb(0_0_0/0.5)] motion-reduce:animate-none">
      <ellipse cx="120" cy="366" rx="84" ry="10" fill="#000" opacity="0.35" />
      <path d="M104 262h14l-2 92-24 6 2-10ZM124 262h16l8 88 4 10-26-6Z" fill="#23283b" stroke="#0c1020" strokeWidth="2" />
      <path d="M94 330l22 2-1 26-28 4c0-10 6-14 8-20ZM126 332l22-2 2 12c2 8 8 10 8 20l-30-4Z" fill="var(--wood)" stroke="#0c1020" strokeWidth="2" />
      <path d="M86 128C54 170 34 246 22 324c26-16 46-10 62-26 18 14 52 16 74 0 16 16 36 10 62 24C206 244 188 170 156 128Z" fill={dark} stroke="#0c1020" strokeWidth="2" strokeLinejoin="round" className="origin-top animate-fantasi-sway motion-reduce:animate-none" style={{ transformBox: "fill-box" }} />
      <path d="M88 132c-4 44-6 90-4 134 24 12 50 12 74 0 2-44 0-90-4-134Z" fill="var(--vellum)" stroke="#0c1020" strokeWidth="2" />
      <path d="M121 132h33c4 44 6 90 4 134-12 6-24 9-37 9Z" fill="#000" opacity="0.14" />
      <path d="M86 214h70v14H86Z" fill="var(--wood)" stroke="#0c1020" strokeWidth="2" />
      <path d="M121 210l12 11-12 11-12-11Z" fill="var(--gold)" stroke="#0c1020" strokeWidth="2" />
      <path d="M92 138c-20 8-30 40-32 78l16 6c4-30 12-50 22-62ZM150 138c20 8 32 38 34 74l-16 8c-4-30-12-48-22-60Z" fill={cloth} stroke="#0c1020" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="68" cy="226" r="9" fill="#e9c3a0" stroke="#0c1020" strokeWidth="2" />
      <circle cx="176" cy="222" r="9" fill="#e9c3a0" stroke="#0c1020" strokeWidth="2" />
      <path d="M121 116c-28 0-46 14-52 34 20 14 84 14 104 0-6-20-24-34-52-34Z" fill={cloth} stroke="#0c1020" strokeWidth="2" strokeLinejoin="round" />
      <path d="M121 116c28 0 46 14 52 34-10 7-30 10-52 10Z" fill="#000" opacity="0.18" />
      <path d="M121 22c-34 0-50 30-46 64 2 22 20 40 46 40s44-18 46-40c4-34-12-64-46-64Z" fill={cloth} stroke="#0c1020" strokeWidth="2" />
      <path d="M121 46c-22 0-30 18-28 40 2 18 12 30 28 30s26-12 28-30c2-22-6-40-28-40Z" fill="#0f1424" />
      <path d="M121 58c-14 0-20 12-19 28s8 26 19 26 18-10 19-26-5-28-19-28Z" fill="#e9c3a0" />
      <path d="M102 78c4-16 14-22 20-22s18 6 18 24c-8-2-12-8-14-14-4 8-14 12-24 12Z" fill={dark} />
      <path d="M110 88c3-3 7-3 9 0M125 88c2-3 6-3 9 0M117 103c3 2 6 2 9 0" fill="none" stroke="#0c1020" strokeWidth="2" strokeLinecap="round" />
      <path d="M121 142l11 13-11 13-11-13Z" fill="var(--gold)" stroke="#0c1020" strokeWidth="2" />
      <path d="M78 58c4-18 18-30 36-32-16 10-24 24-26 44Z" fill="#fff" opacity="0.28" />
      <g style={{ color: "var(--metal)" }}>
        <Glyph name={hero.glyph} x="148" y="172" width="64" height="64" />
      </g>
    </svg>
  )
}

/** Character screen: switch heroes, read stats, change gear, light the stars. */
function HeroScreen({ className, ...props }: Omit<React.ComponentProps<"div">, "children">) {
  const [id, setId] = React.useState("kirana")
  const [page, setPage] = React.useState<(typeof pages)[number][0]>("stats")
  const [levels, setLevels] = React.useState<Record<string, number>>({})
  const [worn, setWorn] = React.useState(equipment)
  const stage = React.useRef<HTMLDivElement>(null)
  const hero = heroes.find((entry) => entry.id === id)!
  const level = hero.level + (levels[id] ?? 0)

  function train() {
    setLevels({ ...levels, [id]: (levels[id] ?? 0) + 1 })
    playSfx("complete", stage.current)
    playFx("burst", stage.current, { color: hero.tone })
    pop(stage.current, 0.05)
  }

  return (
    <Scene place="peaks" onPointerMove={gleam} data-slot="fantasi-hero-screen" className={cn("min-h-[44rem]", className)} {...props}>
      <div className="absolute inset-0 bg-[color-mix(in_oklab,var(--background)_55%,transparent)]" />
      <EmberField className="absolute inset-0" density={0.7} />
      <div className="relative grid gap-6 p-5 @4xl:grid-cols-[12rem_minmax(0,1fr)_23rem] @4xl:p-8">
        <div role="group" aria-label="Pilih karakter" className="flex flex-wrap justify-center gap-3 @4xl:col-span-3">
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
                "group relative cursor-pointer rounded-md px-3 py-2 text-left text-lg outline-none transition-[translate,color] duration-200 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                page === value ? "font-bold text-metal-ink @4xl:translate-x-2" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span aria-hidden className={cn("realm-pip absolute top-1/2 hidden size-4 -translate-y-1/2 bg-gold transition-[scale] duration-200 @4xl:-left-6 @4xl:block", page === value ? "scale-100" : "scale-40 opacity-60")} />
              {label}
            </button>
          ))}
        </div>

        <div ref={stage} className="relative mx-auto grid h-80 w-full max-w-md place-items-center @4xl:h-[30rem]">
          <MagicCircle aria-hidden className="absolute -bottom-32 size-80 opacity-60 [transform:perspective(600px)_rotateX(62deg)]" />
          <Wanderer hero={hero} />
        </div>

        <div key={`${id}${page}`} className="mx-auto w-full max-w-md animate-fantasi-arrive motion-reduce:animate-none">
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
