var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { KeyLock } from "@/components/fantasy/key-lock"

export default function KeyLockDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="grid w-full max-w-md justify-items-center gap-5">
      <KeyLock label="Geser untuk membuka peti" unlockedLabel="Peti terbuka" unlocked={open} onUnlock={() => setOpen(true)} />
      <Button variant="ghost" size="sm" disabled={!open} sfx="lock" onClick={() => setOpen(false)}>
        Kunci lagi
      </Button>
    </div>
  )
}
`;export{e as default};