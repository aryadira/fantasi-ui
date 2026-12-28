var e=`import { Glyph } from "@/components/fantasy/glyph"
import { Spellbook, SpellbookTitle } from "@/components/fantasy/spellbook"

const pages = [
  <>
    <SpellbookTitle>Hujan Kecil</SpellbookTitle>
    <p>Aduk segelas air tiga kali ke kiri. Sebut nama awan terdekat dengan sopan.</p>
    <Glyph name="potion" className="mx-auto mt-6 size-20 text-lapis" />
  </>,
  <>
    <SpellbookTitle>Catatan</SpellbookTitle>
    <p>Jangan dirapal di dalam rumah. Kasur butuh empat hari untuk kering.</p>
    <p className="mt-3">Awan yang tersinggung akan mengikutimu sampai pasar.</p>
  </>,
  <>
    <SpellbookTitle>Cahaya Saku</SpellbookTitle>
    <p>Simpan satu kunang-kunang yang bersedia. Bayar dengan madu, bukan janji.</p>
    <Glyph name="star" className="mx-auto mt-6 size-20 text-gold" />
  </>,
  <>
    <SpellbookTitle>Efek Samping</SpellbookTitle>
    <p>Kantongmu akan berdengung. Ngengat akan menganggapmu tokoh penting.</p>
  </>,
  <>
    <SpellbookTitle>Lupa Sebentar</SpellbookTitle>
    <p>Halaman ini pernah berisi sesuatu yang penting.</p>
  </>,
  <Glyph key="moon" name="moon" className="mx-auto mt-16 size-28 text-amethyst" />,
]

export default function SpellbookDemo() {
  return (
    <Spellbook
      label="Kitab mantra ringan"
      pages={pages}
      previousLabel="Halaman sebelumnya"
      nextLabel="Halaman berikutnya"
      className="mb-6"
    />
  )
}
`;export{e as default};