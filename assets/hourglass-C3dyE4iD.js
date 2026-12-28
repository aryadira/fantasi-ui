var e=`import * as React from "react"

import { Hourglass } from "@/components/fantasy/hourglass"

export default function HourglassDemo() {
  const [done, setDone] = React.useState(false)

  return (
    <div className="flex items-center gap-6">
      <Hourglass
        label="Sisa waktu"
        turnLabel="Balik jam pasir"
        duration={20000}
        onDone={() => setDone(true)}
        onTurn={() => setDone(false)}
      />
      <p className="max-w-44 text-lg leading-snug">
        {done ? "Waktu habis. Gerbangnya sudah tertutup." : "Klik jam pasirnya untuk membalik waktu."}
      </p>
    </div>
  )
}
`;export{e as default};