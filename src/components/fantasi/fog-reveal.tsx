import * as React from "react"

import { playFx } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

/** Wipe the fog away with the pointer, or lift it all with the button. */
function FogReveal({
  revealed: revealedProp,
  defaultRevealed = false,
  onReveal,
  threshold = 0.5,
  brush = 46,
  revealLabel = "Lift the fog",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  revealed?: boolean
  defaultRevealed?: boolean
  onReveal?: () => void
  /** Share of the fog to wipe before the rest clears by itself. */
  threshold?: number
  /** Radius of the wiping hand, in pixels. */
  brush?: number
  revealLabel?: string
}) {
  const [inner, setInner] = React.useState(defaultRevealed)
  const revealed = revealedProp ?? inner
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const last = React.useRef<{ x: number; y: number } | null>(null)
  const cleared = React.useRef(new Set<number>())

  React.useEffect(() => {
    const node = canvas.current
    if (!node || revealed) return

    function paint() {
      const { width, height } = node!.getBoundingClientRect()
      node!.width = width
      node!.height = height
      cleared.current.clear()
      const context = node!.getContext("2d")!
      const css = getComputedStyle(node!)
      const [base, dark] = ["popover", "border"].map((name) => css.getPropertyValue(`--${name}`))
      context.fillStyle = base
      context.fillRect(0, 0, width, height)
      for (let i = 0; i < 80; i++) {
        const x = Math.random() * width
        const y = Math.random() * height
        const radius = 30 + Math.random() * 80
        const puff = context.createRadialGradient(x, y - radius * 0.3, 0, x, y, radius)
        puff.addColorStop(0, i % 3 ? "#fff" : dark)
        puff.addColorStop(1, "transparent")
        context.globalAlpha = i % 3 ? 0.16 : 0.5
        context.fillStyle = puff
        context.fillRect(x - radius, y - radius, radius * 2, radius * 2)
      }
      context.globalAlpha = 1
    }

    const observer = new ResizeObserver(paint)
    observer.observe(node)
    return () => observer.disconnect()
  }, [revealed])

  function lift() {
    playSfx("whoosh", canvas.current)
    playFx("puff", canvas.current, { amount: 2 })
    playFx("motes", canvas.current)
    setInner(true)
    onReveal?.()
  }

  function wipe(event: React.PointerEvent<HTMLCanvasElement>) {
    if (revealed) return
    const node = event.currentTarget
    const context = node.getContext("2d")!
    const box = node.getBoundingClientRect()
    const to = { x: event.clientX - box.left, y: event.clientY - box.top }
    const from = last.current ?? to
    last.current = to

    context.globalCompositeOperation = "destination-out"
    const steps = Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / (brush / 3)) || 1
    for (let i = 1; i <= steps; i++) {
      const x = from.x + ((to.x - from.x) * i) / steps
      const y = from.y + ((to.y - from.y) * i) / steps
      const hole = context.createRadialGradient(x, y, brush * 0.25, x, y, brush)
      hole.addColorStop(0, "#000")
      hole.addColorStop(1, "transparent")
      context.fillStyle = hole
      context.fillRect(x - brush, y - brush, brush * 2, brush * 2)
      // A coarse grid is enough to know how much is gone.
      for (let c = 0; c < 200; c++) {
        const cx = ((c % 20) + 0.5) * (box.width / 20)
        const cy = (Math.floor(c / 20) + 0.5) * (box.height / 10)
        if (Math.hypot(cx - x, cy - y) < brush * 0.7) cleared.current.add(c)
      }
    }
    context.globalCompositeOperation = "source-over"
    if (cleared.current.size / 200 >= threshold) lift()
  }

  return (
    <div
      data-slot="fantasi-fog-reveal"
      data-state={revealed ? "revealed" : "hidden"}
      className={cn("relative isolate w-full", className)}
      {...props}
    >
      <div inert={!revealed}>{children}</div>
      <canvas
        ref={canvas}
        aria-hidden
        onPointerDown={wipe}
        onPointerMove={wipe}
        onPointerLeave={() => {
          last.current = null
        }}
        className={cn(
          "absolute -inset-4 size-[calc(100%+32px)] cursor-grab touch-pan-y rounded-[28px] blur-[3px] transition-[opacity,scale] duration-1000 ease-out motion-reduce:transition-none",
          revealed && "pointer-events-none scale-110 opacity-0"
        )}
      />
      {revealed ? null : (
        <button
          type="button"
          onClick={lift}
          className="notch notch-metal absolute! bottom-4 left-1/2 z-10 -translate-x-1/2 cursor-pointer whitespace-nowrap px-6 py-2 font-semibold text-button-ink outline-none [--edge-w:1.500px] [--edge:var(--metal)] [--fill:var(--button)] [--notch:8px] hover:brightness-105 focus-visible:[--edge-w:3px] focus-visible:[--edge:var(--ring)]"
        >
          {revealLabel}
        </button>
      )}
    </div>
  )
}

export { FogReveal }
