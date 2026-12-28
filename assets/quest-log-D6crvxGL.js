var e=`import * as React from "react"

import { Quest, QuestLog, QuestObjective } from "@/components/fantasy/quest-log"

const quests = [
  {
    title: "Kambing yang Hilang",
    giver: "Dari Nek Warsih, penjaga bukit",
    reward: "120 emas",
    objectives: ["Ikuti jejak di tepi sungai", "Bujuk kambingnya pulang"],
  },
  {
    title: "Lonceng Tanpa Suara",
    giver: "Dari Biarawan Oto",
    reward: "300 emas",
    objectives: ["Naiki menara lonceng", "Temukan bandul yang dicuri", "Bunyikan saat tengah malam"],
  },
]

export default function QuestLogDemo() {
  const [done, setDone] = React.useState<string[]>([quests[0].objectives[0]])

  return (
    <QuestLog className="max-w-lg">
      {quests.map(({ objectives, ...quest }) => (
        <Quest
          key={quest.title}
          {...quest}
          completed={objectives.every((objective) => done.includes(objective))}
          completedLabel="Tuntas"
        >
          {objectives.map((objective) => (
            <QuestObjective
              key={objective}
              checked={done.includes(objective)}
              onCheckedChange={(checked) =>
                setDone((list) =>
                  checked ? [...list, objective] : list.filter((o) => o !== objective)
                )
              }
            >
              {objective}
            </QuestObjective>
          ))}
        </Quest>
      ))}
    </QuestLog>
  )
}
`;export{e as default};