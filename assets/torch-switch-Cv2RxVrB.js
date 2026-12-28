var e=`import * as React from "react"

import { TorchSwitch } from "@/components/fantasy/torch-switch"

export default function TorchSwitchDemo() {
  const [lit, setLit] = React.useState(true)

  return (
    <label className="flex items-center gap-4 text-xl font-semibold">
      <TorchSwitch checked={lit} onCheckedChange={setLit} />
      {lit ? "Obor menyala" : "Obor padam"}
    </label>
  )
}
`;export{e as default};