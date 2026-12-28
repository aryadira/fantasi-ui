var e=`import { TarotCard } from "@/components/fantasy/tarot-card"

export default function TarotCardDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      <TarotCard name="Sang Menara" numeral="XVI" glyph="tower" tone="vermilion" defaultFlipped hiddenLabel="Kartu tertutup" />
      <TarotCard name="Sang Bulan" numeral="XVIII" glyph="moon" tone="lapis" hiddenLabel="Kartu tertutup" />
      <TarotCard name="Sang Mahkota" numeral="IV" glyph="crown" tone="amethyst" reversed hiddenLabel="Kartu tertutup" />
    </div>
  )
}
`;export{e as default};