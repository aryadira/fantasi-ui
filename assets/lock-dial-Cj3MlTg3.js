var e=`import * as React from "react"

import { LockDial } from "@/components/fantasy/lock-dial"

export default function LockDialDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="grid justify-items-center gap-4 text-center">
      <LockDial
        label="Gembok gudang anggur"
        combination="1307"
        defaultValue="1304"
        onUnlock={() => setOpen(true)}
        wheelLabel={(index) => \`Roda \${index}\`}
        openLabel="Terbuka"
        closedLabel="Terkunci"
      />
      <p className="text-muted-foreground">{open ? "Klik. Anggurnya milikmu." : "Petunjuk: tahun berdirinya kedai, 1307."}</p>
    </div>
  )
}
`;export{e as default};