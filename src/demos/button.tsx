import { Flame } from "lucide-react"

import { Button } from "@/components/fantasi/button"

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>Mulai petualangan</Button>
      <Button variant="vermilion">
        <Flame /> Bakar desa
      </Button>
      <Button variant="verdigris">Sembuhkan</Button>
      <Button variant="lapis">Rapal mantra</Button>
      <Button variant="outline">Buka peta</Button>
      <Button variant="ghost">Kabur</Button>
    </div>
  )
}
