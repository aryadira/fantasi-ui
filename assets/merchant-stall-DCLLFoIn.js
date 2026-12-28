var e=`import { Glyph } from "@/components/fantasy/glyph"
import { MerchantStall } from "@/components/fantasy/merchant-stall"

export default function MerchantStallDemo() {
  return (
    <MerchantStall
      title="Lapak Mbok Rongsok"
      defaultCoins={120}
      wares={[
        { id: "potion", name: "Ramuan Darah", price: 25, rarity: "uncommon", note: "Rasa ceri. Mungkin.", icon: <Glyph name="potion" />, className: "text-vermilion" },
        { id: "bow", name: "Busur Angin", price: 80, stock: 1, rarity: "epic", note: "Bekas elf, terawat.", icon: <Glyph name="bow" />, className: "text-vellum" },
        { id: "ring", name: "Cincin Pudar", price: 60, stock: 1, rarity: "legendary", note: "Jangan dipakai saat bulan purnama.", icon: <Glyph name="ring" />, className: "text-vellum" },
        { id: "lantern", name: "Lentera Arwah", price: 35, rarity: "rare", note: "Arwahnya sudah termasuk.", icon: <Glyph name="lantern" /> },
        { id: "bread", name: "Roti Perjalanan", price: 5, note: "Tahan seratus tahun. Rasanya juga.", icon: <Glyph name="bread" />, className: "text-gold" },
        { id: "book", name: "Buku Terkunci", price: 150, rarity: "epic", note: "Suka menggigit kalau dibuka.", icon: <Glyph name="book" />, className: "text-lapis" },
      ]}
      messages={{ buy: "Beli", soldOut: "Sudah habis", tooPoor: "Koinmu belum cukup", coins: "Koinmu", bought: (name) => \`\${name} terbeli\` }}
    />
  )
}
`;export{e as default};