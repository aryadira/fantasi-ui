import * as React from "react"

import { art } from "@/lib/fantasy-art"
import { gleam, playFx, prefersReducedMotion } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"
import { Button } from "@/components/fantasy/button"
import { EmberField } from "@/components/fantasy/ember-field"
import { Glyph, type GlyphName } from "@/components/fantasy/glyph"
import { rarityGems, rarityPigment, type Rarity } from "@/components/fantasy/rarity-badge"
import { Scene } from "@/components/fantasy/scene"

type Prize = { name: string; glyph: GlyphName; rarity: Rarity; art?: string }

const pool: Record<"rare" | "epic" | "legendary", Prize[]> = {
  rare: [
    { name: "Belati Dapur", glyph: "dagger", rarity: "rare" },
    { name: "Palu Lonceng", glyph: "hammer", rarity: "rare" },
    { name: "Peta Robek", glyph: "map", rarity: "rare" },
    { name: "Buku Terkunci", glyph: "book", rarity: "rare" },
    { name: "Sepatu Kurir", glyph: "boots", rarity: "rare" },
  ],
  epic: [
    { name: "Bagas", glyph: "axe", rarity: "epic", art: "hero-bagas" },
    { name: "Sekar", glyph: "leaf", rarity: "epic", art: "hero-sekar" },
    { name: "Tongkat Beku", glyph: "staff", rarity: "epic" },
  ],
  legendary: [
    { name: "Kirana", glyph: "wing", rarity: "legendary", art: "hero-kirana" },
    { name: "Wulan", glyph: "moon", rarity: "legendary", art: "hero-wulan" },
    { name: "Taring Senja", glyph: "sword", rarity: "legendary" },
  ],
}
const PRICE = 160
const FALL_MS = 1500

function draw(count: number) {
  const pick = (rarity: keyof typeof pool) => pool[rarity][Math.floor(Math.random() * pool[rarity].length)]
  const prizes = Array.from({ length: count }, () => {
    const roll = Math.random()
    return pick(roll < 0.06 ? "legendary" : roll < 0.28 ? "epic" : "rare")
  })
  // Ten at once always holds something better than rare.
  if (count === 10 && prizes.every(({ rarity }) => rarity === "rare")) prizes[7] = pick("epic")
  return prizes.sort((a, b) => rarityGems[b.rarity] - rarityGems[a.rarity])
}

function PrizeCard({ prize, index }: { prize: Prize; index: number }) {
  const card = React.useRef<HTMLLIElement>(null)
  const gems = rarityGems[prize.rarity]

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      if (gems < 4) return playSfx("tick", card.current)
      playSfx(gems === 5 ? "crit" : "chime", card.current)
      playFx("burst", card.current, { color: rarityPigment[prize.rarity], amount: gems === 5 ? 1 : 0.4 })
    }, index * 110 + 260)
    return () => window.clearTimeout(timer)
  }, [gems, index, prize.rarity])

  return (
    <li
      ref={card}
      className="relative flex aspect-[2/5] animate-fantasy-arrive flex-col items-center justify-end overflow-hidden border border-metal/60 pb-4 text-center text-white [clip-path:polygon(50%_0,100%_9%,100%_91%,50%_100%,0_91%,0_9%)] motion-reduce:animate-none"
      style={{
        animationDelay: `${index * 110}ms`,
        background: `linear-gradient(170deg, color-mix(in oklab, var(--${rarityPigment[prize.rarity]}) 20%, #0c1020), color-mix(in oklab, var(--${rarityPigment[prize.rarity]}) 78%, #0c1020))`,
      }}
    >
      <span aria-hidden className="absolute left-1/2 top-1/3 size-60 -translate-x-1/2 -translate-y-1/2 bg-[repeating-conic-gradient(rgb(255_255_255/0.2)_0_8deg,transparent_8deg_22deg)] [mask:radial-gradient(#000,transparent_65%)]" style={{ opacity: gems / 5 }} />
      {prize.art ? (
        <>
          <img src={art(prize.art)} alt="" draggable={false} className="absolute left-1/2 top-[9%] h-[130%] max-w-none -translate-x-[56%] select-none" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#0c1020] to-transparent" />
        </>
      ) : <Glyph name={prize.glyph} className="absolute left-1/2 top-1/3 size-16 -translate-x-1/2 -translate-y-1/2 text-[color-mix(in_oklab,var(--gold)_35%,white)] drop-shadow-[0_6px_6px_rgb(0_0_0/0.5)]" />}
      <span className="relative px-1 text-sm font-bold leading-tight [text-shadow:0_1px_3px_rgb(0_0_0/0.9)]">{prize.name}</span>
      <span role="img" aria-label={`${gems} bintang`} className="relative mt-1.5 flex">
        {Array.from({ length: gems }, (_, i) => (
          <span key={i} className="realm-pip size-3 bg-[color-mix(in_oklab,var(--gold)_75%,white)]" />
        ))}
      </span>
    </li>
  )
}

/** A star-summoning ritual with pretend currency: call, watch it fall, reveal. */
function SummonScreen({ className, ...props }: Omit<React.ComponentProps<"div">, "children">) {
  const [shards, setShards] = React.useState(3200)
  const [prizes, setPrizes] = React.useState<Prize[]>([])
  const [stage, setStage] = React.useState<"idle" | "falling" | "reveal">("idle")
  const star = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  function summon(count: number) {
    const next = draw(count)
    setShards(shards - count * PRICE)
    setPrizes(next)
    setStage("falling")
    playSfx("whoosh", star.current)
    timer.current = window.setTimeout(() => {
      playSfx("thunder", star.current)
      setStage("reveal")
    }, prefersReducedMotion() ? 0 : FALL_MS)
  }

  const best = prizes[0] ? `var(--${rarityPigment[prizes[0].rarity]})` : "var(--gold)"

  return (
    <Scene image={art("observatory")} onPointerMove={gleam} data-slot="fantasy-summon-screen" className={cn("min-h-[42rem]", className)} {...props}>
      <style href="fantasy-summon-screen" precedence="default">{`
        @keyframes fantasy-starfall { from { translate: 38cqw -46cqh; scale: 0.3; opacity: 0 } 25% { opacity: 1 } to { translate: 0 0; scale: 1.5; opacity: 1 } }
        @keyframes fantasy-flash { from { opacity: 1 } to { opacity: 0 } }
      `}</style>
      <EmberField className="absolute inset-0" density={1.4} />
      <div ref={star} className="relative flex min-h-[inherit] flex-col p-5 @3xl:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl font-bold">Panggilan Bintang</h2>
          <p className="flex items-center gap-2 rounded-full border border-metal/60 bg-[color-mix(in_oklab,var(--card)_80%,transparent)] py-1 pl-2 pr-4 font-bold tabular-nums">
            <Glyph name="gem" className="text-lapis" /> {shards.toLocaleString("id-ID")}
            <span className="sr-only">serpihan bintang</span>
          </p>
        </div>

        <div className="grid flex-1 place-items-center py-6">
          {stage === "reveal" ? (
            <>
              <span aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-white opacity-0 [animation:fantasy-flash_700ms_ease-out] motion-reduce:hidden" />
              <ul aria-label="Hasil panggilan" className={cn("grid w-full gap-2", prizes.length > 1 ? "grid-cols-5 @3xl:grid-cols-10" : "max-w-32")}>
                {prizes.map((prize, i) => (
                  <PrizeCard key={i} prize={prize} index={i} />
                ))}
              </ul>
            </>
          ) : stage === "falling" ? (
            <span
              role="status"
              aria-label="Bintang sedang jatuh"
              className="relative block size-20 rounded-full [animation:fantasy-starfall_1500ms_cubic-bezier(0.6,0,0.9,0.5)_both] motion-reduce:hidden"
              style={{ background: `radial-gradient(white 12%, ${best} 40%, transparent 70%)`, filter: `drop-shadow(0 0 30px ${best})` }}
            >
              <span className="absolute bottom-1/2 left-1/2 h-14 w-[34rem] origin-bottom-left -rotate-[33deg] [clip-path:polygon(0_50%,100%_0,100%_100%)]" style={{ background: `linear-gradient(to right, white, ${best}, transparent)` }} />
            </span>
          ) : (
            <div className="grid max-w-3xl items-center justify-items-center gap-4 text-center @3xl:grid-cols-[auto_minmax(0,1fr)] @3xl:text-left">
              <img src={art("hero-kirana")} alt="Kirana" width={864} height={1152} draggable={false} className="h-64 w-auto max-w-none animate-fantasy-float select-none drop-shadow-[0_0_28px_color-mix(in_oklab,var(--gold)_55%,transparent)] motion-reduce:animate-none @3xl:h-96" />
              <div className="grid gap-4 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--background)_80%,transparent),transparent)] p-6 @3xl:-ml-6">
              <p className="font-display text-4xl font-bold leading-tight [text-shadow:0_2px_10px_rgb(0_0_0/0.8)]">Angin memilih penunggangnya</p>
              <p className="text-lg [text-shadow:0_1px_6px_rgb(0_0_0/0.95)]">Peluang Kirana, Wulan, atau Taring Senja 6%. Sepuluh panggilan pasti memuat minimal satu bintang empat.</p>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {shards < PRICE * 10 ? (
            <Button variant="outline" sfx="coin" fx="coins" disabled={stage === "falling"} onClick={() => setShards(shards + 3200)}>Petik 3.200 serpihan lagi</Button>
          ) : null}
          <Button variant="outline" disabled={stage === "falling" || shards < PRICE} onClick={() => summon(1)}>
            Panggil 1 <span className="tabular-nums opacity-75">{PRICE}</span>
          </Button>
          <Button seal={<Glyph name="star" />} disabled={stage === "falling" || shards < PRICE * 10} onClick={() => summon(10)}>
            Panggil 10 <span className="tabular-nums opacity-75">{PRICE * 10}</span>
          </Button>
        </div>
      </div>
    </Scene>
  )
}

export { SummonScreen }
