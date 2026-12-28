var e=`import { CampfireSaves } from "@/components/fantasy/campfire-saves"

export default function CampfireSavesDemo() {
  return (
    <CampfireSaves
      label="Simpanan perjalanan"
      defaultValue="a"
      emptyLabel="Perjalanan baru"
      saves={[
        { id: "a", name: "Sari, penyihir 24", place: "Tepi Hutan Bisik", time: "tadi malam", progress: 62 },
        { id: "b", name: "Bram, ksatria 11", place: "Kedai Naga Mabuk", time: "3 hari lalu", progress: 28 },
        null,
      ]}
    />
  )
}
`;export{e as default};