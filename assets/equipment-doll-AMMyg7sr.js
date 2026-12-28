var e=`import * as React from "react"

import { EquipmentDoll, type Equipment, type EquipmentSlot } from "@/components/fantasy/equipment-doll"
import { Glyph } from "@/components/fantasy/glyph"

const wardrobe: Equipment = {
  head: { name: "Mahkota Fajar", icon: <Glyph name="crown" />, rarity: "legendary" },
  weapon: { name: "Taring Senja", icon: <Glyph name="sword" />, rarity: "legendary" },
  ring: { name: "Cincin Pudar", icon: <Glyph name="ring" />, rarity: "rare" },
  relic: { name: "Mata Kucing", icon: <Glyph name="gem" />, rarity: "epic" },
  cloak: { name: "Jubah Gagak", icon: <Glyph name="wing" />, rarity: "epic" },
  body: { name: "Zirah Sungai", icon: <Glyph name="armor" />, rarity: "rare" },
  shield: { name: "Perisai Lumut", icon: <Glyph name="shield" />, rarity: "uncommon" },
  feet: { name: "Sepatu Kurir", icon: <Glyph name="boots" />, rarity: "common" },
}

export default function EquipmentDollDemo() {
  const [worn, setWorn] = React.useState<Equipment>({ ...wardrobe, shield: null })

  function toggle(slot: EquipmentSlot) {
    setWorn({ ...worn, [slot]: worn[slot] ? null : wardrobe[slot] })
  }

  return (
    <div className="grid w-full max-w-md gap-5 text-center">
      <EquipmentDoll
        label="Perlengkapan"
        equipment={worn}
        onValueChange={toggle}
        labels={{ head: "Kepala", weapon: "Senjata", ring: "Cincin", relic: "Jimat", cloak: "Jubah", body: "Badan", shield: "Perisai", feet: "Kaki", empty: "kosong" }}
      />
      <p className="text-muted-foreground">Klik slot untuk memakai atau melepas.</p>
    </div>
  )
}
`;export{e as default};