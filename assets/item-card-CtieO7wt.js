var e=`import { Glyph } from "@/components/fantasy/glyph"
import { ItemCard } from "@/components/fantasy/item-card"

export default function ItemCardDemo() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-5">
      <ItemCard
        name="Taring Senja"
        type="Pedang satu tangan"
        rarity="legendary"
        rarityLabel="Legendaris"
        icon={<Glyph name="sword" />}
        stats={[
          { label: "Serangan", value: "42–58" },
          { label: "Kritikal", value: "+12%" },
          { label: "Berat", value: "3,5" },
        ]}
      >
        Ditempa dari gigi naga terakhir. Terasa hangat menjelang malam.
      </ItemCard>
      <ItemCard
        name="Tutup Panci"
        type="Perisai, kurang lebih"
        rarity="common"
        rarityLabel="Biasa"
        icon={<Glyph name="shield" />}
        stats={[
          { label: "Pertahanan", value: "2" },
          { label: "Berat", value: "0,8" },
        ]}
      >
        Masih bau sup.
      </ItemCard>
    </div>
  )
}
`;export{e as default};