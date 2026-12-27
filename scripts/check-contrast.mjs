// Fails when text in any realm drops below WCAG AA contrast.
import { realms } from "./theme.mjs"

const channel = (value) => {
  const c = value / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16)))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

const failures = []
for (const [id, realm] of Object.entries(realms)) {
  for (const mode of ["light", "dark"]) {
    const c = { ...realm[mode].base, ...realm[mode].pigments, white: "#ffffff" }
    const check = (text, surface, minimum = 4.5) => {
      const ratio = contrast(c[text], c[surface])
      if (ratio < minimum)
        failures.push(`${id}/${mode}: ${text} on ${surface} is ${ratio.toFixed(2)}, needs ${minimum}`)
    }
    for (const surface of ["background", "card", "popover", "muted"]) {
      check("foreground", surface)
      check("muted-foreground", surface)
    }
    for (const name of ["metal", "gold", "vermilion", "verdigris", "lapis", "amethyst"]) {
      for (const surface of ["background", "card", "popover"]) check(`${name}-ink`, surface)
      const text = name === "metal" || name === "gold" ? "ink" : "white"
      check(text, name)
    }
    check("button-ink", "button")
    check("ink", "vellum")
    for (const surface of ["background", "card"]) check("ring", surface, 3)
  }
}

if (failures.length > 0) {
  console.error(failures.join("\n"))
  process.exit(1)
}
console.log("Contrast: every realm passes")
