var e=`import * as React from "react"

import { DialogueBox } from "@/components/fantasy/dialogue-box"

const scenes: Record<string, string[]> = {
  start: [
    "Berhenti. Jembatan ini milikku, dan aku sedang bosan.",
    "Jawab satu pertanyaan, atau bayar dengan sepatu kirimu.",
  ],
  answer: ["Bagus. Apa yang makin banyak diambil, makin besar jadinya?", "...Lubang. Jawabannya lubang. Sudahlah, lewat saja."],
  shoe: ["Sepatu yang bagus. Yang kanan simpan saja, aku bukan monster.", "Yah, secara teknis aku monster."],
}

export default function DialogueBoxDemo() {
  const [scene, setScene] = React.useState("start")

  return (
    <DialogueBox
      key={scene}
      speaker="Troll Jembatan"
      lines={scenes[scene]}
      nextLabel="Lanjut"
      skipLabel="Lewati"
      choices={
        scene === "start"
          ? [
              { label: "Ajukan pertanyaannya.", value: "answer" },
              { label: "Ini, ambil sepatuku.", value: "shoe" },
            ]
          : [{ label: "Ulangi percakapan.", value: "start" }]
      }
      onChoice={setScene}
      className="max-w-xl"
    />
  )
}
`;export{e as default};