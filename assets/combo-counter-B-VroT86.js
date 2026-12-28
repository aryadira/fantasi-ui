var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { ComboCounter } from "@/components/fantasy/combo-counter"

const ranks = [
  { from: 1, name: "lumayan" },
  { from: 5, name: "ganas" },
  { from: 10, name: "buas" },
  { from: 20, name: "melegenda" },
]

export default function ComboCounterDemo() {
  const [count, setCount] = React.useState(0)

  return (
    <div className="grid justify-items-center gap-4">
      <ComboCounter count={count} onBreak={() => setCount(0)} hitsLabel="pukulan" ranks={ranks} sound />
      <Button variant="vermilion" sfx={false} onClick={() => setCount(count + 1)}>Pukul cepat</Button>
    </div>
  )
}
`;export{e as default};