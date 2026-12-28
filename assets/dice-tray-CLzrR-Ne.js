var e=`import { DiceTray } from "@/components/fantasy/dice-tray"

export default function DiceTrayDemo() {
  return (
    <DiceTray
      defaultValue={["d20", "d8", "d6", "d4"]}
      labels={{ roll: "Lempar", clear: "Kosongkan", total: "Jumlah", empty: "Pilih dadu dulu", add: (die) => \`Tambah \${die}\`, remove: (die) => \`Buang \${die}\` }}
    />
  )
}
`;export{e as default};