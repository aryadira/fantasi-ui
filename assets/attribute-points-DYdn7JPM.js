var e=`import { AttributePoints } from "@/components/fantasy/attribute-points"

export default function AttributePointsDemo() {
  return (
    <AttributePoints
      attributes={[
        { id: "kuat", name: "Kekuatan", glyph: "hammer", tone: "vermilion" },
        { id: "lincah", name: "Kelincahan", glyph: "feather", tone: "verdigris" },
        { id: "akal", name: "Akal", glyph: "book", tone: "lapis" },
        { id: "nyali", name: "Nyali", glyph: "heart", tone: "amethyst" },
      ]}
      defaultValue={{ kuat: 4, lincah: 2, akal: 3, nyali: 1 }}
      defaultPoints={5}
      pointsLabel="Sisa poin"
      raiseLabel={(name) => \`Naikkan \${name}\`}
      lowerLabel={(name) => \`Turunkan \${name}\`}
    />
  )
}
`;export{e as default};