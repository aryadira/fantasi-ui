var e=`import { CommandTome } from "@/components/fantasy/command-tome"
import { Glyph } from "@/components/fantasy/glyph"

export default function CommandTomeDemo() {
  return (
    <CommandTome
      label="Cari mantra"
      placeholder="Cari di halaman…"
      emptyLabel="Halaman ini kosong. Mungkin tintanya tak kasatmata."
      entries={[
        { value: "api", label: "Bola Api", hint: "Api", icon: <Glyph name="flame" className="text-vermilion" />, description: "Meledak dalam radius enam langkah. Jangan dirapal di dalam kedai." },
        { value: "es", label: "Napas Salju", hint: "Es", icon: <Glyph name="frost" className="text-lapis" />, description: "Membekukan sungai selama satu jam, atau minuman selama satu malam." },
        { value: "tumbuh", label: "Bisik Akar", hint: "Alam", icon: <Glyph name="leaf" className="text-verdigris" />, description: "Tanaman terdekat menjawab satu pertanyaan. Rumput suka berbohong." },
        { value: "terbang", label: "Sayap Pinjaman", hint: "Angin", keywords: "terbang", icon: <Glyph name="wing" className="text-amethyst" />, description: "Terbang selama sepuluh tarikan napas. Hitung baik-baik." },
        { value: "cahaya", label: "Lentera Hantu", hint: "Cahaya", icon: <Glyph name="lantern" className="text-metal" />, description: "Menerangi hal yang ingin tetap tersembunyi." },
        { value: "waktu", label: "Tunda Senja", hint: "Waktu", icon: <Glyph name="hourglass" className="text-wood" />, description: "Matahari menunggu lima menit. Ia akan menagihnya besok." },
      ]}
    />
  )
}
`;export{e as default};