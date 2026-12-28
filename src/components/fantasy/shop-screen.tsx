import * as React from "react"

import { art } from "@/lib/fantasy-art"
import { gleam } from "@/lib/fantasy-fx"
import { cn } from "@/lib/utils"
import { CoinPurse } from "@/components/fantasy/coin-purse"
import { DialogueBox } from "@/components/fantasy/dialogue-box"
import { Glyph } from "@/components/fantasy/glyph"
import { MerchantStall, type Ware } from "@/components/fantasy/merchant-stall"
import { Scene } from "@/components/fantasy/scene"

const wares: Ware[] = [
  { id: "bow", name: "Busur Angin", price: 820, stock: 1, rarity: "legendary", note: "Bekas elf, terawat.", icon: <Glyph name="bow" />, className: "text-vellum" },
  { id: "ring", name: "Cincin Pudar", price: 460, stock: 1, rarity: "epic", note: "Jangan dipakai saat purnama.", icon: <Glyph name="ring" />, className: "text-vellum" },
  { id: "potion", name: "Ramuan Fajar", price: 45, rarity: "rare", note: "Rasa ceri. Mungkin.", icon: <Glyph name="potion" />, className: "text-vermilion" },
  { id: "lantern", name: "Lentera Arwah", price: 130, rarity: "rare", note: "Arwahnya sudah termasuk.", icon: <Glyph name="lantern" /> },
  { id: "map", name: "Peta Robek", price: 60, stock: 2, rarity: "uncommon", note: "Separuh lagi dijual terpisah.", icon: <Glyph name="map" />, className: "text-vellum" },
  { id: "bread", name: "Roti Perjalanan", price: 5, note: "Tahan seratus tahun.", icon: <Glyph name="bread" />, className: "text-gold" },
]
const greeting = ["Selamat datang! Pegang boleh, gigit bayar.", "Barang bagus semua. Yang bersuara itu normal."]

/** A shop where the keeper comments on what you buy. */
function ShopScreen({ className, ...props }: Omit<React.ComponentProps<"div">, "children">) {
  const [coins, setCoins] = React.useState(1000)
  const [talk, setTalk] = React.useState({ id: 0, lines: greeting })

  function buy(ware: Ware) {
    const left = coins - ware.price
    setCoins(left)
    setTalk({
      id: talk.id + 1,
      lines: [left < 50 ? `${ware.name}, pilihan berani untuk orang yang hampir bangkrut.` : `${ware.name}! Seleramu bagus. Tidak ada garansi.`],
    })
  }

  return (
    <Scene image={art("shop")} onPointerMove={gleam} data-slot="fantasy-shop-screen" className={cn("min-h-[44rem]", className)} {...props}>
      <div className="grid gap-6 p-5 @4xl:grid-cols-[20rem_minmax(0,1fr)] @4xl:items-end @4xl:p-8">
        <div className="grid gap-5 @4xl:sticky @4xl:bottom-8">
          <CoinPurse label="Dompet" value={coins * 100} names={{ gold: "emas", silver: "perak", copper: "tembaga" }} sound className="justify-self-start" />
          <img
            src={art("merchant")}
            alt="Mbok Rongsok"
            width={864}
            height={1152}
            draggable={false}
            className="-mb-24 h-80 w-full select-none object-contain drop-shadow-[0_14px_12px_rgb(12_20_36/0.45)] @4xl:-mb-36 @4xl:h-[34rem] @4xl:max-w-none"
          />
          <DialogueBox key={talk.id} className="relative" speaker="Mbok Rongsok" lines={talk.lines} nextLabel="Lanjut" skipLabel="Lewati" />
        </div>
        <MerchantStall
          className="justify-self-center"
          title="Lapak Mbok Rongsok"
          coins={coins}
          wares={wares}
          onBuy={buy}
          messages={{ buy: "Beli", soldOut: "Sudah habis", tooPoor: "Koinmu belum cukup", coins: "Koinmu", bought: (name) => `${name} terbeli` }}
        />
      </div>
    </Scene>
  )
}

export { ShopScreen }
