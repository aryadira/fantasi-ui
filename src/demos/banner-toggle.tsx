import { BannerToggle } from "@/components/fantasi/banner-toggle"
import { Glyph } from "@/components/fantasi/glyph"

export default function BannerToggleDemo() {
  return (
    <BannerToggle
      label="Pilih kubu"
      defaultValue="fajar"
      options={[
        { value: "fajar", label: "Fajar", tone: "lapis", icon: <Glyph name="sun" className="text-gold" /> },
        { value: "bara", label: "Bara", tone: "vermilion", icon: <Glyph name="flame" className="text-gold" /> },
        { value: "rimba", label: "Rimba", tone: "verdigris", icon: <Glyph name="leaf" className="text-gold" /> },
      ]}
    />
  )
}
