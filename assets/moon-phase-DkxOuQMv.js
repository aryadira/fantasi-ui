var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { MoonPhase } from "@/components/fantasy/moon-phase"

const names = ["Bulan baru", "Sabit muda", "Paruh awal", "Cembung awal", "Purnama", "Cembung akhir", "Paruh akhir", "Sabit tua"]

export default function MoonPhaseDemo() {
  const [night, setNight] = React.useState(5)

  return (
    <div className="grid justify-items-center gap-4">
      <MoonPhase label="Fase bulan" value={night} max={28} cycle names={names} sound />
      <Button size="sm" variant="outline" onClick={() => setNight(night >= 28 ? 1 : Math.min(28, night + 3))}>Tidur tiga malam</Button>
    </div>
  )
}
`;export{e as default};