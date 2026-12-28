var e=`import * as React from "react"

import { Glyph } from "@/components/fantasy/glyph"
import { Inventory, type InventorySlots } from "@/components/fantasy/inventory"

const initialSlots: InventorySlots = [
  { id: "sword", name: "Taring Senja", type: "Pedang", icon: <Glyph name="sword" />, rarity: "legendary", rarityLabel: "Legendaris", stats: [{ label: "Serangan", value: "42–58" }], description: "Terasa hangat menjelang malam." },
  { id: "shield", name: "Perisai Lumut", type: "Perisai", icon: <Glyph name="shield" />, rarity: "uncommon", rarityLabel: "Tak lazim", stats: [{ label: "Pertahanan", value: "18" }] },
  null,
  { id: "potion", name: "Ramuan Darah", type: "Ramuan", icon: <Glyph name="potion" />, rarity: "common", rarityLabel: "Biasa", quantity: 7, description: "Rasanya seperti ceri dan logam." },
  null,
  null,
  { id: "gem", name: "Mata Kucing", type: "Permata", icon: <Glyph name="gem" />, rarity: "epic", rarityLabel: "Epik", quantity: 2 },
  null,
  { id: "key", name: "Kunci Berkarat", type: "Barang misi", icon: <Glyph name="key" />, rarity: "rare", rarityLabel: "Langka", description: "Pintunya belum ketemu." },
  { id: "map", name: "Peta Robek", type: "Barang misi", icon: <Glyph name="map" />, rarity: "common", rarityLabel: "Biasa" },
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
          item ? \`Slot \${index}: \${item.name}\` : \`Slot \${index}: kosong\`,
        pickedUp: (item) => \`\${item.name} diangkat. Pilih slot tujuan.\`,
        moved: (item, index) => \`\${item.name} dipindah ke slot \${index}.\`,
        cancelled: "Batal memindahkan.",
      }}
    />
  )
}
`;export{e as default};