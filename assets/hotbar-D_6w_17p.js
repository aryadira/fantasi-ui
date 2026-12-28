var e=`import * as React from "react"

import { Hotbar } from "@/components/fantasy/hotbar"

export default function HotbarDemo() {
  const [potions, setPotions] = React.useState(3)

  return (
    <div className="grid justify-items-center gap-3">
      <Hotbar
        label="Bilah aksi"
        onUse={(id) => id === "ramuan" && setPotions(potions - 1)}
        slots={[
          { id: "tebas", label: "Tebas", glyph: "sword", tone: "vermilion", cooldown: 1500 },
          { id: "beku", label: "Napas Beku", glyph: "frost", tone: "lapis", cooldown: 6000 },
          { id: "meteor", label: "Hujan Bintang", glyph: "star", tone: "amethyst", cooldown: 12000, ultimate: true },
          { id: "ramuan", label: "Ramuan", glyph: "potion", tone: "verdigris", cooldown: 2000, quantity: potions },
          null,
        ]}
      />
      <p className="text-center text-muted-foreground">Klik atau tekan angka di keyboard.</p>
    </div>
  )
}
`;export{e as default};