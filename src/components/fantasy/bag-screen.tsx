import * as React from "react"

import { art } from "@/lib/fantasy-art"
import { gleam } from "@/lib/fantasy-fx"
import { cn } from "@/lib/utils"
import { Button } from "@/components/fantasy/button"
import { CoinPurse } from "@/components/fantasy/coin-purse"
import { Glyph, type GlyphName } from "@/components/fantasy/glyph"
import { Inventory, type InventoryItem } from "@/components/fantasy/inventory"
import { ItemCard } from "@/components/fantasy/item-card"
import type { Rarity } from "@/components/fantasy/rarity-badge"
import { Scene } from "@/components/fantasy/scene"

const rarityLabels: Record<Rarity, string> = { common: "Biasa", uncommon: "Tak lazim", rare: "Langka", epic: "Epik", legendary: "Legendaris" }

const item = (id: string, glyph: GlyphName, name: string, rarity: Rarity, type: string, description: string, extra: Partial<InventoryItem> = {}): InventoryItem => ({
  id, name, rarity, type, description, rarityLabel: rarityLabels[rarity], icon: <Glyph name={glyph} />, ...extra,
})

const shelves: { id: string; label: string; glyph: GlyphName; items: InventoryItem[] }[] = [
  {
    id: "weapon", label: "Senjata", glyph: "sword",
    items: [
      item("s1", "sword", "Taring Senja", "legendary", "Pedang", "Terasa hangat menjelang malam.", { stats: [{ label: "Serangan", value: "608" }, { label: "Kritikal", value: "+33%" }] }),
      item("s2", "bow", "Busur Angin Timur", "legendary", "Busur", "Talinya bersenandung sebelum hujan.", { stats: [{ label: "Serangan", value: "565" }, { label: "Kecepatan", value: "+18%" }] }),
      item("s3", "staff", "Tongkat Danau Beku", "epic", "Tongkat", "Jangan ditinggal di dalam teh.", { stats: [{ label: "Sihir", value: "510" }] }),
      item("s4", "axe", "Kapak Lembah Bara", "epic", "Kapak", "Sudah tiga kali ganti gagang.", { stats: [{ label: "Serangan", value: "489" }] }),
      item("s5", "hammer", "Palu Lonceng", "rare", "Palu", "Berdentang tiap kali meleset.", { stats: [{ label: "Serangan", value: "401" }] }),
      item("s6", "dagger", "Belati Dapur", "uncommon", "Belati", "Bagus untuk roti dan goblin.", { stats: [{ label: "Serangan", value: "185" }] }),
      item("s7", "shield", "Tutup Panci", "common", "Perisai", "Masih bau sup.", { stats: [{ label: "Pertahanan", value: "12" }] }),
    ],
  },
  {
    id: "relic", label: "Jimat", glyph: "ring",
    items: [
      item("r1", "crown", "Mahkota Fajar", "legendary", "Kepala", "Hanya berat kalau berbohong."),
      item("r2", "feather", "Bulu Burung Api", "legendary", "Sayap", "Tidak pernah benar-benar padam."),
      item("r3", "hourglass", "Jam Pasir Malas", "epic", "Waktu", "Selalu terlambat lima menit."),
      item("r4", "ring", "Cincin Pudar", "rare", "Jari", "Jangan dipakai saat purnama."),
    ],
  },
  {
    id: "food", label: "Bekal", glyph: "bread",
    items: [
      item("f1", "potion", "Ramuan Fajar", "epic", "Ramuan", "Memulihkan separuh darah. Rasa ceri.", { quantity: 12 }),
      item("f2", "mushroom", "Sup Jamur Gunung", "rare", "Masakan", "Resep nenek, dosis penyihir.", { quantity: 8 }),
      item("f3", "bread", "Roti Perjalanan", "common", "Masakan", "Tahan seratus tahun. Rasanya juga.", { quantity: 99 }),
    ],
  },
  {
    id: "ore", label: "Bahan", glyph: "gem",
    items: [
      item("o1", "gem", "Inti Batu Lonceng", "legendary", "Permata", "Berdenting kalau dikocok.", { quantity: 2 }),
      item("o2", "claw", "Cakar Wyvern", "rare", "Bahan", "Tajam. Simpan menghadap keluar.", { quantity: 17 }),
      item("o3", "leaf", "Daun Bisik", "uncommon", "Bahan", "Isinya gosip hutan.", { quantity: 64 }),
      item("o4", "bone", "Tulang Tua", "common", "Bahan", "Pemiliknya sudah merelakan.", { quantity: 31 }),
    ],
  },
]

/** Bag with category tabs, a picker grid and a detail card. */
function BagScreen({ className, ...props }: Omit<React.ComponentProps<"div">, "children">) {
  const [shelfId, setShelfId] = React.useState("weapon")
  const [selected, setSelected] = React.useState(0)
  const [equipped, setEquipped] = React.useState("s1")
  const shelf = shelves.find(({ id }) => id === shelfId)!
  const current = shelf.items[selected]
  const slots = Array.from({ length: Math.max(18, shelf.items.length) }, (_, i) => shelf.items[i] ?? null)

  return (
    <Scene image={art("tent")} onPointerMove={gleam} data-slot="fantasy-bag-screen" className={cn("min-h-[42rem]", className)} {...props}>
      <div className="absolute inset-0 bg-[color-mix(in_oklab,var(--background)_62%,transparent)]" />
      <div className="relative p-5 @4xl:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="flex items-center gap-3 font-display text-3xl font-bold">
            <Glyph name="bag" className="size-9 text-metal" /> Tas
          </h2>
          <div role="group" aria-label="Jenis barang" className="flex gap-2">
            {shelves.map(({ id, label, glyph }) => (
              <Button
                key={id}
                size="icon"
                variant={id === shelfId ? "gilded" : "outline"}
                aria-label={label}
                aria-pressed={id === shelfId}
                title={label}
                sfx="page"
                className="[--notch:20px]"
                onClick={() => {
                  setShelfId(id)
                  setSelected(0)
                }}
              >
                <Glyph name={glyph} />
              </Button>
            ))}
          </div>
          <CoinPurse label="Dompet" value={248317} names={{ gold: "emas", silver: "perak", copper: "tembaga" }} />
        </div>

        <div className="grid items-start gap-8 @4xl:grid-cols-[minmax(0,1fr)_18rem]">
          <div>
            <h3 className="mb-3 text-lg font-bold text-metal-ink">
              {shelf.label} <span className="font-normal tabular-nums text-muted-foreground">{shelf.items.length} / 120</span>
            </h3>
            <Inventory
              key={shelfId}
              label={shelf.label}
              slots={slots}
              onSlotsChange={() => {}}
              columns={6}
              selected={selected}
              onSelect={setSelected}
              messages={{ slot: (index, entry) => (entry ? `${entry.name}, ${entry.rarityLabel}` : `Slot ${index} kosong`) }}
            />
          </div>
          <div className="grid justify-items-center gap-5">
            <ItemCard key={current.id} {...current} className="animate-fantasy-arrive motion-reduce:animate-none">
              {current.description}
            </ItemCard>
            <Button seal={<Glyph name={equipped === current.id ? "star" : shelf.glyph} />} fx="burst" sfx="ready" disabled={equipped === current.id} onClick={() => setEquipped(current.id)}>
              {equipped === current.id ? "Sedang dipakai" : "Pakai"}
            </Button>
          </div>
        </div>
      </div>
    </Scene>
  )
}

export { BagScreen }
