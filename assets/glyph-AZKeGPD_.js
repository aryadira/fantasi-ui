var e=`import { Glyph, glyphNames } from "@/components/fantasy/glyph"

const pigments = ["text-metal", "text-vermilion", "text-verdigris", "text-lapis", "text-amethyst", "text-gold"]

export default function GlyphDemo() {
  return (
    <div className="flex max-w-2xl flex-wrap justify-center gap-3">
      {glyphNames.map((name, i) => (
        <Glyph key={name} name={name} label={name} className={\`size-10 \${pigments[i % pigments.length]}\`} />
      ))}
    </div>
  )
}
`;export{e as default};