var e=`import { gleam } from "@/lib/fantasy-fx"
import { Scene } from "@/components/fantasy/scene"

const places = [
  ["peaks", "Puncak"],
  ["forest", "Hutan"],
  ["cavern", "Gua"],
  ["hall", "Balai"],
] as const

export default function SceneDemo() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {places.map(([place, label]) => (
        <Scene key={place} place={place} onPointerMove={gleam} className="flex h-64 items-end p-4">
          <p className="font-display text-2xl font-semibold text-white">{label}</p>
        </Scene>
      ))}
    </div>
  )
}
`;export{e as default};