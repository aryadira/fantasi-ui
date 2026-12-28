var e=`import * as React from "react"

import { RuneCode } from "@/components/fantasy/rune-code"

const messages = {
  idle: "Coba 123456. Gagaknya kurang kreatif.",
  error: "Batu-batu itu menggerutu. Bukan itu kodenya.",
  success: "Gerbang bergeser terbuka.",
}

export default function RuneCodeDemo() {
  const [status, setStatus] = React.useState<keyof typeof messages>("idle")

  return (
    <RuneCode
      label="Kode dari burung gagak"
      defaultValue="12"
      status={status}
      message={messages[status]}
      onValueChange={() => setStatus("idle")}
      onComplete={(code) => setStatus(code === "123456" ? "success" : "error")}
    />
  )
}
`;export{e as default};