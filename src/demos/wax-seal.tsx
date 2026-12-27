import * as React from "react"

import { Button } from "@/components/fantasi/button"
import { WaxSeal } from "@/components/fantasi/wax-seal"

export default function WaxSealDemo() {
  const [sealed, setSealed] = React.useState(false)

  return (
    <div className="flex flex-col items-center gap-3">
      <WaxSeal
        glyph="N"
        label="Tekan dan tahan untuk menyegel"
        sealedLabel="Perjanjian disegel"
        sealed={sealed}
        onSeal={() => setSealed(true)}
      />
      <Button variant="ghost" size="sm" disabled={!sealed} onClick={() => setSealed(false)}>
        Kikis lilinnya
      </Button>
    </div>
  )
}
