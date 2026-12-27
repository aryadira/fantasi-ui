import { Button } from "@/components/fantasi/button"
import type { SfxName } from "@/lib/fantasi-sfx"

const sounds: [group: string, sounds: [name: SfxName, label: string][]][] = [
  ["Naskah", [["page", "Balik halaman"], ["unroll", "Buka gulungan"], ["quill", "Goresan pena"], ["scratch", "Coret"], ["stamp", "Stempel lilin"]]],
  ["Pertarungan", [["cast", "Rapal mantra"], ["hit", "Pukulan"], ["heal", "Pulih"], ["ignite", "Nyalakan obor"], ["extinguish", "Padamkan obor"]]],
  ["Petualangan", [["roll", "Lempar dadu"], ["crit", "Dua puluh"], ["fumble", "Satu"], ["drink", "Minum ramuan"], ["complete", "Misi tuntas"]]],
]

export function Soundboard() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {sounds.map(([group, list]) => (
        <div key={group}>
          <h3 className="mb-3 font-display text-2xl font-semibold leading-tight text-metal-ink">{group}</h3>
          <div className="flex flex-wrap gap-2">
            {list.map(([name, label]) => (
              <Button key={name} variant="outline" size="sm" sfx={name}>
                {label}
              </Button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
