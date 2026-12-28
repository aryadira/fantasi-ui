var e=`import * as React from "react"

import { SigilLock } from "@/components/fantasy/sigil-lock"

export default function SigilLockDemo() {
  const [message, setMessage] = React.useState("Tarik garis: kiri atas, tengah, kanan bawah.")

  return (
    <div className="grid w-full justify-items-center gap-6 text-center">
      <SigilLock
        label="Segel pintu observatorium"
        pattern={[1, 5, 9]}
        nodeLabel={(index) => \`Bintang \${index}\`}
        correctLabel="Segel terbuka"
        wrongLabel="Segel memudar"
        onComplete={(_, correct) => setMessage(correct ? "Bintangnya sejajar. Pintu terbuka." : "Segelnya memudar. Coba lagi.")}
      />
      <p className="text-muted-foreground">{message}</p>
    </div>
  )
}
`;export{e as default};