import * as React from "react"

import { prefersReducedMotion } from "@/lib/fantasy-fx"
import { cn } from "@/lib/utils"

type EmberKind = "embers" | "stars" | "leaves" | "flakes"

const kinds: Record<EmberKind, { colors: string[]; rise: number; drift: number; size: number }> = {
  embers: { colors: ["--gold", "--vermilion", "--vermilion"], rise: -22, drift: 10, size: 1.8 },
  stars: { colors: ["--gold", "--metal", "--vellum"], rise: -5, drift: 4, size: 4.5 },
  leaves: { colors: ["--verdigris", "--gold", "--wood"], rise: 20, drift: 16, size: 6 },
  flakes: { colors: ["--gold", "--metal"], rise: 12, drift: 9, size: 3 },
}
const voices: Record<string, EmberKind> = { celestial: "stars", epic: "leaves", grim: "embers", manuscript: "flakes" }

type Speck = { x: number; y: number; phase: number; pace: number; size: number; color: string }

function drawSpeck(context: CanvasRenderingContext2D, kind: EmberKind, size: number) {
  context.beginPath()
  if (kind === "stars") {
    context.moveTo(0, -size)
    for (let i = 1; i <= 4; i++) {
      const angle = (i * Math.PI) / 2 - Math.PI / 2
      context.quadraticCurveTo(0, 0, Math.cos(angle) * size, Math.sin(angle) * size)
    }
  } else if (kind === "leaves") {
    context.moveTo(-size, 0)
    context.quadraticCurveTo(0, -size * 0.8, size, 0)
    context.quadraticCurveTo(0, size * 0.8, -size, 0)
  } else if (kind === "flakes") {
    context.rect(-size / 2, -size / 2, size, size)
  } else {
    context.arc(0, 0, size, 0, Math.PI * 2)
  }
  context.fill()
}

/** Drifting stars, leaves, embers or gold flakes behind its children. The realm picks which. */
function EmberField({
  kind: kindProp,
  density = 1,
  speed = 1,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Defaults to the particles of the current realm. */
  kind?: EmberKind
  density?: number
  speed?: number
}) {
  const canvas = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const node = canvas.current!
    const context = node.getContext("2d")!
    const still = prefersReducedMotion()
    let specks: Speck[] = []
    let kind: EmberKind = "stars"
    let frame = 0
    let before = 0
    let visible = false

    function sow() {
      const { width, height } = node.getBoundingClientRect()
      const ratio = Math.min(devicePixelRatio, 2)
      node.width = width * ratio
      node.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      const css = getComputedStyle(node)
      kind = kindProp ?? voices[css.getPropertyValue("--realm-voice").trim().replace(/["']/g, "")] ?? "stars"
      const { colors, size } = kinds[kind]
      specks = Array.from({ length: Math.min(Math.round(((width * height) / 5200) * density), 220) }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        phase: Math.random() * 6.28,
        pace: 0.5 + Math.random(),
        size: size * (0.45 + Math.random() * 0.9),
        color: css.getPropertyValue(colors[i % colors.length]),
      }))
      draw(performance.now(), 0)
    }

    function draw(now: number, delta: number) {
      const width = node.clientWidth
      const height = node.clientHeight
      const { rise, drift } = kinds[kind]
      context.clearRect(0, 0, width, height)
      for (const speck of specks) {
        const swing = now / 1400 * speck.pace + speck.phase
        speck.y = (speck.y + rise * speck.pace * speed * delta + height + 20) % (height + 20)
        speck.x = (speck.x + Math.sin(swing) * drift * speed * delta + width) % width
        context.save()
        context.translate(speck.x, speck.y - 10)
        if (kind === "leaves" || kind === "flakes") context.rotate(swing)
        if (kind === "flakes") context.scale(1, Math.cos(swing * 2))
        context.globalAlpha = kind === "leaves" ? 0.8 : 0.35 + 0.6 * Math.abs(Math.sin(swing))
        context.fillStyle = speck.color
        if (kind === "embers" || kind === "stars") {
          context.shadowColor = speck.color
          context.shadowBlur = 8
        }
        drawSpeck(context, kind, speck.size)
        context.restore()
      }
    }

    function tick(now: number) {
      draw(now, Math.min((now - before) / 1000, 0.05))
      before = now
      frame = requestAnimationFrame(tick)
    }

    function update() {
      cancelAnimationFrame(frame)
      if (!visible || document.hidden || still) return
      before = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const size = new ResizeObserver(sow)
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    // The realm and the light mode both change the pigments.
    const theme = new MutationObserver(sow)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-realm"] })
    size.observe(node)
    sight.observe(node)
    document.addEventListener("visibilitychange", update)
    return () => {
      cancelAnimationFrame(frame)
      size.disconnect()
      sight.disconnect()
      theme.disconnect()
      document.removeEventListener("visibilitychange", update)
    }
  }, [density, kindProp, speed])

  return (
    <div data-slot="fantasy-ember-field" className={cn("relative isolate overflow-hidden", className)} {...props}>
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 -z-10 size-full" />
      {children}
    </div>
  )
}

export { EmberField, type EmberKind }
