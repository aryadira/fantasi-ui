var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { CoatOfArms, randomArms, type Arms } from "@/components/fantasy/coat-of-arms"

export default function CoatOfArmsDemo() {
  const [arms, setArms] = React.useState<Arms>({ division: "chevron", primary: "lapis", secondary: "ink", charge: "tower", chargeColor: "gold" })

  return (
    <div className="grid justify-items-center gap-9">
      <CoatOfArms {...arms} label="Lambang Keluarga Pandanwangi" motto="Telat, tapi sampai" />
      <Button size="sm" onClick={() => setArms(randomArms())}>Ganti lambang</Button>
    </div>
  )
}
`;export{e as default};