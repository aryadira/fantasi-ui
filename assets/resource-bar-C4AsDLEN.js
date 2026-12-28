var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { ResourceBar } from "@/components/fantasy/resource-bar"

export default function ResourceBarDemo() {
  const [health, setHealth] = React.useState(82)

  return (
    <div className="grid w-full max-w-md gap-4">
      <ResourceBar label="Darah" value={health} sound />
      <ResourceBar label="Mana" value={45} max={60} tone="mana" segments={6} />
      <ResourceBar label="Pengalaman" value={1240} max={2000} tone="xp" />
      <div className="mt-2 flex gap-3">
        <Button variant="vermilion" size="sm" sfx={false} onClick={() => setHealth((h) => Math.max(0, h - 25))}>
          Terima pukulan
        </Button>
        <Button variant="outline" size="sm" sfx={false} onClick={() => setHealth(100)}>
          Pulihkan
        </Button>
      </div>
    </div>
  )
}
`;export{e as default};