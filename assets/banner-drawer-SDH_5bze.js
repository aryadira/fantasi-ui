var e=`import { BannerDrawer, BannerDrawerContent, BannerDrawerTrigger } from "@/components/fantasy/banner-drawer"
import { Button } from "@/components/fantasy/button"
import { Glyph, type GlyphName } from "@/components/fantasy/glyph"

const orders: [GlyphName, string, string][] = [
  ["tower", "Jaga menara timur", "Dua malam, bawa selimut."],
  ["paw", "Cari anjing kapten", "Namanya Badai. Takut petir."],
  ["skull", "Bersihkan ruang bawah tanah", "Sapu disediakan. Doa bawa sendiri."],
]

export default function BannerDrawerDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <BannerDrawer>
        <BannerDrawerTrigger asChild>
          <Button>Panji kerajaan</Button>
        </BannerDrawerTrigger>
        <BannerDrawerContent title="Titah Hari Ini" description="Dari Ratu Wening, pagi tadi" closeLabel="Gulung panji">
          <ul className="grid gap-5">
            {orders.map(([glyph, title, note]) => (
              <li key={title} className="flex gap-4">
                <Glyph name={glyph} className="size-8 text-metal" />
                <div>
                  <p className="font-display text-xl font-semibold leading-tight">{title}</p>
                  <p className="text-muted-foreground">{note}</p>
                </div>
              </li>
            ))}
          </ul>
        </BannerDrawerContent>
      </BannerDrawer>
      <BannerDrawer>
        <BannerDrawerTrigger asChild>
          <Button variant="outline">Panji penyihir</Button>
        </BannerDrawerTrigger>
        <BannerDrawerContent side="left" tone="amethyst" glyph="moon" title="Menara Bulan" closeLabel="Gulung panji">
          Perpustakaan tutup sampai buku yang kabur tertangkap semua.
        </BannerDrawerContent>
      </BannerDrawer>
    </div>
  )
}
`;export{e as default};