var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { LootDrop, type Loot } from "@/components/fantasy/loot-drop"

const loot: Loot[] = [
  { id: "roti", name: "Roti keras", glyph: "bread", quantity: 2 },
  { id: "kunci", name: "Kunci ruang bawah", glyph: "key", rarity: "rare" },
  { id: "mahkota", name: "Mahkota Raja Kabut", glyph: "crown", rarity: "legendary" },
]

export default function LootDropDemo() {
  const [round, setRound] = React.useState(0)

  return (
    <div className="grid w-full justify-items-center gap-4">
      <LootDrop key={round} label="Jarahan" items={loot} takeLabel={(name) => \`Ambil \${name}\`} />
      <Button size="sm" variant="outline" sfx={false} onClick={() => setRound(round + 1)}>Buka peti lagi</Button>
    </div>
  )
}
`;export{e as default};