var e=`import { WorldMap, type MapPlace } from "@/components/fantasy/world-map"

const places: MapPlace[] = [
  { id: "harbor", name: "Pelabuhan Garam", x: 17, y: 34, icon: "anchor", note: "Ikan segar, kabar basi." },
  { id: "forest", name: "Hutan Bisik", x: 30, y: 68, icon: "leaf", note: "Pohonnya suka bergosip. Jangan dibalas." },
  { id: "keep", name: "Benteng Senja", x: 53, y: 45, icon: "tower", note: "Gerbangnya tutup setelah lonceng ketujuh." },
  { id: "peak", name: "Puncak Taring", x: 73, y: 22, icon: "skull", note: "Yang turun biasanya lebih sedikit dari yang naik." },
  { id: "ruin", name: "Kota Tenggelam", x: 87, y: 62, locked: true },
]

export default function WorldMapDemo() {
  return (
    <WorldMap
      label="Peta Tanah Kabut"
      places={places}
      routes={[["harbor", "forest"], ["harbor", "keep"], ["forest", "keep"], ["keep", "peak"], ["keep", "ruin"]]}
      defaultValue="keep"
      lockedLabel="belum ditemukan"
      className="max-w-2xl"
    />
  )
}
`;export{e as default};