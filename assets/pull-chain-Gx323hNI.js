var e=`import * as React from "react"

import { PullChain } from "@/components/fantasy/pull-chain"

const replies = ["Tarik talinya.", "Langkah kaki terdengar dari dapur.", "“Sebentar, Tuan!”", "Pelayan datang membawa teh.", "Ia mulai kesal. Tehnya juga."]

export default function PullChainDemo() {
  const [rings, setRings] = React.useState(0)

  return (
    <div className="grid justify-items-center gap-1 text-center">
      <PullChain label="Panggil pelayan" onClick={() => setRings((n) => Math.min(n + 1, replies.length - 1))} />
      <p className="text-muted-foreground">{replies[rings]}</p>
    </div>
  )
}
`;export{e as default};