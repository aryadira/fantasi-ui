var e=`import * as React from "react"

import { ChargeButton } from "@/components/fantasy/charge-button"
import { Glyph } from "@/components/fantasy/glyph"

export default function ChargeButtonDemo() {
  const [power, setPower] = React.useState<number | null>(null)

  return (
    <div className="grid justify-items-center gap-1 text-center">
      <ChargeButton label="Tahan, lalu lepas" onRelease={setPower} powerLabel={(percent) => \`Dilepas pada \${percent}%\`}>
        <Glyph name="bolt" />
      </ChargeButton>
      <p className="max-w-64 text-muted-foreground">
        {power === null
          ? "Makin lama ditahan, makin besar petirnya."
          : power < 0.4
            ? "Rambutmu berdiri. Hanya itu."
            : power < 1
              ? "Seekor domba di kejauhan terkejut."
              : "Awan di atas desa kini berlubang."}
      </p>
    </div>
  )
}
`;export{e as default};