var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { PathSteps, type PathStep } from "@/components/fantasy/path-steps"

const steps: PathStep[] = [
  { label: "Desa", description: "Beli bekal", glyph: "bread" },
  { label: "Hutan", description: "Jangan ikuti cahaya", glyph: "leaf" },
  { label: "Jembatan", description: "Bayar trolnya", glyph: "coin" },
  { label: "Gua", description: "Bawa obor", glyph: "torch" },
  { label: "Puncak", description: "Temui naganya", glyph: "wing" },
]

export default function PathStepsDemo() {
  const [step, setStep] = React.useState(2)

  return (
    <div className="grid w-full gap-6">
      <PathSteps label="Perjalanan ke puncak" steps={steps} value={step} onValueChange={setStep} />
      <div className="flex justify-center gap-3">
        <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>Mundur</Button>
        <Button disabled={step === steps.length - 1} onClick={() => setStep(step + 1)}>Lanjut jalan</Button>
      </div>
    </div>
  )
}
`;export{e as default};