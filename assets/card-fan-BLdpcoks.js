var e=`import * as React from "react"

import { CardFan, type FanCard } from "@/components/fantasy/card-fan"

const hand: FanCard[] = [
  { id: "api", name: "Bola Api", glyph: "flame", cost: 3, tone: "vermilion", stars: 4, description: "8 luka ke satu musuh" },
  { id: "perisai", name: "Perisai", glyph: "shield", cost: 1, tone: "metal", stars: 2, description: "Tahan 5 luka" },
  { id: "petir", name: "Petir", glyph: "bolt", cost: 5, tone: "gold", stars: 5, description: "Kena semua musuh" },
  { id: "embun", name: "Embun", glyph: "leaf", cost: 2, tone: "verdigris", stars: 3, description: "Pulih 6 darah" },
  { id: "bulan", name: "Bulan", glyph: "moon", cost: 9, tone: "amethyst", stars: 5, description: "Mana kurang", disabled: true },
]

export default function CardFanDemo() {
  const [status, setStatus] = React.useState("Pilih kartu, lalu tekan lagi untuk memainkannya.")

  return (
    <div className="w-full">
      <CardFan
        label="Kartu di tangan"
        cards={hand}
        className="mx-auto max-w-xl"
        onPlay={(id) => setStatus(\`\${hand.find((card) => card.id === id)!.name} dimainkan.\`)}
      />
      <p role="status" className="text-center text-muted-foreground">{status}</p>
    </div>
  )
}
`;export{e as default};