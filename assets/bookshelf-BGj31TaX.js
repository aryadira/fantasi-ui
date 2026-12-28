var e=`import * as React from "react"

import { Bookshelf, type ShelfBook } from "@/components/fantasy/bookshelf"

const books: (ShelfBook & { note: string })[] = [
  { value: "mantra", label: "Mantra Dasar", glyph: "star", tone: "lapis", note: "Halaman 12 pernah terbakar. Bukan salah bukunya." },
  { value: "ramuan", label: "Ramuan", glyph: "potion", tone: "verdigris", note: "Berbau mint dan sedikit penyesalan." },
  { value: "naga", label: "Sopan Santun Naga", glyph: "claw", tone: "vermilion", note: "Bab satu: jangan menunjuk." },
  { value: "bintang", label: "Peta Bintang", glyph: "moon", tone: "amethyst", note: "Sudah usang. Dua bintang pindah rumah." },
  { value: "roti", label: "Roti Ajaib", glyph: "bread", tone: "vellum", note: "Resep nenek, disensor oleh dewan sihir." },
]

export default function BookshelfDemo() {
  const [book, setBook] = React.useState("naga")

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <Bookshelf label="Rak buku" books={books} value={book} onValueChange={setBook} />
      <p role="status" className="text-center text-muted-foreground">{books.find((item) => item.value === book)?.note}</p>
    </div>
  )
}
`;export{e as default};