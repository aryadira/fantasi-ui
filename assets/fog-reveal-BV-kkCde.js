var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { FogReveal } from "@/components/fantasy/fog-reveal"
import { Frame, FrameDescription, FrameTitle } from "@/components/fantasy/frame"

export default function FogRevealDemo() {
  const [round, setRound] = React.useState(0)

  return (
    <div className="grid w-full max-w-sm justify-items-center gap-6">
      <FogReveal key={round} revealLabel="Singkirkan kabut">
        <Frame>
          <FrameTitle>Danau Tanpa Dasar</FrameTitle>
          <FrameDescription>Baru saja kamu temukan</FrameDescription>
          <p className="mt-4">Airnya memantulkan langit yang bukan langit hari ini. Sesuatu di bawah sana melambai.</p>
        </Frame>
      </FogReveal>
      <Button size="sm" variant="ghost" onClick={() => setRound(round + 1)}>Panggil kabut lagi</Button>
    </div>
  )
}
`;export{e as default};