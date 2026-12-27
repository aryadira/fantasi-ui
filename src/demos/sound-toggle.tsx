import { SoundToggle } from "@/components/fantasi/sound-toggle"
import { useSfx } from "@/lib/fantasi-sfx"

export default function SoundToggleDemo() {
  const [enabled] = useSfx()

  return (
    <div className="flex items-center gap-3 text-xl font-semibold">
      <SoundToggle label="Efek suara" />
      {enabled ? "Terompet siap ditiup" : "Sunyi senyap"}
    </div>
  )
}
