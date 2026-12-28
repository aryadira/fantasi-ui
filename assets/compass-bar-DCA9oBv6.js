var e=`import * as React from "react"

import { CompassBar } from "@/components/fantasy/compass-bar"

export default function CompassBarDemo() {
  const [heading, setHeading] = React.useState(38)

  return (
    <div className="grid w-full justify-items-center gap-3">
      <CompassBar
        label="Arah pandang"
        heading={heading}
        onHeadingChange={setHeading}
        directions={["U", "TL", "T", "TG", "S", "BD", "B", "BL"]}
        markers={[
          { id: "desa", bearing: 12, label: "Desa Embun", glyph: "tower", tone: "verdigris" },
          { id: "naga", bearing: 41, label: "Sarang naga", glyph: "flame", tone: "vermilion" },
          { id: "harta", bearing: 76, label: "Harta karun", glyph: "gem", tone: "amethyst" },
          { id: "dermaga", bearing: 190, label: "Dermaga tua", glyph: "anchor" },
        ]}
      />
      <p className="text-center text-muted-foreground">Geser untuk menoleh.</p>
    </div>
  )
}
`;export{e as default};