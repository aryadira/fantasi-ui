var e=`import * as React from "react"
import { Glyph } from "@/components/fantasy/glyph"
import { SpellButton } from "@/components/fantasy/spell-button"

export default function SpellButtonDemo() {
  const [last, setLast] = React.useState("Tekan tombolnya, atau 1 sampai 4 di keyboard.")

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap justify-center gap-3">
        <SpellButton label="Bola api" hotkey="1" cooldown={4000} onCast={() => setLast("Bola api meluncur!")}>
          <Glyph name="flame" />
        </SpellButton>
        <SpellButton label="Badai es" hotkey="2" tone="lapis" cooldown={6000} onCast={() => setLast("Udara membeku.")}>
          <Glyph name="frost" />
        </SpellButton>
        <SpellButton label="Akar penjerat" hotkey="3" tone="verdigris" cooldown={3000} onCast={() => setLast("Akar merambat dari tanah.")}>
          <Glyph name="leaf" />
        </SpellButton>
        <SpellButton label="Petir" hotkey="4" tone="gold" cooldown={9000} onCast={() => setLast("Langit terbelah.")}>
          <Glyph name="bolt" />
        </SpellButton>
      </div>
      <p role="status" className="text-center text-muted-foreground">{last}</p>
    </div>
  )
}
`;export{e as default};