var e=`import { RuneCheckbox } from "@/components/fantasy/rune-checkbox"

export default function RuneCheckboxDemo() {
  return (
    <div className="grid gap-5">
      <RuneCheckbox rune="ward" defaultChecked hint="Hantu tetap boleh mengetuk.">
        Pasang mantra pelindung
      </RuneCheckbox>
      <RuneCheckbox rune="gate">Buka gerbang untuk pedagang</RuneCheckbox>
      <RuneCheckbox rune="path" defaultChecked>
        Tandai jalan pulang
      </RuneCheckbox>
      <RuneCheckbox rune="tree" disabled>
        Bicara dengan pohon (butuh tingkat 12)
      </RuneCheckbox>
    </div>
  )
}
`;export{e as default};