import { useSyncExternalStore } from "react"

/*
 * Sound effects for Fantasi components, synthesized with Web Audio.
 * There are no audio files. Every realm plays the same recipes with its own
 * voice, chosen by the inherited --realm-voice CSS variable.
 */

type Voice = {
  /** Frequency of scale degree 0, in Hz. */
  root: number
  /** Semitones above the root. */
  scale: number[]
  wave: OscillatorType
  /** Overtones as [frequency ratio, gain, decay multiplier]. */
  partials: [ratio: number, gain: number, decay: number][]
  decay: number
  /** Lowpass cutoff for notes, in Hz. */
  brightness: number
  /** Multiplies the pitch of noises such as paper, fire and impacts. */
  texture: number
  reverb: number
}

const voices = {
  // A plucked lute in a small room.
  manuscript: {
    root: 293.66,
    scale: [0, 2, 3, 5, 7, 9, 10],
    wave: "triangle",
    partials: [[1, 1, 1], [2, 0.35, 0.6], [3, 0.12, 0.35]],
    decay: 1,
    brightness: 3800,
    texture: 1,
    reverb: 0.12,
  },
  // A harp in a stone hall.
  epic: {
    root: 261.63,
    scale: [0, 2, 4, 7, 9],
    wave: "sine",
    partials: [[1, 1, 1], [2, 0.3, 0.8], [4, 0.08, 0.4]],
    decay: 1.9,
    brightness: 5200,
    texture: 0.85,
    reverb: 0.42,
  },
  // Glass chimes under an open sky.
  celestial: {
    root: 523.25,
    scale: [0, 2, 4, 7, 9],
    wave: "sine",
    partials: [[1, 1, 1], [2.76, 0.28, 0.5], [5.4, 0.1, 0.25]],
    decay: 1.4,
    brightness: 9000,
    texture: 1.45,
    reverb: 0.3,
  },
  // A cracked bell, far below.
  grim: {
    root: 110,
    scale: [0, 1, 3, 5, 7, 8, 10],
    wave: "sawtooth",
    partials: [[1, 1, 1], [1.5, 0.3, 1.2], [2.02, 0.3, 0.7]],
    decay: 2.2,
    brightness: 1100,
    texture: 0.55,
    reverb: 0.5,
  },
} satisfies Record<string, Voice>

export type SfxVoice = keyof typeof voices

// --- building blocks --------------------------------------------------------

type Kit = { context: BaseAudioContext; out: AudioNode; voice: Voice; start: number }

const SILENCE = 0.0001
const noiseBuffers = new WeakMap<BaseAudioContext, AudioBuffer>()
const rooms = new WeakMap<AudioNode, ConvolverNode>()

function noiseBuffer(context: BaseAudioContext) {
  let buffer = noiseBuffers.get(context)
  if (!buffer) {
    buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    noiseBuffers.set(context, buffer)
  }
  return buffer
}

/** One shared reverb per output, since convolvers are the costly part. */
function roomFor(context: BaseAudioContext, output: AudioNode) {
  let room = rooms.get(output)
  if (!room) {
    const length = Math.floor(context.sampleRate * 1.8)
    const buffer = context.createBuffer(2, length, context.sampleRate)
    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel)
      for (let i = 0; i < length; i++)
        data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3.2
    }
    room = context.createConvolver()
    room.buffer = buffer
    room.connect(output)
    rooms.set(output, room)
  }
  return room
}

function envelope(kit: Kit, at: number, attack: number, duration: number, peak: number) {
  const gain = kit.context.createGain()
  const time = kit.start + at
  gain.gain.setValueAtTime(SILENCE, time)
  gain.gain.exponentialRampToValueAtTime(Math.max(peak, SILENCE), time + attack)
  gain.gain.exponentialRampToValueAtTime(SILENCE, time + Math.max(duration, attack + 0.01))
  gain.connect(kit.out)
  return gain
}

/** A note on the voice's scale. Degrees past the end move up an octave. */
function note(kit: Kit, degree: number, { at = 0, duration = 0.35, gain = 0.3 } = {}) {
  const { context, voice, start } = kit
  const size = voice.scale.length
  const octave = Math.floor(degree / size)
  const semitones = voice.scale[degree - octave * size] + octave * 12
  const frequency = voice.root * 2 ** (semitones / 12)

  for (const [ratio, level, decay] of voice.partials) {
    const length = duration * voice.decay * decay
    const oscillator = context.createOscillator()
    oscillator.type = voice.wave
    oscillator.frequency.value = frequency * ratio
    const filter = context.createBiquadFilter()
    filter.type = "lowpass"
    filter.frequency.value = voice.brightness
    oscillator.connect(filter).connect(envelope(kit, at, 0.004, length, gain * level))
    oscillator.start(start + at)
    oscillator.stop(start + at + length + 0.05)
  }
}

/** A sine that slides in pitch: thuds, gulps and bubbles. */
function slide(
  kit: Kit,
  { at = 0, from, to, duration, gain }: { at?: number; from: number; to: number; duration: number; gain: number }
) {
  const oscillator = kit.context.createOscillator()
  const time = kit.start + at
  oscillator.frequency.setValueAtTime(from, time)
  oscillator.frequency.exponentialRampToValueAtTime(to, time + duration)
  oscillator.connect(envelope(kit, at, 0.004, duration, gain))
  oscillator.start(time)
  oscillator.stop(time + duration + 0.05)
}

/** Filtered noise that can sweep: paper, fire, wind and scratches. */
function hiss(
  kit: Kit,
  {
    at = 0,
    type = "bandpass",
    from,
    to = from,
    q = 1,
    attack = 0.005,
    duration,
    gain,
  }: {
    at?: number
    type?: BiquadFilterType
    from: number
    to?: number
    q?: number
    attack?: number
    duration: number
    gain: number
  }
) {
  const { context, voice, start } = kit
  const source = context.createBufferSource()
  source.buffer = noiseBuffer(context)
  source.loop = true
  const filter = context.createBiquadFilter()
  filter.type = type
  filter.Q.value = q
  filter.frequency.setValueAtTime(from * voice.texture, start + at)
  filter.frequency.exponentialRampToValueAtTime(to * voice.texture, start + at + duration)
  source.connect(filter).connect(envelope(kit, at, attack, duration, gain))
  source.start(start + at, Math.random())
  source.stop(start + at + duration + 0.05)
}

function clack(kit: Kit, at: number, gain: number) {
  hiss(kit, { at, from: 2200, q: 2, duration: 0.03, gain })
  slide(kit, { at, from: 620, to: 340, duration: 0.04, gain: gain * 0.6 })
}

function melody(kit: Kit, degrees: number[], step: number, duration: number, gain: number) {
  degrees.forEach((degree, i) => note(kit, degree, { at: i * step, duration, gain }))
}

// --- recipes ----------------------------------------------------------------

const recipes = {
  press(kit) {
    hiss(kit, { from: 2600, q: 1.5, duration: 0.03, gain: 0.25 })
    note(kit, 0, { duration: 0.14, gain: 0.22 })
  },
  denied(kit) {
    slide(kit, { from: 170, to: 95, duration: 0.12, gain: 0.35 })
  },
  choose(kit) {
    melody(kit, [2, 4], 0.06, 0.25, 0.2)
  },
  ignite(kit) {
    hiss(kit, { type: "lowpass", from: 300, to: 2400, attack: 0.09, duration: 0.5, gain: 0.45 })
    for (let i = 0; i < 6; i++)
      hiss(kit, { at: 0.15 + i * 0.06 + Math.random() * 0.03, from: 3200, q: 4, duration: 0.02, gain: 0.3 })
    note(kit, 4, { at: 0.08, duration: 0.4, gain: 0.12 })
  },
  extinguish(kit) {
    hiss(kit, { from: 2600, to: 350, attack: 0.02, duration: 0.42, gain: 0.45 })
    slide(kit, { at: 0.05, from: 150, to: 60, duration: 0.2, gain: 0.25 })
  },
  page(kit) {
    hiss(kit, { from: 1300, to: 4200, attack: 0.06, duration: 0.2, gain: 0.45 })
    hiss(kit, { at: 0.15, from: 3600, to: 1500, q: 1.5, duration: 0.08, gain: 0.35 })
  },
  unroll(kit) {
    hiss(kit, { from: 800, to: 2800, attack: 0.1, duration: 0.5, gain: 0.45 })
    for (let i = 0; i < 5; i++)
      hiss(kit, { at: 0.06 + i * 0.075, from: 2400 + i * 250, q: 3, duration: 0.025, gain: 0.25 })
    slide(kit, { at: 0.42, from: 210, to: 110, duration: 0.09, gain: 0.35 })
  },
  rollup(kit) {
    hiss(kit, { from: 2800, to: 800, attack: 0.05, duration: 0.42, gain: 0.45 })
    slide(kit, { at: 0.38, from: 260, to: 130, duration: 0.09, gain: 0.4 })
  },
  // Long on purpose: stop it when the hold ends.
  melt(kit) {
    hiss(kit, { type: "highpass", from: 2600, to: 4200, attack: 0.25, duration: 4, gain: 0.13 })
    for (let i = 0; i < 26; i++)
      hiss(kit, { at: 0.1 + i * 0.14 + Math.random() * 0.08, from: 1500, q: 5, duration: 0.03, gain: 0.25 })
  },
  stamp(kit) {
    slide(kit, { from: 170, to: 48, duration: 0.28, gain: 0.8 })
    hiss(kit, { type: "lowpass", from: 1100, to: 300, duration: 0.1, gain: 0.5 })
    for (const degree of [0, 2, 4]) note(kit, degree, { at: 0.06, duration: 0.6, gain: 0.1 })
  },
  fill(kit) {
    for (let i = 0; i < 7; i++) {
      const from = (300 + i * 80) * kit.voice.texture
      slide(kit, { at: i * 0.065, from, to: from * 1.8, duration: 0.07, gain: 0.22 })
    }
  },
  drink(kit) {
    for (let i = 0; i < 3; i++)
      slide(kit, { at: i * 0.15, from: 330 * kit.voice.texture, to: 130 * kit.voice.texture, duration: 0.11, gain: 0.4 })
  },
  hit(kit) {
    hiss(kit, { type: "lowpass", from: 2600, to: 500, duration: 0.14, gain: 0.55 })
    slide(kit, { from: 200, to: 55, duration: 0.2, gain: 0.6 })
  },
  heal(kit) {
    melody(kit, [0, 2, 4, 7], 0.07, 0.4, 0.16)
  },
  restore(kit) {
    melody(kit, [4, 7], 0.05, 0.4, 0.18)
  },
  spend(kit) {
    melody(kit, [4, 1], 0.05, 0.25, 0.18)
  },
  cast(kit) {
    hiss(kit, { from: 420, to: 3800, attack: 0.16, duration: 0.42, gain: 0.55 })
    slide(kit, { at: 0.26, from: 240, to: 60, duration: 0.28, gain: 0.55 })
    note(kit, 7, { at: 0.24, duration: 0.5, gain: 0.12 })
  },
  ready(kit) {
    note(kit, 7, { duration: 0.45, gain: 0.12 })
  },
  roll(kit) {
    let at = 0
    for (let i = 0; i < 9; i++) {
      clack(kit, at, 0.42 - i * 0.025)
      at += 0.05 + i * 0.011 + Math.random() * 0.012
    }
  },
  land(kit) {
    clack(kit, 0, 0.5)
    clack(kit, 0.07, 0.22)
    slide(kit, { from: 190, to: 80, duration: 0.12, gain: 0.45 })
  },
  crit(kit) {
    clack(kit, 0, 0.45)
    melody(kit, [0, 2, 4, 7, 9], 0.09, 0.7, 0.18)
  },
  fumble(kit) {
    clack(kit, 0, 0.45)
    melody(kit, [3, 2, 1, -2], 0.15, 0.5, 0.22)
  },
  pickup(kit) {
    hiss(kit, { from: 1800, to: 3200, duration: 0.07, gain: 0.22 })
    note(kit, 4, { duration: 0.15, gain: 0.16 })
  },
  drop(kit) {
    slide(kit, { from: 230, to: 95, duration: 0.11, gain: 0.45 })
    note(kit, 0, { duration: 0.18, gain: 0.16 })
  },
  scratch(kit) {
    hiss(kit, { from: 2800, to: 4600, q: 2, attack: 0.02, duration: 0.11, gain: 0.5 })
    hiss(kit, { at: 0.14, from: 4400, to: 2700, q: 2, attack: 0.02, duration: 0.11, gain: 0.5 })
  },
  erase(kit) {
    hiss(kit, { from: 1700, to: 1200, attack: 0.04, duration: 0.16, gain: 0.35 })
  },
  complete(kit) {
    melody(kit, [0, 2, 4], 0.09, 0.45, 0.17)
    for (const degree of [4, 7, 9]) note(kit, degree, { at: 0.3, duration: 0.9, gain: 0.11 })
  },
  quill(kit) {
    for (const [at, duration] of [[0, 0.09], [0.11, 0.05], [0.19, 0.13]])
      hiss(kit, { at, from: 3300, to: 4300, q: 2.5, attack: 0.015, duration, gain: 0.3 })
  },
  type(kit) {
    note(kit, Math.floor(Math.random() * 3), { duration: 0.05, gain: 0.09 })
  },
  coin(kit) {
    for (const [at, degree] of [[0, 11], [0.07, 14]]) {
      note(kit, degree, { at, duration: 0.3, gain: 0.12 })
      hiss(kit, { at, from: 6200, q: 6, duration: 0.03, gain: 0.2 })
    }
  },
  creak(kit) {
    for (let i = 0; i < 9; i++)
      slide(kit, { at: i * 0.055, from: 150 + i * 14 + Math.random() * 30, to: 120 + i * 12, duration: 0.05, gain: 0.2 })
    hiss(kit, { from: 700, to: 1300, q: 6, attack: 0.1, duration: 0.5, gain: 0.2 })
  },
  thud(kit) {
    slide(kit, { from: 120, to: 38, duration: 0.35, gain: 0.85 })
    hiss(kit, { type: "lowpass", from: 700, to: 160, duration: 0.22, gain: 0.5 })
  },
  clash(kit) {
    hiss(kit, { from: 5200, to: 3400, q: 3, duration: 0.16, gain: 0.45 })
    for (const degree of [8, 11, 15]) note(kit, degree, { duration: 0.5, gain: 0.09 })
  },
  chain(kit) {
    for (let i = 0; i < 6; i++)
      hiss(kit, { at: i * 0.05 + Math.random() * 0.012, from: 3600 + Math.random() * 1800, q: 7, duration: 0.03, gain: 0.35 })
  },
  whoosh(kit) {
    hiss(kit, { from: 500, to: 2600, q: 0.8, attack: 0.12, duration: 0.3, gain: 0.4 })
  },
  bubble(kit) {
    for (let i = 0; i < 4; i++) {
      const from = (220 + Math.random() * 260) * kit.voice.texture
      slide(kit, { at: i * 0.08, from, to: from * 2.1, duration: 0.06, gain: 0.2 })
    }
  },
  horn(kit) {
    for (const [at, degree, duration] of [[0, 0, 0.35], [0.2, 2, 0.35], [0.4, 4, 0.9]])
      note(kit, degree, { at, duration, gain: 0.22 })
    hiss(kit, { from: 500, to: 800, attack: 0.1, duration: 0.8, gain: 0.08 })
  },
  drum(kit) {
    slide(kit, { from: 150, to: 58, duration: 0.3, gain: 0.8 })
    slide(kit, { at: 0.24, from: 150, to: 58, duration: 0.3, gain: 0.6 })
  },
  tick(kit) {
    hiss(kit, { from: 3800, q: 5, duration: 0.018, gain: 0.3 })
  },
  shatter(kit) {
    hiss(kit, { type: "highpass", from: 3000, to: 5200, duration: 0.28, gain: 0.4 })
    for (let i = 0; i < 6; i++)
      note(kit, 9 + Math.floor(Math.random() * 8), { at: i * 0.035, duration: 0.2, gain: 0.07 })
  },
  chime(kit) {
    note(kit, 4, { duration: 1.1, gain: 0.2 })
    note(kit, 8, { at: 0.02, duration: 0.8, gain: 0.07 })
  },
  thunder(kit) {
    hiss(kit, { type: "lowpass", from: 1800, to: 120, attack: 0.01, duration: 1.3, gain: 0.8 })
    slide(kit, { at: 0.05, from: 80, to: 34, duration: 0.9, gain: 0.5 })
  },
  lock(kit) {
    clack(kit, 0, 0.35)
    clack(kit, 0.09, 0.5)
  },
  rune(kit) {
    note(kit, 2, { duration: 0.5, gain: 0.14 })
    hiss(kit, { from: 1200, to: 3000, attack: 0.05, duration: 0.25, gain: 0.14 })
  },
} satisfies Record<string, (kit: Kit) => void>

export type SfxName = keyof typeof recipes

export const sfxNames = Object.keys(recipes) as SfxName[]
export const sfxVoices = Object.keys(voices) as SfxVoice[]

/** Schedules a sound on any audio context, including an OfflineAudioContext. */
export function renderSfx(
  context: BaseAudioContext,
  output: AudioNode,
  name: SfxName,
  voiceName: SfxVoice = "manuscript"
) {
  const voice: Voice = voices[voiceName]
  const bus = context.createGain()
  bus.connect(output)

  const send = context.createGain()
  send.gain.value = voice.reverb
  bus.connect(send).connect(roomFor(context, output))

  recipes[name]({ context, out: bus, voice, start: context.currentTime + 0.005 })
  return bus
}

// --- playback ---------------------------------------------------------------

const STORAGE_KEY = "fantasi-sfx"
const listeners = new Set<() => void>()
const lastPlayed = new Map<SfxName, number>()

let enabled: boolean | undefined
let volume = 0.5
let live: { context: AudioContext; master: GainNode } | undefined

export function isSfxEnabled() {
  if (enabled === undefined) {
    try {
      enabled = localStorage.getItem(STORAGE_KEY) !== "off"
    } catch {
      enabled = true
    }
  }
  return enabled
}

/** Turns every Fantasi sound on or off, and remembers it in this browser. */
export function setSfxEnabled(next: boolean) {
  enabled = next
  try {
    localStorage.setItem(STORAGE_KEY, next ? "on" : "off")
  } catch {
    // Private browsing: the choice just won't be remembered.
  }
  if (live) live.master.gain.value = next ? volume : 0
  listeners.forEach((listener) => listener())
}

/** Sets the overall volume, from 0 to 1. */
export function setSfxVolume(next: number) {
  volume = Math.min(Math.max(next, 0), 1)
  if (live && isSfxEnabled()) live.master.gain.value = volume
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** Whether sound is on, plus the setter. Re-renders when it changes. */
export function useSfx() {
  const on = useSyncExternalStore(subscribe, isSfxEnabled, () => true)
  return [on, setSfxEnabled] as const
}

function output() {
  if (!live) {
    const context = new AudioContext()
    const master = context.createGain()
    master.gain.value = volume
    const limiter = context.createDynamicsCompressor()
    limiter.threshold.value = -10
    limiter.ratio.value = 12
    master.connect(limiter).connect(context.destination)
    live = { context, master }
  }
  return live
}

function voiceFor(element: Element | null | undefined): SfxVoice {
  const name = getComputedStyle(element ?? document.documentElement)
    .getPropertyValue("--realm-voice")
    .trim()
  return name in voices ? (name as SfxVoice) : "manuscript"
}

function isOnScreen(element: Element) {
  const box = element.getBoundingClientRect()
  return box.bottom > 0 && box.top < window.innerHeight && box.width > 0
}

const nothing = () => {}

/**
 * Plays a sound in the voice of the realm around `element`.
 * Returns a function that stops it early.
 *
 * Pass `auto` for sounds the user did not trigger directly. They are skipped
 * while the element is off screen or the tab is in the background.
 */
export function playSfx(
  name: SfxName,
  element?: Element | null,
  { auto = false }: { auto?: boolean } = {}
): () => void {
  if (typeof window === "undefined" || !isSfxEnabled()) return nothing
  // Browsers block audio before the first interaction; don't queue it up.
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return nothing
  if (auto && (document.hidden || (element && !isOnScreen(element)))) return nothing

  const now = performance.now()
  if (now - (lastPlayed.get(name) ?? -Infinity) < 30) return nothing
  lastPlayed.set(name, now)

  try {
    const { context, master } = output()
    if (context.state === "suspended") void context.resume()
    const bus = renderSfx(context, master, name, voiceFor(element))
    const cleanup = window.setTimeout(() => bus.disconnect(), 8000)
    return () => {
      bus.gain.setTargetAtTime(0, context.currentTime, 0.03)
      window.clearTimeout(cleanup)
      window.setTimeout(() => bus.disconnect(), 250)
    }
  } catch {
    // No audio device or no Web Audio: the interface still works silently.
    return nothing
  }
}
