import * as React from "react"

import { gleam, playFx, prefersReducedMotion, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"
import { BossBar } from "@/components/fantasi/boss-bar"
import { BuffRow, type Buff } from "@/components/fantasi/buff-row"
import { Button } from "@/components/fantasi/button"
import { ComboCounter } from "@/components/fantasi/combo-counter"
import { throwNumber } from "@/components/fantasi/damage-number"
import { Glyph } from "@/components/fantasi/glyph"
import { Hotbar } from "@/components/fantasi/hotbar"
import { LootDrop } from "@/components/fantasi/loot-drop"
import { MiniMap } from "@/components/fantasi/mini-map"
import { PartyFrame, type PartyMember } from "@/components/fantasi/party-frame"
import { ResourceBar } from "@/components/fantasi/resource-bar"
import { Scene } from "@/components/fantasi/scene"

const BOSS = 2400
const heroes: PartyMember[] = [
  { id: "kirana", name: "Kirana", level: 48, health: 100, energy: 80, glyph: "wing", tone: "gold" },
  { id: "bagas", name: "Bagas", level: 46, health: 100, energy: 100, glyph: "axe", tone: "vermilion" },
  { id: "sekar", name: "Sekar", level: 47, health: 100, energy: 45, glyph: "leaf", tone: "verdigris" },
  { id: "wulan", name: "Wulan", level: 45, health: 100, energy: 60, glyph: "moon", tone: "amethyst" },
]
const buffs: Buff[] = [
  { id: "wind", label: "Restu Angin", glyph: "wing", tone: "verdigris", description: "Serangan lebih cepat." },
  { id: "sun", label: "Hangat Fajar", glyph: "sun", tone: "gold", description: "Pertahanan naik." },
]
const moves: Record<string, { low: number; high: number }> = {
  slash: { low: 60, high: 110 },
  frost: { low: 140, high: 210 },
  comet: { low: 420, high: 640 },
}
const between = (low: number, high: number) => Math.round(low + Math.random() * (high - low))

/** A floating stone guardian. Its plates drift apart as it weakens. */
function Guardian({ health }: { health: number }) {
  const gap = (1 - health) * 14
  const stone = "color-mix(in oklab, var(--lapis) 26%, #2a2c3a)"
  const plate = (d: string, x: number, y: number, light = false) => (
    <g style={{ transform: `translate(${x * gap}px, ${y * gap}px)` }} className="transition-transform duration-700 ease-out">
      <path d={d} fill={light ? "color-mix(in oklab, var(--lapis) 34%, #5b6073)" : stone} stroke="#0b0d16" strokeWidth="2" strokeLinejoin="round" />
    </g>
  )
  return (
    <svg aria-hidden viewBox="0 0 300 320" className="h-full overflow-visible drop-shadow-[0_24px_18px_rgb(0_0_0/0.5)]">
      <circle cx="150" cy="140" r="128" fill="none" stroke="var(--gold)" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="3 12 40 12" className="origin-[150px_140px] animate-fantasi-turn motion-reduce:animate-none" />
      {plate("M150 6l34 40-12 38h-44l-12-38Z", 0, -1.4, true)}
      {plate("M108 50l18 42-24 40-52-14-8-46Z", -1.2, -0.7)}
      {plate("M192 50l-18 42 24 40 52-14 8-46Z", 1.2, -0.7)}
      {plate("M46 128l54 16 12 40-28 30-46-26Z", -1.4, 0.4, true)}
      {plate("M254 128l-54 16-12 40 28 30 46-26Z", 1.4, 0.4)}
      {plate("M92 222l28-34h60l28 34-34 60-24 32-24-32Z", 0, 1.4)}
      {plate("M20 92l14 40-22 34-10-38ZM280 92l-14 40 22 34 10-38Z", 0, 0.6, true)}
      <path d="M150 88l42 50-42 52-42-52Z" fill="color-mix(in oklab, var(--vermilion) 80%, black)" stroke="var(--gold)" strokeWidth="3" />
      <path d="M150 104l28 34-28 36-28-36Z" fill="var(--vermilion)" />
      <path d="M150 112c9 16 9 38 0 54-9-16-9-38 0-54Z" fill="color-mix(in oklab, var(--gold) 60%, white)" className="animate-fantasi-glow motion-reduce:animate-none" />
      <g fill="none" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" opacity="0.85">
        <path d="M150 24v30M140 34l10-10 10 10M66 76l28 28M234 76l-28 28M60 158l34 14M240 158l-34 14M150 232v40M136 246h28" />
      </g>
    </svg>
  )
}

/** A playable fight: use the action bar, switch heroes, collect the loot. */
function BattleScreen({ className, ...props }: Omit<React.ComponentProps<"div">, "children">) {
  const [boss, setBoss] = React.useState(BOSS)
  const [party, setParty] = React.useState(heroes)
  const [active, setActive] = React.useState("kirana")
  const [combo, setCombo] = React.useState(0)
  const [potions, setPotions] = React.useState(3)
  const foe = React.useRef<HTMLDivElement>(null)
  const own = React.useRef<HTMLDivElement>(null)
  const timers = React.useRef<number[]>([])
  const hero = party.find(({ id }) => id === active)!
  const won = boss === 0
  const lost = party.every(({ health }) => health === 0)

  React.useEffect(() => () => timers.current.forEach(window.clearTimeout), [])
  // When the active hero falls, the next one standing steps in.
  React.useEffect(() => {
    if (hero.health > 0) return
    const next = party.find(({ health }) => health > 0)
    if (!next) return
    const timer = window.setTimeout(() => {
      playSfx("horn", own.current, { auto: true })
      setActive(next.id)
    }, 700)
    return () => window.clearTimeout(timer)
  }, [hero.health, party])
  const later = (delay: number, run: () => void) => timers.current.push(window.setTimeout(run, delay))

  function hurt(id: string, by: number) {
    setParty((list) => list.map((member) => (member.id === id ? { ...member, health: Math.min(100, Math.max(0, member.health + by)) } : member)))
  }

  function use(id: string) {
    if (won || lost || hero.health === 0) return
    if (id === "potion") {
      setPotions(potions - 1)
      hurt(active, 45)
      throwNumber(own.current, 45, { kind: "heal" })
      return
    }
    const { low, high } = moves[id]
    const crit = Math.random() < 0.28
    const damage = between(low, high) * (crit ? 2 : 1)
    const hits = id === "comet" ? 1 : 2
    for (let i = 0; i < hits; i++)
      later(120 + i * 130, () => {
        const box = foe.current?.getBoundingClientRect()
        const at = box && { x: box.x + box.width * between(25, 75) / 100, y: box.y + box.height * between(20, 55) / 100 }
        throwNumber(foe.current, Math.round(damage / hits), { kind: crit ? "crit" : "hit", at })
        shake(foe.current, crit ? 12 : 6)
      })
    setCombo((count) => count + hits)
    const left = Math.max(0, boss - damage)
    setBoss(left)
    if (left === 0) {
      later(500, () => {
        playSfx("complete", foe.current)
        playFx("fanfare", foe.current, { amount: 0.8 })
      })
    } else if (Math.random() < 0.7) {
      later(950, () => {
        const bite = between(8, 24)
        if (!prefersReducedMotion())
          foe.current?.animate([{ translate: "0 0" }, { translate: "0 26px", scale: 1.08 }, { translate: "0 0" }], { duration: 380, easing: "ease-in" })
        hurt(active, -bite)
        throwNumber(own.current, bite, { kind: "hit" })
      })
    }
  }

  function restart() {
    setBoss(BOSS)
    setParty(heroes)
    setPotions(3)
    setCombo(0)
  }

  return (
    <Scene place="cavern" onPointerMove={gleam} data-slot="fantasi-battle-screen" className={cn("min-h-[44rem]", className)} {...props}>
      <div className="flex min-h-[inherit] flex-col gap-4 p-4 @3xl:p-6">
        <div className="grid items-start gap-4 @3xl:grid-cols-[9rem_minmax(0,1fr)_9rem]">
          <MiniMap label="Peta sekitar" north="U" heading={24} blips={[{ id: "boss", x: 0.1, y: -0.45, label: "Penjaga batu di depan" }]} className="hidden size-32 @3xl:block" />
          <BossBar name="Penjaga Batu Lonceng" epithet="Ia lupa apa yang dijaganya" level="Tk. 52" value={boss} max={BOSS} phases={3} phaseLabel={(phase, total) => `fase ${phase} dari ${total}`} className="mx-auto w-full max-w-2xl" />
        </div>

        <div className="grid flex-1 items-center gap-2 @md:grid-cols-[minmax(0,1fr)_auto] @3xl:grid-cols-[13rem_minmax(0,1fr)_13rem]">
          <ComboCounter
            count={combo}
            onBreak={() => setCombo(0)}
            timeout={4000}
            hitsLabel="pukulan"
            ranks={[{ from: 1, name: "bagus" }, { from: 6, name: "ganas" }, { from: 12, name: "melegenda" }]}
            className={cn("hidden justify-self-center @3xl:inline-grid", combo === 0 && "opacity-0")}
          />
          <div className="grid h-56 place-items-center @md:h-72 @3xl:h-80">
            {won ? (
              <LootDrop
                label="Jarahan"
                takeLabel={(name) => `Ambil ${name}`}
                items={[
                  { id: "gem", name: "Inti Batu", glyph: "gem", rarity: "epic" },
                  { id: "horn", name: "Lonceng Pertama", glyph: "horn", rarity: "legendary" },
                  { id: "coin", name: "Koin tua", glyph: "coin", quantity: 40 },
                ]}
              />
            ) : (
              <div ref={foe} className="h-full animate-fantasi-float motion-reduce:animate-none">
                <Guardian health={boss / BOSS} />
              </div>
            )}
          </div>
          <PartyFrame
            label="Rombongan"
            members={party}
            value={active}
            onValueChange={setActive}
            memberLabel={({ name, health }) => (health > 0 ? `${name}, darah ${health} dari 100` : `${name}, tumbang`)}
            className="justify-self-center @md:justify-self-end"
          />
        </div>

        <div className="grid items-end gap-4 @3xl:grid-cols-[1fr_minmax(0,22rem)_1fr]">
          <BuffRow label="Efek status" buffs={buffs} className="hidden @3xl:flex" />
          <div ref={own}>
            <ResourceBar label={`${hero.name}, tingkat ${hero.level}`} value={hero.health} tone="stamina" className="[text-shadow:0_1px_4px_rgb(0_0_0/0.8)]" />
          </div>
          {won || lost ? (
            <div className="flex items-center justify-center gap-4 @3xl:justify-end">
              <p role="status" className="font-display text-2xl font-bold">{won ? "Menang!" : "Rombongan tumbang"}</p>
              <Button seal={<Glyph name="sword" />} onClick={restart}>Bertarung lagi</Button>
            </div>
          ) : (
            <Hotbar
              label="Jurus"
              className="justify-self-center @3xl:justify-self-end"
              onUse={use}
              slots={[
                { id: "slash", label: "Tebas", glyph: "sword", tone: "gold", cooldown: 700 },
                { id: "frost", label: "Napas Beku", glyph: "frost", tone: "lapis", cooldown: 4000 },
                { id: "comet", label: "Hujan Komet", glyph: "star", tone: "amethyst", cooldown: 9000, ultimate: true },
                { id: "potion", label: "Ramuan", glyph: "potion", tone: "verdigris", cooldown: 2000, quantity: potions },
              ]}
            />
          )}
        </div>
      </div>
    </Scene>
  )
}

export { BattleScreen }
