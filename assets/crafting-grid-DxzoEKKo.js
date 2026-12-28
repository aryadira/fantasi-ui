var e=`import { CraftingGrid } from "@/components/fantasy/crafting-grid"
import { Glyph } from "@/components/fantasy/glyph"

const _ = null

export default function CraftingGridDemo() {
  return (
    <CraftingGrid
      ingredients={[
        { id: "claw", name: "Cakar", icon: <Glyph name="claw" />, className: "text-metal" },
        { id: "bone", name: "Tulang", icon: <Glyph name="bone" />, className: "text-vellum" },
        { id: "herb", name: "Daun", icon: <Glyph name="leaf" />, className: "text-verdigris" },
        { id: "gem", name: "Permata", icon: <Glyph name="gem" />, className: "text-lapis" },
      ]}
      recipes={[
        { pattern: ["claw", _, _, "claw", _, _, "bone", _, _], result: { id: "sword", name: "Pedang Cakar", icon: <Glyph name="sword" />, className: "text-vellum" } },
        { pattern: ["herb", "gem", _, _, _, _, _, _, _], result: { id: "potion", name: "Ramuan Mana", icon: <Glyph name="potion" />, className: "text-lapis" } },
        { pattern: ["gem", _, _, "bone", _, _, "bone", _, _], result: { id: "staff", name: "Tongkat Sihir", icon: <Glyph name="staff" />, className: "text-amethyst" } },
      ]}
      messages={{
        tray: "Bahan",
        grid: "Lingkaran tempa",
        slot: (index, name) => \`Slot \${index}: \${name ?? "kosong"}\`,
        craft: "Tempa",
        empty: "Coba daun lalu permata",
        crafted: (name) => \`\${name} selesai ditempa\`,
      }}
    />
  )
}
`;export{e as default};