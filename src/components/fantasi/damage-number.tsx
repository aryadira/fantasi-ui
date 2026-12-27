import * as React from "react"

import { playFx, prefersReducedMotion, shake } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

type DamageKind = "hit" | "crit" | "heal" | "miss" | "poison" | "mana"

const kinds: Record<DamageKind, { color: string; size: number; sign: string }> = {
  hit: { color: "vermilion", size: 32, sign: "" },
  crit: { color: "gold", size: 56, sign: "" },
  heal: { color: "verdigris", size: 32, sign: "+" },
  miss: { color: "muted-foreground", size: 24, sign: "" },
  poison: { color: "amethyst", size: 26, sign: "" },
  mana: { color: "lapis", size: 28, sign: "+" },
}

type DamageOptions = {
  kind?: DamageKind
  /** Particles, a shake and a sound along with the number. */
  impact?: boolean
  /** Viewport point to throw from. Defaults to the element's upper half. */
  at?: { x: number; y: number }
}

function lettering(kind: DamageKind, pigment: (name: string) => string) {
  const { color, size } = kinds[kind]
  const edge = `color-mix(in oklab, ${pigment(color)} 45%, black)`
  return {
    fontSize: `${size}px`,
    fontWeight: "700",
    lineHeight: "1",
    whiteSpace: "nowrap",
    color: `color-mix(in oklab, ${pigment(color)} 38%, white)`,
    WebkitTextStroke: `${size / 8}px ${edge}`,
    paintOrder: "stroke fill",
    textShadow: `0 0 ${size / 3}px ${pigment(color)}`,
  }
}

/** Throws a number off any element, in the lettering and pigments of its realm. */
function throwNumber(
  element: Element | null | undefined,
  value: string | number,
  { kind = "hit", impact = true, at }: DamageOptions = {}
) {
  if (!element) return
  const css = getComputedStyle(element)
  const box = element.getBoundingClientRect()
  const { color, sign } = kinds[kind]
  const rises = kind === "heal" || kind === "mana"

  const node = document.createElement("span")
  node.setAttribute("aria-hidden", "true")
  node.textContent = `${sign}${value}`
  Object.assign(node.style, lettering(kind, (name) => css.getPropertyValue(`--${name}`).trim() || "currentColor"), {
    position: "fixed",
    pointerEvents: "none",
    zIndex: "2147482000",
    transform: "translate(-50%, -50%)",
    left: `${at?.x ?? box.left + box.width * (0.35 + Math.random() * 0.3)}px`,
    top: `${at?.y ?? box.top + box.height * 0.32}px`,
    fontFamily: css.getPropertyValue("--realm-font-display"),
  })
  document.body.append(node)

  const side = (Math.random() - 0.5) * 110
  const frames: Keyframe[] = prefersReducedMotion()
    ? [{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }]
    : rises
      ? [
          { translate: "0 14px", scale: 0.6, opacity: 0 },
          { translate: "0 -14px", scale: 1.1, opacity: 1, offset: 0.25 },
          { translate: "0 -76px", scale: 1, opacity: 0 },
        ]
      : [
          { translate: "0 0", scale: 0.4, opacity: 1 },
          { translate: `${side * 0.4}px -58px`, scale: kind === "crit" ? 1.45 : 1.15, opacity: 1, offset: 0.24, easing: "ease-in" },
          { translate: `${side * 0.6}px -52px`, scale: 1, opacity: 1, offset: 0.55, easing: "ease-in" },
          { translate: `${side}px 26px`, scale: 0.85, opacity: 0 },
        ]
  node.animate(frames, { duration: kind === "crit" ? 1300 : 950, easing: "ease-out" }).onfinish = () => node.remove()

  if (!impact) return
  playSfx(kind === "crit" ? "clash" : rises ? "heal" : kind === "miss" ? "whoosh" : "hit", element)
  if (kind === "miss") return
  playFx(kind === "crit" ? "burst" : rises ? "motes" : "sparks", element, { color })
  if (!rises) shake(element, kind === "crit" ? 11 : 5)
}

/** The same lettering at rest, for logs and summaries. */
function DamageNumber({
  kind = "hit",
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"span"> & { kind?: DamageKind }) {
  return (
    <span
      data-slot="fantasi-damage-number"
      className={cn("inline-block font-display", className)}
      style={{ ...lettering(kind, (name) => `var(--${name})`), ...style } as React.CSSProperties}
      {...props}
    >
      {kinds[kind].sign}
      {children}
    </span>
  )
}

export { DamageNumber, throwNumber, type DamageKind }
