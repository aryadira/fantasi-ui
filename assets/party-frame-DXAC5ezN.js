var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { PartyFrame, type PartyMember } from "@/components/fantasy/party-frame"

const start: PartyMember[] = [
  { id: "sari", name: "Sari", level: 24, health: 82, energy: 60, glyph: "bow", tone: "verdigris" },
  { id: "bram", name: "Bram", level: 26, health: 47, energy: 100, glyph: "hammer", tone: "vermilion" },
  { id: "oto", name: "Biarawan Oto", level: 22, health: 24, energy: 35, glyph: "staff", tone: "amethyst" },
  { id: "wulan", name: "Wulan", level: 25, health: 0, glyph: "moon" },
]

export default function PartyFrameDemo() {
  const [party, setParty] = React.useState(start)
  const [chosen, setChosen] = React.useState("sari")
  const change = (by: number) => setParty(party.map((member) => (member.id === chosen ? { ...member, health: Math.min(100, Math.max(0, member.health + by)) } : member)))

  return (
    <div className="grid justify-items-center gap-5">
      <PartyFrame
        label="Rombongan"
        members={party}
        value={chosen}
        onValueChange={setChosen}
        memberLabel={({ name, health }) => (health > 0 ? \`\${name}, darah \${health} dari 100\` : \`\${name}, tumbang\`)}
      />
      <div className="flex gap-2">
        <Button size="sm" variant="vermilion" onClick={() => change(-25)}>Kena panah</Button>
        <Button size="sm" variant="outline" onClick={() => change(35)}>Obati</Button>
      </div>
    </div>
  )
}
`;export{e as default};