var e=`import { Glyph, type GlyphName } from "@/components/fantasy/glyph"
import { TreasureChest } from "@/components/fantasy/treasure-chest"

const loot: [GlyphName, string, string][] = [
  ["ring", "Cincin Kabut", "from-lapis"],
  ["coin", "340", "from-gold"],
  ["feather", "Bulu Garuda", "from-amethyst"],
]

export default function TreasureChestDemo() {
  return (
    <TreasureChest label="Buka peti" openLabel="Tutup peti">
      <ul className="flex justify-center gap-2 sm:gap-3">
        {loot.map(([glyph, name, tone]) => (
          <li key={name} className="w-20 sm:w-22 overflow-hidden rounded-xl border border-metal bg-popover text-center">
            <span className={\`grid h-18 place-items-center bg-linear-to-tl \${tone} to-ink\`}>
              <Glyph name={glyph} className="size-11 text-vellum" />
            </span>
            <span className="block px-1 py-1.5 text-sm font-semibold leading-tight">{name}</span>
          </li>
        ))}
      </ul>
    </TreasureChest>
  )
}
`;export{e as default};