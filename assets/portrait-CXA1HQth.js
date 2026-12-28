var e=`import { Portrait } from "@/components/fantasy/portrait"

export default function PortraitDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Portrait name="Kirana" glyph="wing" tone="gold" size="lg" level={48} progress={0.72} status="online" statusLabel="Daring" levelLabel="Tingkat" />
      <Portrait name="Bagas" glyph="axe" tone="vermilion" level={31} progress={0.35} status="busy" statusLabel="Sibuk" levelLabel="Tingkat" />
      <Portrait name="Sekar" glyph="leaf" tone="verdigris" level={27} progress={0.9} status="away" statusLabel="Pergi sebentar" levelLabel="Tingkat" />
      <Portrait name="Wulan" glyph="moon" tone="amethyst" size="sm" status="offline" statusLabel="Luring" />
    </div>
  )
}
`;export{e as default};