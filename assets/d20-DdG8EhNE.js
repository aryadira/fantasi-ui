var e=`import * as React from "react"

import { D20 } from "@/components/fantasy/d20"

export default function D20Demo() {
  const [message, setMessage] = React.useState("Klik dadunya untuk melempar.")

  return (
    <div className="flex flex-col items-center gap-4">
      <D20
        label="Lempar d20"
        defaultValue={14}
        onRoll={(value) =>
          setMessage(
            value === 20
              ? "Dua puluh! Para penyair akan menyanyikannya."
              : value === 1
                ? "Satu. Pedangmu terlepas dan jatuh ke sumur."
                : \`Kamu mendapat \${value}.\`
          )
        }
      />
      <p role="status" className="text-center text-xl">{message}</p>
    </div>
  )
}
`;export{e as default};