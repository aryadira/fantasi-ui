var e=`import { Cauldron } from "@/components/fantasy/cauldron"
import { Glyph } from "@/components/fantasy/glyph"

export default function CauldronDemo() {
  return (
    <Cauldron
      label="Kuali ramuan"
      defaultValue={["jamur", "bulu"]}
      brewLabel="Aduk kuali"
      countLabel={(count) => \`\${count} bahan di dalam kuali\`}
      onBrew={() => {}}
      ingredients={[
        { value: "jamur", label: "Jamur api", tone: "vermilion", icon: <Glyph name="mushroom" className="text-vellum" /> },
        { value: "daun", label: "Daun peri", tone: "verdigris", icon: <Glyph name="leaf" className="text-verdigris" /> },
        { value: "bulu", label: "Bulu gagak", tone: "amethyst", icon: <Glyph name="feather" className="text-amethyst" /> },
        { value: "es", label: "Kristal es", tone: "lapis", icon: <Glyph name="frost" className="text-lapis" /> },
        { value: "bintang", label: "Bintang jatuh", tone: "gold", icon: <Glyph name="star" className="text-gold" /> },
      ]}
    />
  )
}
`;export{e as default};