var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { TurnOrder, type TurnUnit } from "@/components/fantasy/turn-order"

const units: TurnUnit[] = [
  { id: "sari", name: "Sari", glyph: "bow" },
  { id: "naga", name: "Naga Tua", glyph: "flame", side: "foe" },
  { id: "bram", name: "Bram", glyph: "hammer" },
  { id: "tulang", name: "Tengkorak", glyph: "skull", side: "foe" },
  { id: "oto", name: "Biarawan Oto", glyph: "staff" },
]

export default function TurnOrderDemo() {
  const [turn, setTurn] = React.useState(0)

  return (
    <div className="grid w-full max-w-sm gap-4">
      <TurnOrder label="Urutan giliran" activeLabel="sedang bergerak" units={units} active={units[turn].id} sound />
      <Button size="sm" variant="outline" className="justify-self-center" sfx={false} onClick={() => setTurn((turn + 1) % units.length)}>
        Akhiri giliran
      </Button>
    </div>
  )
}
`;export{e as default};