var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { InkReveal } from "@/components/fantasy/ink-reveal"

export default function InkRevealDemo() {
  const [round, setRound] = React.useState(0)

  return (
    <div className="grid w-full max-w-md justify-items-center gap-5">
      <InkReveal key={round} tone="lapis">
        <div className="bg-vellum bg-(image:--realm-grain) p-8 text-ink">
          <p className="font-display text-2xl font-semibold leading-tight">Surat dari Menara</p>
          <p className="mt-3">
            Kalau surat ini sampai, berarti gagaknya masih setia. Datanglah sebelum bulan penuh, dan
            jangan percaya pada penjaga yang tersenyum.
          </p>
        </div>
      </InkReveal>
      <Button size="sm" variant="outline" onClick={() => setRound(round + 1)}>Tumpahkan lagi</Button>
    </div>
  )
}
`;export{e as default};