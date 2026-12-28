var e=`import { BestiaryEntry } from "@/components/fantasy/bestiary-entry"

export default function BestiaryEntryDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      <BestiaryEntry
        name="Serigala Kabut"
        kind="Pemburu malam"
        beast="wolf"
        tone="lapis"
        danger={3}
        dangerLabel="Bahaya"
        weaknessLabel="Lemah pada"
        resistLabel="Kebal"
        provokeLabel="Usik"
        weaknesses={[{ icon: "flame", label: "Api", tone: "vermilion" }, { icon: "bolt", label: "Petir" }]}
        resists={[{ icon: "frost", label: "Es", tone: "lapis" }]}
      >
        Berburu bertiga. Kalau kamu cuma melihat dua, jangan menoleh.
      </BestiaryEntry>
      <BestiaryEntry
        name="Naga Tua"
        kind="Penghuni gunung"
        beast="wyrm"
        tone="vermilion"
        danger={5}
        dangerLabel="Bahaya"
        weaknessLabel="Lemah pada"
        resistLabel="Kebal"
        provokeLabel="Usik"
        weaknesses={[{ icon: "frost", label: "Es", tone: "lapis" }]}
        resists={[{ icon: "flame", label: "Api", tone: "vermilion" }]}
      >
        Tidurnya seratus tahun. Bangunnya karena lapar.
      </BestiaryEntry>
    </div>
  )
}
`;export{e as default};