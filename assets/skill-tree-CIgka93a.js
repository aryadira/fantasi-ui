var e=`import { SkillTree, type Skill } from "@/components/fantasy/skill-tree"

const skills: Skill[] = [
  { id: "bara", name: "Bara Pertama", glyph: "flame", x: 50, y: 88, tone: "vermilion", description: "Percik kecil dari ujung jari." },
  { id: "bola", name: "Bola Api", glyph: "bomb", x: 18, y: 62, requires: ["bara"], tone: "vermilion", description: "Meledak dalam radius enam langkah." },
  { id: "petir", name: "Rantai Petir", glyph: "bolt", x: 50, y: 48, requires: ["bara"], description: "Melompat ke tiga musuh terdekat." },
  { id: "sayap", name: "Sayap Angin", glyph: "wing", x: 82, y: 62, requires: ["bara"], tone: "verdigris", description: "Melayang selama empat detik." },
  { id: "badai", name: "Mata Badai", glyph: "eye", x: 32, y: 13, requires: ["bola", "petir"], cost: 2, tone: "amethyst", description: "Cuaca menuruti perintahmu." },
  { id: "bintang", name: "Jatuhkan Bintang", glyph: "star", x: 68, y: 13, requires: ["petir", "sayap"], cost: 2, tone: "amethyst", description: "Satu saja. Pilih baik-baik." },
]

export default function SkillTreeDemo() {
  return (
    <SkillTree
      label="Pohon keahlian penyihir"
      skills={skills}
      defaultPoints={5}
      defaultValue={["bara"]}
      messages={{
        points: (points) => \`Sisa \${points}\`,
        learned: "Sudah dikuasai",
        available: (cost) => \`Butuh \${cost} poin\`,
        locked: (names) => \`Kuasai dulu \${names.join(" dan ")}\`,
        poor: (cost) => \`Poin kurang, butuh \${cost}\`,
      }}
    />
  )
}
`;export{e as default};