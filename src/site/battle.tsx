import * as React from "react"
import { Glyph } from "@/components/fantasy/glyph"
import { Button } from "@/components/fantasy/button"
import { D20 } from "@/components/fantasy/d20"
import { Frame } from "@/components/fantasy/frame"
import { ResourceBar } from "@/components/fantasy/resource-bar"
import { SpellButton } from "@/components/fantasy/spell-button"
import { SpellSlots } from "@/components/fantasy/spell-slots"

import { DragonEye } from "./dragon-eye"

const DRAGON = 60
const HERO = 30
const start = {
  dragon: DRAGON,
  hero: HERO,
  slots: 3,
  turn: 0,
  log: "Seekor naga membuka satu matanya. Lempar dadu untuk menyerang.",
}

type State = typeof start
type Action =
  | { type: "attack"; roll: number; bite: number }
  | { type: "fire"; damage: number; bite: number }
  | { type: "reset" }

function resolve(state: State, damage: number, bite: number, text: string): State {
  const dragon = Math.max(0, state.dragon - damage)
  const turn = state.turn + 1
  if (dragon === 0)
    return { ...state, dragon, turn, log: `${text} Matanya terpejam. Kamu menang!` }
  const hero = Math.max(0, state.hero - bite)
  if (hero === 0)
    return { ...state, dragon, hero, turn, log: `${text} Sang naga membalas ${bite}. Kamu tumbang.` }
  return { ...state, dragon, hero, turn, log: `${text} Sang naga membalas ${bite}.` }
}

function reducer(state: State, action: Action): State {
  if (action.type === "reset") return start
  if (state.dragon === 0 || state.hero === 0) return state
  if (action.type === "fire") {
    if (state.slots === 0) return state
    return resolve(
      { ...state, slots: state.slots - 1 },
      action.damage,
      action.bite,
      `Bola api membakar ${action.damage}.`
    )
  }
  const { roll, bite } = action
  if (roll === 1) return resolve(state, 0, bite + 3, "Satu! Pedangmu lepas dari tangan.")
  if (roll === 20) return resolve(state, 24, 0, "Dua puluh! Tebasan telak, 24 kerusakan.")
  if (roll < 7) return resolve(state, 0, bite, `${roll}, meleset.`)
  return resolve(state, roll, bite, `${roll}, kena!`)
}

const d = (sides: number) => Math.floor(Math.random() * sides) + 1

export function Battle() {
  const [state, dispatch] = React.useReducer(reducer, start)
  const over = state.dragon === 0 || state.hero === 0

  return (
    <Frame className="p-3.5 sm:p-4">
      <div className="notch mat-metal notch-panel [--edge-w:2px] [--edge:var(--metal)] [--notch:14px]">
        <div className="notch notch-panel m-0.5 overflow-hidden [--edge-w:0px] [--notch:13px]">
          <DragonEye openness={state.dragon / DRAGON} hurt={state.turn} />
        </div>
      </div>
      <div className="grid gap-5 px-3 pb-3 pt-5 sm:px-4">
        <ResourceBar label="Naga Tua" value={state.dragon} max={DRAGON} segments={6} sound />
        <div className="flex items-center justify-center gap-5 sm:gap-8">
          <D20
            label="Serang dengan d20"
            className="size-28 shrink-0"
            disabled={over}
            onRoll={(roll) => dispatch({ type: "attack", roll, bite: d(5) })}
          />
          <div className="flex flex-col items-center gap-2">
            <SpellButton
              label="Bola api"
              cooldown={4000}
              disabled={over || state.slots === 0}
              onCast={() => dispatch({ type: "fire", damage: 8 + d(6), bite: d(4) })}
            >
              <Glyph name="flame" />
            </SpellButton>
            <SpellSlots label="Slot mantra tersisa" total={3} value={state.slots} readOnly />
          </div>
        </div>
        <ResourceBar label="Kamu" value={state.hero} max={HERO} tone="stamina" />
        <div className="flex min-h-14 items-center justify-between gap-4">
          <p role="status" className="leading-snug">{state.log}</p>
          {over ? (
            <Button size="sm" onClick={() => dispatch({ type: "reset" })}>
              Lawan lagi
            </Button>
          ) : null}
        </div>
      </div>
    </Frame>
  )
}
