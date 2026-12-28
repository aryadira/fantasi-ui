var e=`import { Constellation } from "@/components/fantasy/constellation"

export default function ConstellationDemo() {
  return (
    <Constellation
      label="Rasi Burung Api"
      defaultValue={["head", "neck", "heart", "wing-a"]}
      stars={[
        { id: "head", name: "Paruh Fajar", x: 63, y: 17, size: 0.9 },
        { id: "neck", name: "Leher Perak", x: 53, y: 29, size: 0.8 },
        { id: "heart", name: "Jantung Bara", x: 50, y: 47, size: 1.35 },
        { id: "wing-a", name: "Sayap Barat", x: 24, y: 34, size: 1 },
        { id: "tip-a", name: "Bulu Senja", x: 13, y: 56, size: 0.75 },
        { id: "wing-b", name: "Sayap Timur", x: 78, y: 40, size: 1 },
        { id: "tip-b", name: "Bulu Pagi", x: 87, y: 61, size: 0.75 },
        { id: "tail", name: "Ekor Panjang", x: 43, y: 69, size: 0.9 },
        { id: "end", name: "Bara Terakhir", x: 33, y: 87, size: 0.8 },
      ]}
      links={[["head", "neck"], ["neck", "heart"], ["heart", "wing-a"], ["wing-a", "tip-a"], ["heart", "wing-b"], ["wing-b", "tip-b"], ["heart", "tail"], ["tail", "end"]]}
    >
      Burung Api terbangun
    </Constellation>
  )
}
`;export{e as default};