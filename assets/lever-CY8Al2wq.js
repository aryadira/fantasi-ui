var e=`import * as React from "react"

import { Lever } from "@/components/fantasy/lever"

export default function LeverDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Lever label="Jembatan langit" onLabel="Terbentang" offLabel="Terlipat" checked={open} onCheckedChange={setOpen} />
      <p className="max-w-48 text-muted-foreground">
        {open ? "Awan menepi. Silakan menyeberang." : "Di bawah hanya ada angin dan seekor paus yang penasaran."}
      </p>
    </div>
  )
}
`;export{e as default};