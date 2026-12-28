var e=`import { Glyph } from "@/components/fantasy/glyph"
import { RadialMenu } from "@/components/fantasy/radial-menu"

export default function RadialMenuDemo() {
  return (
    <RadialMenu
      label="Pilih perlengkapan"
      defaultValue="pedang"
      items={[
        { value: "pedang", label: "Pedang", detail: "Tajam 82", icon: <Glyph name="sword" /> },
        { value: "busur", label: "Busur", detail: "24 anak panah", icon: <Glyph name="bow" /> },
        { value: "tongkat", label: "Tongkat", detail: "Mana penuh", icon: <Glyph name="staff" /> },
        { value: "ramuan", label: "Ramuan", detail: "Sisa 3", icon: <Glyph name="potion" /> },
        { value: "bom", label: "Bom", detail: "Habis", icon: <Glyph name="bomb" />, disabled: true },
        { value: "lentera", label: "Lentera", detail: "Minyak 60%", icon: <Glyph name="lantern" /> },
      ]}
    />
  )
}
`;export{e as default};