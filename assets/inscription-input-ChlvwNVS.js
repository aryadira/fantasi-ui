var e=`import * as React from "react"

import { InscriptionInput } from "@/components/fantasy/inscription-input"

export default function InscriptionInputDemo() {
  const [password, setPassword] = React.useState("teman")

  return (
    <div className="grid w-full max-w-sm gap-6">
      <InscriptionInput
        label="Nama pahlawan"
        placeholder="Sari dari Lembah Kabut"
        hint="Nama ini akan terukir di batu nisanmu."
      />
      <InscriptionInput
        label="Kata sandi gerbang"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        error={password === "mellon" ? undefined : "Gerbang tidak bergeming. Coba bahasa peri."}
      />
    </div>
  )
}
`;export{e as default};