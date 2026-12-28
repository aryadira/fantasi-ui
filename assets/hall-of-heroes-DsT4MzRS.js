var e=`import { HallOfHeroes } from "@/components/fantasy/hall-of-heroes"

export default function HallOfHeroesDemo() {
  return (
    <HallOfHeroes
      label="Aula Pahlawan"
      highlight="you"
      saluteLabel={(name) => \`Beri hormat pada \${name}\`}
      heroes={[
        { id: "sari", name: "Sari", score: "9.840" },
        { id: "bram", name: "Bram", score: "8.125" },
        { id: "lintang", name: "Lintang", score: "7.990" },
        { id: "oto", name: "Biarawan Oto", title: "tanpa senjata", score: "6.400" },
        { id: "you", name: "Kamu", title: "masih semangat", score: "5.215" },
        { id: "goat", name: "Kambing Nek Warsih", score: "4.870" },
      ]}
    />
  )
}
`;export{e as default};