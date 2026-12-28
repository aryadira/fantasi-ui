var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { MiniMap } from "@/components/fantasy/mini-map"

export default function MiniMapDemo() {
  const [heading, setHeading] = React.useState(20)

  return (
    <div className="grid justify-items-center gap-5">
      <MiniMap
        label="Peta sekitar. Klik untuk memberi tanda."
        north="U"
        heading={heading}
        blips={[
          { id: "goblin", x: 0.45, y: -0.5, label: "Goblin di timur laut" },
          { id: "friend", x: -0.4, y: 0.2, tone: "lapis", label: "Teman di barat" },
          { id: "chest", x: 0.2, y: 0.6, tone: "gold", label: "Peti di selatan" },
        ]}
      />
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setHeading(heading - 45)}>Belok kiri</Button>
        <Button size="sm" variant="outline" onClick={() => setHeading(heading + 45)}>Belok kanan</Button>
      </div>
    </div>
  )
}
`;export{e as default};