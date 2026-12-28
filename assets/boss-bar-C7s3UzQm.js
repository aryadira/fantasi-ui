var e=`import * as React from "react"

import { BossBar } from "@/components/fantasy/boss-bar"
import { Button } from "@/components/fantasy/button"

export default function BossBarDemo() {
  const [health, setHealth] = React.useState(780)

  return (
    <div className="grid w-full max-w-2xl justify-items-center gap-6">
      <BossBar
        name="Morvath"
        epithet="Raja yang menolak dikubur"
        level="Lv. 60"
        value={health}
        max={900}
        phases={3}
        sound
        phaseLabel={(phase, total) => \`fase \${phase} dari \${total}\`}
      />
      <Button size="sm" variant="vermilion" sfx={false} onClick={() => setHealth(health === 0 ? 900 : Math.max(0, health - 130))}>
        {health === 0 ? "Bangkitkan lagi" : "Tebas"}
      </Button>
    </div>
  )
}
`;export{e as default};