import * as React from "react"

import { art } from "@/lib/fantasy-art"
import { gleam, playFx, prefersReducedMotion, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"
import { BossBar } from "@/components/fantasy/boss-bar"
import { BuffRow, type Buff } from "@/components/fantasy/buff-row"
import { Button } from "@/components/fantasy/button"
import { ComboCounter } from "@/components/fantasy/combo-counter"
import { throwNumber } from "@/components/fantasy/damage-number"
import { Glyph } from "@/components/fantasy/glyph"
import { Hotbar } from "@/components/fantasy/hotbar"
import { LootDrop } from "@/components/fantasy/loot-drop"
import { MiniMap } from "@/components/fantasy/mini-map"
import { PartyFrame, type PartyMember } from "@/components/fantasy/party-frame"
import { ResourceBar } from "@/components/fantasy/resource-bar"
import { Scene } from "@/components/fantasy/scene"
import { StoneGuardian } from "@/components/fantasy/stone-guardian"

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
    <Scene image={art("ruins")} onPointerMove={gleam} data-slot="fantasy-battle-screen" className={cn("min-h-[44rem]", className)} {...props}>
      <div aria-hidden className="absolute inset-0 [--shade:color-mix(in_oklab,var(--background)_74%,transparent)] bg-[linear-gradient(180deg,var(--shade),transparent_32%),linear-gradient(0deg,var(--shade)_45%,transparent_65%)] @md:bg-[linear-gradient(180deg,var(--shade),transparent_32%),linear-gradient(0deg,var(--shade),transparent_30%),linear-gradient(270deg,var(--shade),transparent_30%)]" />
      <div className="relative flex min-h-[inherit] flex-col gap-4 p-4 @3xl:p-6">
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
          <div className="grid h-64 place-items-center @md:h-80 @3xl:h-96">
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
              <div ref={foe} className="h-full animate-fantasy-float motion-reduce:animate-none">
                <StoneGuardian aria-hidden health={boss / BOSS} className="h-full scale-115 drop-shadow-[0_22px_18px_rgb(12_20_36/0.5)]" />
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
