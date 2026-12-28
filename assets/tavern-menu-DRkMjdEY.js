var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import {
  TavernMenu,
  TavernMenuContent,
  TavernMenuItem,
  TavernMenuSeparator,
  TavernMenuTrigger,
} from "@/components/fantasy/tavern-menu"

export default function TavernMenuDemo() {
  const [order, setOrder] = React.useState("Belum pesan apa-apa.")

  return (
    <div className="flex flex-col items-center gap-3">
      <TavernMenu>
        <TavernMenuTrigger asChild>
          <Button size="lg">Lihat menu</Button>
        </TavernMenuTrigger>
        <TavernMenuContent title="Naga Mabuk" glyph="horn">
          <TavernMenuItem glyph="bread" hint="2" onSelect={() => setOrder("Roti datang, masih keras.")}>Roti kemarin</TavernMenuItem>
          <TavernMenuItem glyph="mushroom" hint="5" onSelect={() => setOrder("Supnya berkedip.")}>Sup jamur</TavernMenuItem>
          <TavernMenuItem glyph="potion" hint="9" onSelect={() => setOrder("Jangan ditiup.")}>Bir berapi</TavernMenuItem>
          <TavernMenuItem glyph="claw" disabled hint="habis">Sate basilisk</TavernMenuItem>
          <TavernMenuSeparator />
          <TavernMenuItem glyph="key" hint="20" onSelect={() => setOrder("Kamar 3. Abaikan suara di lemari.")}>Sewa kamar</TavernMenuItem>
        </TavernMenuContent>
      </TavernMenu>
      <p role="status" className="text-center text-muted-foreground">{order}</p>
    </div>
  )
}
`;export{e as default};