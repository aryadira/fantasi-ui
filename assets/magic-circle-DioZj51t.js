var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { MagicCircle } from "@/components/fantasy/magic-circle"

export default function MagicCircleDemo() {
  const [value, setValue] = React.useState(60)

  return (
    <div className="flex flex-wrap items-center justify-center gap-10">
      <div className="grid justify-items-center gap-5">
        <MagicCircle label="Mantra terkumpul" value={value} tone="gold" />
        <Button size="sm" onClick={() => setValue(value >= 100 ? 0 : value + 20)}>
          {value >= 100 ? "Ulangi ritual" : "Salurkan mana"}
        </Button>
      </div>
      <MagicCircle label="Memanggil naga" tone="amethyst" points={7} className="size-36" />
    </div>
  )
}
`;export{e as default};