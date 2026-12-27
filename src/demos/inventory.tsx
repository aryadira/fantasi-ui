import * as React from "react"
import { FlaskConical, Gem, KeyRound, ScrollText, Shield, Sword } from "lucide-react"

import { Inventory, type InventorySlots } from "@/components/fantasi/inventory"

const initialSlots: InventorySlots = [
  { id: "sword", name: "Taring Senja", type: "Pedang", icon: <Sword />, rarity: "legendary", rarityLabel: "Legendaris", stats: [{ label: "Serangan", value: "42–58" }], description: "Terasa hangat menjelang malam." },
  { id: "shield", name: "Perisai Lumut", type: "Perisai", icon: <Shield />, rarity: "uncommon", rarityLabel: "Tak lazim", stats: [{ label: "Pertahanan", value: "18" }] },
  null,
  { id: "potion", name: "Ramuan Darah", type: "Ramuan", icon: <FlaskConical />, rarity: "common", rarityLabel: "Biasa", quantity: 7, description: "Rasanya seperti ceri dan logam." },
  null,
  null,
  { id: "gem", name: "Mata Kucing", type: "Permata", icon: <Gem />, rarity: "epic", rarityLabel: "Epik", quantity: 2 },
  null,
  { id: "key", name: "Kunci Berkarat", type: "Barang misi", icon: <KeyRound />, rarity: "rare", rarityLabel: "Langka", description: "Pintunya belum ketemu." },
  { id: "map", name: "Peta Robek", type: "Barang misi", icon: <ScrollText />, rarity: "common", rarityLabel: "Biasa" },
]

export default function InventoryDemo() {
  const [slots, setSlots] = React.useState(initialSlots)

  return (
    <Inventory
      label="Tas"
      slots={slots}
      onSlotsChange={setSlots}
      className="max-w-sm"
      messages={{
        slot: (index, item) =>
          item ? `Slot ${index}: ${item.name}` : `Slot ${index}: kosong`,
        pickedUp: (item) => `${item.name} diangkat. Pilih slot tujuan.`,
        moved: (item, index) => `${item.name} dipindah ke slot ${index}.`,
        cancelled: "Batal memindahkan.",
      }}
    />
  )
}
