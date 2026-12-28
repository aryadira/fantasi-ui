var e=`import { Glyph } from "@/components/fantasy/glyph"
import { ScrollSelect } from "@/components/fantasy/scroll-select"

export default function ScrollSelectDemo() {
  return (
    <ScrollSelect
      label="Panggilan jiwa"
      placeholder="Buka gulungan…"
      options={[
        { value: "ksatria", label: "Ksatria", hint: "Maju dulu, tanya nanti", icon: <Glyph name="sword" className="text-metal" /> },
        { value: "penyihir", label: "Penyihir", hint: "Membaca saat orang lain lari", icon: <Glyph name="staff" className="text-wood" /> },
        { value: "pemburu", label: "Pemburu", hint: "Kenal semua jejak kaki", icon: <Glyph name="bow" className="text-verdigris" /> },
        { value: "tabib", label: "Tabib", hint: "Ramuannya pahit, hatinya tidak", icon: <Glyph name="potion" className="text-vermilion" /> },
        { value: "raja", label: "Raja", hint: "Lowongan ini sudah terisi", icon: <Glyph name="crown" className="text-gold" />, disabled: true },
      ]}
    />
  )
}
`;export{e as default};