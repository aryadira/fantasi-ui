var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { LifeOrb } from "@/components/fantasy/life-orb"

export default function LifeOrbDemo() {
  const [life, setLife] = React.useState(72)
  const [mana, setMana] = React.useState(45)

  function rest() {
    setLife(100)
    setMana(100)
  }

  return (
    <div className="grid w-full grid-cols-1 justify-items-center gap-5">
      <div className="flex w-full max-w-96 justify-center gap-4">
        <LifeOrb label="Darah" value={life} sound className="min-w-0 flex-1" />
        <LifeOrb label="Mana" tone="mana" value={mana} sound className="min-w-0 flex-1" />
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button size="sm" variant="vermilion" sfx={false} onClick={() => setLife(Math.max(0, life - 18))}>Kena cakar</Button>
        <Button size="sm" variant="lapis" sfx={false} onClick={() => setMana(Math.max(0, mana - 15))}>Rapal mantra</Button>
        <Button size="sm" variant="outline" sfx={false} onClick={rest}>Istirahat</Button>
      </div>
    </div>
  )
}
`;export{e as default};