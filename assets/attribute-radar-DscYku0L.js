var e=`import * as React from "react"

import { AttributeRadar } from "@/components/fantasy/attribute-radar"
import { Button } from "@/components/fantasy/button"

const names = ["Kekuatan", "Kelincahan", "Akal", "Nyali", "Pesona", "Hoki"]
const heroes = { Ksatria: [18, 9, 7, 16, 11, 6], Penyihir: [5, 10, 19, 12, 9, 13], Pencuri: [8, 19, 13, 7, 15, 17] }

export default function AttributeRadarDemo() {
  const [hero, setHero] = React.useState<keyof typeof heroes>("Ksatria")

  return (
    <div className="grid w-full justify-items-center gap-4">
      <AttributeRadar label={\`Atribut \${hero}\`} stats={names.map((label, i) => ({ label, value: heroes[hero][i] }))} />
      <div className="flex flex-wrap justify-center gap-2">
        {(Object.keys(heroes) as (keyof typeof heroes)[]).map((name) => (
          <Button key={name} size="sm" variant={name === hero ? "gilded" : "outline"} aria-pressed={name === hero} onClick={() => setHero(name)}>{name}</Button>
        ))}
      </div>
    </div>
  )
}
`;export{e as default};