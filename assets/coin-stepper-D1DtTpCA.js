var e=`import * as React from "react"

import { CoinStepper } from "@/components/fantasy/coin-stepper"

export default function CoinStepperDemo() {
  const [offer, setOffer] = React.useState(5)

  return (
    <div className="grid justify-items-center gap-4 text-center">
      <CoinStepper
        label="Tawaran untuk kuda"
        value={offer}
        onValueChange={setOffer}
        max={12}
        decreaseLabel="Ambil satu koin"
        increaseLabel="Tambah satu koin"
      />
      <p className="text-muted-foreground">
        {offer < 4 ? "Kudanya mendengus." : offer < 9 ? "Penjual mengusap dagunya." : "Penjual sudah memasang pelana."}
      </p>
    </div>
  )
}
`;export{e as default};