var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { Potion } from "@/components/fantasy/potion"

export default function PotionDemo() {
  const [value, setValue] = React.useState(65)

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-end gap-2 sm:gap-4">
        <Potion label="Ramuan darah" value={value} sound />
        <Potion label="Ramuan mana" value={value} tone="mana" shape="vial" />
        <Potion label="Ramuan hutan" value={value} tone="stamina" />
      </div>
      <div className="flex gap-3">
        <Button variant="outline" size="sm" sfx={false} onClick={() => setValue((v) => Math.max(0, v - 20))}>
          Minum
        </Button>
        <Button size="sm" sfx={false} onClick={() => setValue((v) => Math.min(100, v + 20))}>
          Isi ulang
        </Button>
      </div>
    </div>
  )
}
`;export{e as default};