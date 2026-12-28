var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { Candle } from "@/components/fantasy/candle"

export default function CandleDemo() {
  const [wax, setWax] = React.useState(80)

  return (
    <div className="grid justify-items-center gap-4 pt-6">
      <div className="flex items-end gap-6">
        <Candle label="Sisa malam" value={wax} sound />
        <Candle label="Lilin doa" duration={60000} className="w-18" />
      </div>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setWax(Math.max(0, wax - 20))}>Baca satu bab</Button>
        <Button size="sm" onClick={() => setWax(100)}>Lilin baru</Button>
      </div>
    </div>
  )
}
`;export{e as default};