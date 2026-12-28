var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { LevelUp, LevelUpOverlay } from "@/components/fantasy/level-up"

export default function LevelUpDemo() {
  const [level, setLevel] = React.useState(12)
  const [open, setOpen] = React.useState(false)

  return (
    <div className="grid justify-items-center gap-5">
      <LevelUp level={level} label="Naik level!" />
      <div className="flex flex-wrap justify-center gap-2">
        <Button size="sm" sfx={false} onClick={() => setLevel(level + 1)}>Kalahkan slime</Button>
        <Button size="sm" variant="outline" sfx={false} onClick={() => { setLevel(level + 1); setOpen(true) }}>Rayakan sepenuh layar</Button>
      </div>
      <LevelUpOverlay open={open} onOpenChange={setOpen} level={level} label="Naik level!" closeLabel="Lanjut bertualang">
        <p className="max-w-sm text-lg">Dapat 3 poin atribut dan sepasang kaus kaki kering.</p>
      </LevelUpOverlay>
    </div>
  )
}
`;export{e as default};