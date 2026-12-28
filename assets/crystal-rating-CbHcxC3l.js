var e=`import * as React from "react"

import { CrystalRating } from "@/components/fantasy/crystal-rating"

const verdicts = ["Belum dinilai", "Kasurnya berisi jerami basah", "Ada tikus, tapi sopan", "Supnya lumayan", "Pemiliknya penyihir baik", "Aku menolak pulang"]

export default function CrystalRatingDemo() {
  const [value, setValue] = React.useState(3)

  return (
    <div className="grid justify-items-center gap-3 text-center">
      <p className="font-display text-2xl font-semibold">Penginapan Tiga Obor</p>
      <CrystalRating label="Nilai penginapan" value={value} onValueChange={setValue} valueLabel={(v, max) => \`\${v} dari \${max}\`} />
      <p className="text-muted-foreground">{verdicts[value]}</p>
    </div>
  )
}
`;export{e as default};