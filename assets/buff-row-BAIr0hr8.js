var e=`import * as React from "react"

import { BuffRow, type Buff } from "@/components/fantasy/buff-row"
import { Button } from "@/components/fantasy/button"

const start: Buff[] = [
  { id: "berkah", label: "Berkah Fajar", glyph: "sun", tone: "gold", description: "Pertahanan naik 10." },
  { id: "gesit", label: "Kaki Angin", glyph: "wing", duration: 40000, description: "Lari 30% lebih cepat." },
  { id: "racun", label: "Racun Laba-laba", glyph: "claw", harmful: true, duration: 18000, stacks: 3, description: "Darah berkurang tiap dua detik." },
  { id: "beku", label: "Membeku", glyph: "frost", tone: "lapis", harmful: true, duration: 9000, description: "Langkahmu berat." },
]

export default function BuffRowDemo() {
  const [round, setRound] = React.useState(0)
  const [buffs, setBuffs] = React.useState(start)

  function restart() {
    setBuffs(start)
    setRound(round + 1)
  }

  return (
    <div className="grid justify-items-center gap-4">
      <BuffRow
        key={round}
        label="Efek status"
        buffs={buffs}
        onExpire={(id) => setBuffs((list) => list.filter((buff) => buff.id !== id))}
        secondsLabel={(seconds) => \`sisa \${seconds} detik\`}
      />
      <Button size="sm" variant="outline" onClick={restart}>Ulangi kutukannya</Button>
    </div>
  )
}
`;export{e as default};