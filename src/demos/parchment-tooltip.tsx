import { Button } from "@/components/fantasi/button"
import { Glyph } from "@/components/fantasi/glyph"
import { ParchmentTooltip } from "@/components/fantasi/parchment-tooltip"

export default function ParchmentTooltipDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <ParchmentTooltip title="Jamur Merah" content="Boleh dimakan satu kali.">
        <Button size="icon" variant="outline" aria-label="Jamur merah">
          <Glyph name="mushroom" className="text-metal" />
        </Button>
      </ParchmentTooltip>
      <ParchmentTooltip side="bottom" title="Tulang Siapa Ini" content="Penjualnya langsung pergi waktu ditanya.">
        <Button size="icon" variant="outline" aria-label="Tulang">
          <Glyph name="bone" className="text-metal" />
        </Button>
      </ParchmentTooltip>
      <ParchmentTooltip content="Terkunci sampai kamu punya dua sayap.">
        <Button variant="outline">Menara awan</Button>
      </ParchmentTooltip>
    </div>
  )
}
