/*
 * Particles and impact for Fantasi components.
 * Everything is drawn on one shared canvas that only exists while something is
 * moving. The realm around the element decides what flies off it: gold leaf,
 * leaves, stars or embers. Nothing runs under prefers-reduced-motion.
 */

type Shape = "flake" | "leaf" | "star" | "ember" | "disc" | "chip" | "smoke" | "streak" | "ring"

type Particle = {
  shape: Shape
  color: string
  x: number
  y: number
  vx: number
  vy: number
  gravity: number
  drag: number
  size: number
  grow: number
  angle: number
  spin: number
  sway: number
  age: number
  life: number
}

type RealmStyle = { shape: Shape; colors: string[]; gravity: number; drag: number; sway: number }

const realmStyles: Record<string, RealmStyle> = {
  manuscript: { shape: "flake", colors: ["gold", "metal", "vermilion", "lapis"], gravity: 420, drag: 2.4, sway: 26 },
  epic: { shape: "leaf", colors: ["verdigris", "gold", "metal", "verdigris-ink"], gravity: 120, drag: 2.8, sway: 60 },
  celestial: { shape: "star", colors: ["gold", "metal", "lapis-ink", "amethyst-ink"], gravity: 60, drag: 3.2, sway: 14 },
  grim: { shape: "ember", colors: ["vermilion", "vermilion-ink", "gold"], gravity: -110, drag: 2.6, sway: 34 },
}

export type FxName =
  | "burst"
  | "sparks"
  | "motes"
  | "puff"
  | "coins"
  | "crumble"
  | "fanfare"
  | "ring"

export const fxNames: FxName[] = ["burst", "sparks", "motes", "puff", "coins", "crumble", "fanfare", "ring"]

const LIMIT = 700
let particles: Particle[] = []
let canvas: HTMLCanvasElement | undefined
let frame = 0
let previous = 0

const between = (low: number, high: number) => low + Math.random() * (high - low)
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]

export function prefersReducedMotion() {
  return typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function draw(context: CanvasRenderingContext2D, p: Particle) {
  const t = p.age / p.life
  const s = p.size * (1 + p.grow * t)
  context.save()
  context.translate(p.x, p.y)
  context.fillStyle = context.strokeStyle = p.color
  context.globalAlpha = Math.min(1, (1 - t) * 1.8)

  switch (p.shape) {
    case "flake":
      context.rotate(p.angle)
      // Turning edge-on makes flat leaf flicker.
      context.scale(1, Math.cos(p.angle * 2.3))
      context.beginPath()
      context.moveTo(-s, -s * 0.5)
      context.lineTo(s * 0.7, -s * 0.8)
      context.lineTo(s, s * 0.5)
      context.lineTo(-s * 0.4, s * 0.8)
      context.fill()
      break
    case "leaf":
      context.rotate(p.angle)
      context.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(p.angle * 1.7)))
      context.beginPath()
      context.moveTo(-s * 1.4, 0)
      context.quadraticCurveTo(0, -s, s * 1.4, 0)
      context.quadraticCurveTo(0, s, -s * 1.4, 0)
      context.fill()
      break
    case "star": {
      const r = s * (0.8 + 0.5 * Math.sin(p.age * 18 + p.angle))
      context.beginPath()
      for (let i = 0; i < 8; i++) {
        const radius = i % 2 ? r * 0.28 : r * 1.5
        context.lineTo(Math.cos((i * Math.PI) / 4) * radius, Math.sin((i * Math.PI) / 4) * radius)
      }
      context.fill()
      break
    }
    case "ember":
      context.shadowColor = p.color
      context.shadowBlur = 8
      context.beginPath()
      context.arc(0, 0, s * 0.6 * (1 - t * 0.6), 0, 7)
      context.fill()
      break
    case "disc":
      context.rotate(0.3)
      context.scale(Math.cos(p.angle), 1)
      context.beginPath()
      context.arc(0, 0, s, 0, 7)
      context.fill()
      context.globalAlpha *= 0.35
      context.fillStyle = "#000"
      context.beginPath()
      context.arc(0, 0, s * 0.62, 0, 7)
      context.fill()
      break
    case "chip":
      context.rotate(p.angle)
      context.beginPath()
      context.moveTo(-s, s * 0.6)
      context.lineTo(-s * 0.3, -s)
      context.lineTo(s, s * 0.3)
      context.fill()
      break
    case "smoke":
      context.globalAlpha = 0.28 * (1 - t)
      context.beginPath()
      context.arc(0, 0, s, 0, 7)
      context.fill()
      break
    case "streak":
      context.lineWidth = p.size
      context.lineCap = "round"
      context.beginPath()
      context.moveTo(0, 0)
      context.lineTo(-p.vx * 0.035, -p.vy * 0.035)
      context.stroke()
      break
    case "ring":
      context.lineWidth = 3 * (1 - t) + 0.5
      context.beginPath()
      context.arc(0, 0, s, 0, 7)
      context.stroke()
  }
  context.restore()
}

function tick(now: number) {
  if (!canvas) return
  const context = canvas.getContext("2d")!
  const dt = Math.min((now - previous) / 1000, 0.04)
  previous = now

  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  const width = Math.round(window.innerWidth * ratio)
  const height = Math.round(window.innerHeight * ratio)
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width
    canvas.height = height
  }
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  context.clearRect(0, 0, window.innerWidth, window.innerHeight)

  particles = particles.filter((p) => (p.age += dt) < p.life)
  for (const p of particles) {
    if (p.age < 0) continue
    const slow = Math.exp(-p.drag * dt)
    p.vx *= slow
    p.vy = p.vy * slow + p.gravity * dt
    p.x += (p.vx + Math.sin(p.age * 5 + p.angle) * p.sway) * dt
    p.y += p.vy * dt
    p.angle += p.spin * dt
    draw(context, p)
  }

  if (particles.length > 0) {
    frame = requestAnimationFrame(tick)
  } else {
    canvas.remove()
    canvas = undefined
    frame = 0
  }
}

function start() {
  if (!canvas) {
    canvas = document.createElement("canvas")
    canvas.setAttribute("aria-hidden", "true")
    canvas.style.cssText =
      "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483000"
    document.body.append(canvas)
  }
  if (!frame) {
    previous = performance.now()
    frame = requestAnimationFrame(tick)
  }
}

/**
 * Throws particles off an element, styled by the realm around it.
 *
 * `color` is a pigment name such as "gold", or any CSS color.
 * `at` is a viewport point; it defaults to the middle of the element.
 */
export function playFx(
  name: FxName,
  element: Element | null | undefined,
  { color, amount = 1, at }: { color?: string; amount?: number; at?: { x: number; y: number } } = {}
) {
  if (!element || prefersReducedMotion() || document.hidden) return
  const box = element.getBoundingClientRect()
  if (box.bottom < -80 || box.top > window.innerHeight + 80) return

  const css = getComputedStyle(element)
  const pigment = (token: string) => css.getPropertyValue(`--${token}`).trim() || token
  const realm = realmStyles[css.getPropertyValue("--realm-voice").trim()] ?? realmStyles.manuscript
  const colors = color ? [pigment(color), pigment(color), pigment("gold")] : realm.colors.map(pigment)
  const x = at?.x ?? box.left + box.width / 2
  const y = at?.y ?? box.top + box.height / 2
  const reach = Math.min(Math.max(box.width, box.height), 260)

  const add = (count: number, make: (i: number) => Partial<Particle>) => {
    for (let i = 0; i < Math.round(count * amount) && particles.length < LIMIT; i++)
      particles.push({
        shape: realm.shape, color: pick(colors), x, y, vx: 0, vy: 0,
        gravity: realm.gravity, drag: realm.drag, sway: realm.sway,
        size: between(3, 6), grow: 0, angle: between(0, 6.28), spin: between(-7, 7),
        age: 0, life: between(0.7, 1.4), ...make(i),
      })
  }
  const fling = (low: number, high: number, from = 0, to = Math.PI * 2) => {
    const angle = between(from, to)
    const speed = between(low, high)
    return { vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed }
  }

  switch (name) {
    case "burst":
      add(1, () => ({ shape: "ring", size: reach * 0.25, grow: 2.2, life: 0.45, gravity: 0, sway: 0, color: colors[0] }))
      add(30, () => fling(120, 260 + reach * 2.2))
      break
    case "ring":
      add(1, () => ({ shape: "ring", size: reach * 0.3, grow: 1.8, life: 0.5, gravity: 0, sway: 0, color: colors[0] }))
      break
    case "sparks":
      add(16, () => ({ ...fling(220, 640), shape: "streak", size: between(1.5, 3), gravity: 500, drag: 4, sway: 0, life: between(0.2, 0.5) }))
      break
    case "motes":
      add(16, () => ({
        x: between(box.left, box.right), y: between(box.top + box.height * 0.4, box.bottom),
        vy: between(-140, -50), gravity: -30, drag: 0.8, size: between(2, 4.5), age: between(-0.4, 0), life: between(0.8, 1.6),
      }))
      break
    case "puff":
      add(12, () => ({
        ...fling(20, 110), shape: "smoke", color: pigment(color ?? "muted-foreground"),
        size: between(6, 13), grow: 1.8, gravity: -40, drag: 2, sway: 8, life: between(0.6, 1.2),
      }))
      break
    case "coins":
      add(14, () => ({
        ...fling(260, 520, -2.4, -0.74), shape: "disc", color: pick([pigment("gold"), pigment("gold"), pigment("gold-ink")]),
        size: between(5, 8), gravity: 1300, drag: 0.4, sway: 0, spin: between(8, 16), life: between(0.7, 1),
      }))
      break
    case "crumble":
      add(18, () => ({
        x: between(box.left, box.right), y: between(box.top, box.bottom), ...fling(30, 170, -3, -0.1), shape: "chip",
        color: pigment(color ?? pick(["muted-foreground", "border", "input"])), size: between(3, 8), gravity: 1100, drag: 0.3, sway: 0, life: between(0.5, 0.9),
      }))
      break
    case "fanfare":
      add(90, (i) => ({
        x: box.left + (i % 2 ? box.width : 0), y: box.bottom,
        ...fling(420, 1050, i % 2 ? -2.5 : -1.25, i % 2 ? -1.9 : -0.64),
        gravity: Math.max(realm.gravity, 260), drag: 1.5, size: between(4, 8), age: between(-0.35, 0), life: between(1.6, 2.8),
      }))
  }
  start()
}

/** A short rattle for hits, refusals and slammed doors. */
export function shake(element: Element | null | undefined, strength = 6) {
  if (!element || prefersReducedMotion()) return
  const steps = [0, 1, -0.8, 0.6, -0.4, 0.2, 0]
  element.animate(
    steps.map((step, i) => ({ translate: `${step * strength}px ${(i % 2 ? -0.35 : 0.35) * step * strength}px` })),
    { duration: 340, easing: "ease-out" }
  )
}

/** Squash and spring back, for things that were just pressed, filled or won. */
export function pop(element: Element | null | undefined, amount = 0.14) {
  if (!element || prefersReducedMotion()) return
  element.animate(
    [
      { scale: "1 1" },
      { scale: `${1 + amount * 0.6} ${1 - amount}`, offset: 0.22 },
      { scale: `${1 - amount * 0.4} ${1 + amount * 0.7}`, offset: 0.52 },
      { scale: "1 1" },
    ],
    { duration: 420, easing: "ease-out" }
  )
}

/**
 * onPointerMove handler that tells CSS where the light is.
 * Sets --gleam-x and --gleam-y (percent) for realm-gleam, and --tilt-x and
 * --tilt-y (-1 to 1) for elements that lean toward the pointer.
 */
export function gleam(event: { currentTarget: Element; clientX: number; clientY: number }) {
  const box = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - box.left) / box.width
  const y = (event.clientY - box.top) / box.height
  const { style } = event.currentTarget as HTMLElement
  style.setProperty("--gleam-x", `${x * 100}%`)
  style.setProperty("--gleam-y", `${y * 100}%`)
  if (prefersReducedMotion()) return
  style.setProperty("--tilt-x", String(x * 2 - 1))
  style.setProperty("--tilt-y", String(y * 2 - 1))
}

/** onPointerLeave handler that lets a tilted element settle. */
export function settle(event: { currentTarget: Element }) {
  const { style } = event.currentTarget as HTMLElement
  style.setProperty("--tilt-x", "0")
  style.setProperty("--tilt-y", "0")
}
