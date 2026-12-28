var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { HeartRow } from "@/components/fantasy/heart-row"

export default function HeartRowDemo() {
  const [hearts, setHearts] = React.useState(3.5)

  return (
    <div className="grid justify-items-center gap-5">
      <HeartRow label="Nyawa" value={hearts} max={5} sound />
      <div className="flex gap-2">
        <Button size="sm" variant="vermilion" sfx={false} onClick={() => setHearts(Math.max(0, hearts - 0.5))}>Terluka</Button>
        <Button size="sm" variant="outline" sfx={false} onClick={() => setHearts(Math.min(5, hearts + 1))}>Makan sup</Button>
      </div>
    </div>
  )
}
`;export{e as default};