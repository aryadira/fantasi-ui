var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { CoinPurse } from "@/components/fantasy/coin-purse"

export default function CoinPurseDemo() {
  const [coins, setCoins] = React.useState(124837)

  return (
    <div className="grid justify-items-center gap-5">
      <CoinPurse label="Dompet" value={coins} names={{ gold: "emas", silver: "perak", copper: "tembaga" }} sound />
      <div className="flex flex-wrap justify-center gap-2">
        <Button size="sm" sfx={false} onClick={() => setCoins(coins + 21350)}>Jual taring naga</Button>
        <Button size="sm" variant="outline" sfx={false} onClick={() => setCoins(Math.max(0, coins - 6275))}>Traktir sekedai</Button>
      </div>
    </div>
  )
}
`;export{e as default};