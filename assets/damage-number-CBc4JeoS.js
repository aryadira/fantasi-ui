var e=`import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { throwNumber } from "@/components/fantasy/damage-number"

export default function DamageNumberDemo() {
  const dummy = React.useRef<HTMLButtonElement>(null)

  function strike() {
    const roll = Math.random()
    if (roll < 0.12) throwNumber(dummy.current, "Meleset", { kind: "miss" })
    else if (roll > 0.75) throwNumber(dummy.current, 90 + Math.floor(Math.random() * 60), { kind: "crit" })
    else throwNumber(dummy.current, 12 + Math.floor(Math.random() * 28))
  }

  return (
    <div className="grid justify-items-center gap-4">
      <button ref={dummy} type="button" aria-label="Pukul boneka latihan" onClick={strike} className="cursor-pointer rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <svg aria-hidden viewBox="0 0 160 190" className="h-48 overflow-visible" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round">
          <path d="M76 120h8v56h-8zM48 176h64v8H48z" fill="var(--wood)" />
          <path d="M12 78h136v7H12z" fill="var(--wood)" />
          <path d="M54 66c16-8 36-8 52 0 5 22 5 42-2 60-16 8-32 8-48 0-7-18-7-38-2-60Z" fill="var(--vellum)" />
          <path d="M80 14c17 0 26 11 26 26S97 66 80 66 54 55 54 40s9-26 26-26Z" fill="var(--vellum)" />
          <path d="M93 64c9 1 13 2 13 2 5 22 5 42-2 60-10 5-16 6-24 6 17-18 20-44 13-68ZM88 15c12 3 18 13 18 25S97 66 80 66c15-12 18-34 8-51Z" fill="#000" fillOpacity="0.12" stroke="none" />
          <path d="M65 36l8 8m0-8l-8 8M87 36l8 8m0-8l-8 8M71 55h18M52 88h56M53 112h54" fill="none" strokeLinecap="round" />
          <circle cx="80" cy="100" r="12" fill="var(--vermilion)" />
          <circle cx="80" cy="100" r="4.5" fill="var(--gold)" />
        </svg>
      </button>
      <div className="flex flex-wrap justify-center gap-2">
        <Button size="sm" variant="vermilion" sfx={false} onClick={strike}>Pukul</Button>
        <Button size="sm" variant="amethyst" sfx={false} onClick={() => throwNumber(dummy.current, 7, { kind: "poison" })}>Racuni</Button>
        <Button size="sm" variant="verdigris" sfx={false} onClick={() => throwNumber(dummy.current, 40, { kind: "heal" })}>Jahit ulang</Button>
      </div>
    </div>
  )
}
`;export{e as default};