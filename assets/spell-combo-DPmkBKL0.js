var e=`import * as React from "react"

import { SpellCombo } from "@/components/fantasy/spell-combo"

export default function SpellComboDemo() {
  const [casts, setCasts] = React.useState(0)

  return (
    <SpellCombo
      label="Panggil hujan"
      sequence={["up", "up", "right", "down", "left"]}
      directionLabels={{ up: "Atas", right: "Kanan", down: "Bawah", left: "Kiri" }}
      successLabel="Mantra dirapal"
      failLabel="Mantranya buyar"
      onCast={() => setCasts(casts + 1)}
    >
      <p className="text-muted-foreground">{casts === 0 ? "Klik panahnya, lalu pakai tombol arah." : \`Hujan turun \${casts} kali. Petani berterima kasih.\`}</p>
    </SpellCombo>
  )
}
`;export{e as default};