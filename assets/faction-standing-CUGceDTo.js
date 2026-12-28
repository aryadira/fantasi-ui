var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { FactionStanding } from "@/components/fantasy/faction-standing"

export default function FactionStandingDemo() {
  const [value, setValue] = React.useState(45)

  return (
    <div className="grid w-full max-w-sm justify-items-center gap-5">
      <FactionStanding
        name="Serikat Pencuri Sopan"
        value={value}
        emblem="key"
        ranks={["Dibenci", "Dicurigai", "Netral", "Disukai", "Dihormati"]}
        description="Mereka selalu mengetuk pintu dulu."
      />
      <div className="flex flex-wrap justify-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setValue(Math.max(value - 35, -100))}>Laporkan ke penjaga</Button>
        <Button size="sm" onClick={() => setValue(Math.min(value + 35, 100))}>Traktir minum</Button>
      </div>
    </div>
  )
}
`;export{e as default};