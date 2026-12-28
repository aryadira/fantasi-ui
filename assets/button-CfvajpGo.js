var e=`import { Glyph } from "@/components/fantasy/glyph"
import { Button } from "@/components/fantasy/button"

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button seal={<Glyph name="star" />}>Mulai petualangan</Button>
      <Button variant="vermilion">
        <Glyph name="flame" /> Bakar desa
      </Button>
      <Button variant="verdigris">Sembuhkan</Button>
      <Button variant="lapis">Rapal mantra</Button>
      <Button variant="outline">Buka peta</Button>
      <Button variant="ghost">Kabur</Button>
    </div>
  )
}
`;export{e as default};