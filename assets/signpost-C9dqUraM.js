var e=`import * as React from "react"

import { Signpost, type SignpostItem } from "@/components/fantasy/signpost"

const places: SignpostItem[] = [
  { label: "Pasar Malam", href: "#pasar", glyph: "coin", distance: "1 km" },
  { label: "Danau Cermin", href: "#danau", glyph: "moon", distance: "3 km" },
  { label: "Menara Retak", href: "#menara", glyph: "tower", distance: "8 km" },
  { label: "Jangan ke sini", href: "#jangan", glyph: "skull", distance: "dekat" },
]

export default function SignpostDemo() {
  const [here, setHere] = React.useState("#danau")

  return (
    <Signpost
      label="Penunjuk jalan"
      items={places.map((place) => ({ ...place, current: place.href === here }))}
      onNavigate={(place, event) => {
        event.preventDefault()
        setHere(place.href)
      }}
    />
  )
}
`;export{e as default};