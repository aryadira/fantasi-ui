var e=`import { Chronicle } from "@/components/fantasy/chronicle"

export default function ChronicleDemo() {
  return (
    <Chronicle
      defaultValue="gate"
      events={[
        { id: "leave", date: "Musim gugur, tahun 312", title: "Meninggalkan desa", icon: "boots", tone: "verdigris", description: "Bekalnya tiga roti dan satu kambing. Kambingnya pulang duluan." },
        { id: "gate", date: "Musim dingin, tahun 312", title: "Gerbang Senja terbuka", icon: "tower", tone: "lapis", description: "Penjaganya minta teka-teki. Kami jawab dengan sup hangat." },
        { id: "dragon", date: "Musim semi, tahun 313", title: "Naga Tua terbangun", icon: "flame", tone: "vermilion", description: "Ternyata cuma mau tanya jam." },
        { id: "end", date: "Belum tertulis", title: "Bab terakhir", icon: "book", upcoming: true },
      ]}
    />
  )
}
`;export{e as default};