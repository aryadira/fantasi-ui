var e=`import { SpellSlots } from "@/components/fantasy/spell-slots"

export default function SpellSlotsDemo() {
  return (
    <div className="grid gap-3 text-xl font-semibold">
      {[
        { label: "Tingkat I", total: 4, left: 3 },
        { label: "Tingkat II", total: 3, left: 3 },
        { label: "Tingkat III", total: 2, left: 0 },
      ].map(({ label, total, left }) => (
        <div key={label} className="grid grid-cols-[7rem_1fr] items-center gap-4">
          {label}
          <SpellSlots label={label} total={total} defaultValue={left} />
        </div>
      ))}
    </div>
  )
}
`;export{e as default};