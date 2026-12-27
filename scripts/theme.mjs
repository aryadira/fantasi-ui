// Single source of truth for every Fantasi realm (theme).
// build-registry.mjs turns this into src/styles/fantasi.css (used by the docs)
// and into the `theme` and `realm*` registry items (used by the shadcn CLI).
//
// Each realm has:
//   structure  shape, ornaments, fonts and tempo; the same in light and dark
//   light/dark base     the shadcn tokens
//              pigments the extra colors components rely on

const svg = (width, height, body) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>${body}</svg>`
  ).replace(/%20/g, " ").replace(/%3D/g, "=").replace(/%2F/g, "/").replace(/%3A/g, ":")}")`

const STAR = "M5 0C5.5 3.4 6.6 4.5 10 5 6.6 5.5 5.5 6.6 5 10 4.5 6.6 3.4 5.5 0 5 3.4 4.5 4.5 3.4 5 0Z"

export const manuscript = {
  fonts: ["@fontsource-variable/grenze-gotisch"],
  structure: {
    "realm-voice": "manuscript",
    "realm-font-display": '"Grenze Gotisch Variable", "Iowan Old Style", Georgia, serif',
    "realm-font-body": '"Grenze", "Iowan Old Style", Georgia, serif',
    // Corners are described per diagonal: a = top-left/bottom-right, b = the other two.
    "realm-scoop": "1",
    "realm-round-a": "0",
    "realm-round-b": "0",
    "realm-round-max": "999px",
    "realm-cut-a": "0",
    "realm-cut-b": "0",
    "realm-point": "9px",
    "realm-banner": "10px",
    "realm-tempo": "1",
    "realm-pip": svg(10, 10, "<path d='M5 0l5 5-5 5-5-5z'/>"),
    "realm-ornament": svg(10, 10, "<path d='M5 0l5 5-5 5-5-5z'/>"),
    "realm-ornament-size": "10px",
    "realm-ornament-inset": "-1.5px",
    "realm-divider": svg(72, 16, "<path d='M36 1l8 7-8 7-8-7zM14 5l4 3-4 3-4-3zM58 5l4 3-4 3-4-3zM0 7.5h8v1H0zM20 7.5h6v1h-6zM46 7.5h6v1h-6zM64 7.5h8v1h-8z'/>"),
    "realm-line-end": "currentColor",
  },
  light: {
    base: {
      background: "#dbdfd2",
      foreground: "#1a2b2e",
      card: "#e9eadd",
      popover: "#f0f0e5",
      primary: "#d2a036",
      secondary: "#c9d0c3",
      muted: "#ccd3c6",
      "muted-foreground": "#445655",
      accent: "#c3ccbe",
      border: "#98a69a",
      input: "#7d8d83",
      ring: "#3450a8",
      radius: "0.25rem",
    },
    pigments: {
      metal: "#d2a036",
      "metal-ink": "#74500a",
      gold: "#d2a036",
      "gold-ink": "#74500a",
      vermilion: "#bf391c",
      "vermilion-ink": "#a02d14",
      verdigris: "#2f7f6b",
      "verdigris-ink": "#1c6151",
      lapis: "#3450a8",
      "lapis-ink": "#2c4593",
      amethyst: "#7b4794",
      "amethyst-ink": "#693a81",
      vellum: "#f1e8cc",
      ink: "#1a2b2e",
      wood: "#6a4526",
    },
  },
  dark: {
    base: {
      background: "#0e1d20",
      foreground: "#e8e5d6",
      card: "#15292c",
      popover: "#1a3134",
      primary: "#dcae48",
      secondary: "#21393c",
      muted: "#1d3538",
      "muted-foreground": "#a2b5ae",
      accent: "#274245",
      border: "#36524f",
      input: "#5a7772",
      ring: "#e5be67",
    },
    pigments: {
      metal: "#dcae48",
      "metal-ink": "#e5be67",
      gold: "#dcae48",
      "gold-ink": "#e5be67",
      vermilion: "#c8421f",
      "vermilion-ink": "#f38a6f",
      verdigris: "#35806b",
      "verdigris-ink": "#7bc8b0",
      lapis: "#4c69c6",
      "lapis-ink": "#9cb0f2",
      amethyst: "#8f59ac",
      "amethyst-ink": "#cda3e4",
      vellum: "#e3d8b6",
      ink: "#14262a",
      wood: "#7a5230",
    },
  },
}

export const epic = {
  fonts: ["@fontsource/uncial-antiqua", "@fontsource-variable/alegreya"],
  structure: {
    "realm-voice": "epic",
    "realm-font-display": '"Uncial Antiqua", "Iowan Old Style", Georgia, serif',
    "realm-font-body": '"Alegreya Variable", "Iowan Old Style", Georgia, serif',
    "realm-scoop": "0",
    "realm-round-a": "2.4",
    "realm-round-b": "0.3",
    "realm-round-max": "28px",
    "realm-cut-a": "0",
    "realm-cut-b": "0",
    "realm-point": "0px",
    "realm-banner": "0px",
    "realm-tempo": "1.3",
    "realm-pip": svg(10, 10, "<path d='M5 0C9 3 9 7 5 10 1 7 1 3 5 0Z'/>"),
    "realm-ornament": svg(40, 40, "<path d='M3 38C3 16 16 3 38 3' fill='none' stroke='#000' stroke-width='1.6' stroke-linecap='round'/><path d='M12 12c6 0 10 4 10 10-6 0-10-4-10-10ZM6 23c6-1 9 2 10 8-6 1-9-2-10-8ZM23 6c-1 6 2 9 8 10 1-6-2-9-8-10Z'/>"),
    "realm-ornament-size": "24px",
    "realm-ornament-inset": "7px",
    "realm-divider": svg(72, 16, "<path d='M0 8C10 8 12 2 21 2s12 12 21 12S60 8 72 8M0 8c10 0 12 6 21 6S33 2 42 2s18 6 30 6' fill='none' stroke='#000' stroke-width='1.4'/><path d='M21 5c3 2 3 4 0 6-3-2-3-4 0-6ZM43 5c3 2 3 4 0 6-3-2-3-4 0-6Z'/>"),
    "realm-line-end": "transparent",
  },
  light: {
    base: {
      background: "#dfe5ea",
      foreground: "#17281f",
      card: "#eff3f5",
      popover: "#f7f9fa",
      primary: "#a5bac5",
      secondary: "#cbd6da",
      muted: "#ced9dc",
      "muted-foreground": "#44574f",
      accent: "#c2d0d2",
      border: "#98aab0",
      input: "#75898f",
      ring: "#2b6a45",
      radius: "0.375rem",
    },
    pigments: {
      metal: "#a5bac5",
      "metal-ink": "#41606e",
      gold: "#d3b65a",
      "gold-ink": "#6a5312",
      vermilion: "#a63f2a",
      "vermilion-ink": "#8d321f",
      verdigris: "#2b6a45",
      "verdigris-ink": "#1f5536",
      lapis: "#35628a",
      "lapis-ink": "#294f72",
      amethyst: "#655088",
      "amethyst-ink": "#564375",
      vellum: "#eef0e2",
      ink: "#17281f",
      wood: "#5b4a35",
    },
  },
  dark: {
    base: {
      background: "#101c14",
      foreground: "#e3ebe3",
      card: "#17271c",
      popover: "#1c2f22",
      primary: "#c3d0d6",
      secondary: "#243829",
      muted: "#203326",
      "muted-foreground": "#a5b8a8",
      accent: "#2a4231",
      border: "#38503f",
      input: "#5f7b68",
      ring: "#c3d0d6",
    },
    pigments: {
      metal: "#c3d0d6",
      "metal-ink": "#b3c4cc",
      gold: "#d8bf6c",
      "gold-ink": "#e0ca80",
      vermilion: "#ad4a33",
      "vermilion-ink": "#ec9a83",
      verdigris: "#3c7d54",
      "verdigris-ink": "#8ccda2",
      lapis: "#3f7099",
      "lapis-ink": "#9cc4e4",
      amethyst: "#77609c",
      "amethyst-ink": "#c4b0e4",
      vellum: "#dfe3d0",
      ink: "#122018",
      wood: "#6d5a40",
    },
  },
}

export const celestial = {
  fonts: [
    "@fontsource/philosopher/400.css",
    "@fontsource/philosopher/700.css",
    "@fontsource-variable/nunito",
  ],
  structure: {
    "realm-voice": "celestial",
    "realm-font-display": '"Philosopher", "Trebuchet MS", sans-serif',
    "realm-font-body": '"Nunito Variable", "Trebuchet MS", sans-serif',
    "realm-scoop": "0",
    "realm-round-a": "3",
    "realm-round-b": "3",
    "realm-round-max": "22px",
    "realm-cut-a": "0",
    "realm-cut-b": "0",
    "realm-point": "0px",
    "realm-banner": "0px",
    "realm-tempo": "0.85",
    "realm-pip": svg(10, 10, `<path d='${STAR}'/>`),
    "realm-ornament": svg(10, 10, `<path d='${STAR}'/>`),
    "realm-ornament-size": "24px",
    "realm-ornament-inset": "-5.5px",
    "realm-divider": svg(72, 16, "<path d='M36 0c.8 5.5 2.5 7.2 8 8-5.5.8-7.2 2.5-8 8-.8-5.5-2.5-7.2-8-8 5.5-.8 7.2-2.5 8-8ZM0 7.5h14v1H0zM58 7.5h14v1H58z'/><circle cx='20' cy='8' r='2.2'/><circle cx='52' cy='8' r='2.2'/>"),
    "realm-line-end": "transparent",
  },
  light: {
    base: {
      background: "#d9e8f3",
      foreground: "#333c52",
      card: "#f8f2e6",
      popover: "#fdf9f0",
      primary: "#e3c07a",
      secondary: "#e6ddcb",
      muted: "#e4dccb",
      "muted-foreground": "#555d72",
      accent: "#ddd2bb",
      border: "#c2b79e",
      input: "#918872",
      ring: "#2f67a8",
      radius: "0.75rem",
    },
    pigments: {
      metal: "#e3c07a",
      "metal-ink": "#7c5b1c",
      gold: "#e8bd5e",
      "gold-ink": "#7c5a14",
      vermilion: "#c4482c",
      "vermilion-ink": "#a8371d",
      verdigris: "#237a6d",
      "verdigris-ink": "#1a6358",
      lapis: "#2f67a8",
      "lapis-ink": "#275890",
      amethyst: "#7a55b0",
      "amethyst-ink": "#68469a",
      vellum: "#fbf3df",
      ink: "#333c52",
      wood: "#7a5a3c",
    },
  },
  dark: {
    base: {
      background: "#1c2340",
      foreground: "#f0e9da",
      card: "#283153",
      popover: "#303a60",
      primary: "#dcc48f",
      secondary: "#38426b",
      muted: "#343e66",
      "muted-foreground": "#b9bdd2",
      accent: "#414c79",
      border: "#4e5985",
      input: "#7a85b0",
      ring: "#e6d09e",
    },
    pigments: {
      metal: "#dcc48f",
      "metal-ink": "#e6d09e",
      gold: "#ecc566",
      "gold-ink": "#f2d183",
      vermilion: "#c64c31",
      "vermilion-ink": "#ffa58c",
      verdigris: "#2a8475",
      "verdigris-ink": "#7fdcc8",
      lapis: "#3a75bc",
      "lapis-ink": "#a3cdfb",
      amethyst: "#8660c0",
      "amethyst-ink": "#d3b8fb",
      vellum: "#f3e9d2",
      ink: "#262e4a",
      wood: "#8a6846",
    },
  },
}

export const grim = {
  fonts: [
    "@fontsource/metamorphous",
    "@fontsource/spectral/400.css",
    "@fontsource/spectral/400-italic.css",
    "@fontsource/spectral/600.css",
  ],
  structure: {
    "realm-voice": "grim",
    "realm-font-display": '"Metamorphous", "Palatino Linotype", Palatino, serif',
    "realm-font-body": '"Spectral", "Palatino Linotype", Palatino, serif',
    "realm-scoop": "0",
    "realm-round-a": "0",
    "realm-round-b": "0",
    "realm-round-max": "0px",
    "realm-cut-a": "0",
    "realm-cut-b": "1",
    "realm-point": "0px",
    "realm-banner": "0px",
    "realm-tempo": "1.9",
    "realm-pip": svg(10, 10, "<path d='M5 0l2 5-2 5-2-5z'/>"),
    "realm-ornament": svg(40, 40, "<path d='M0 0L40 2 12 5 9 9 5 12 2 40Z'/>"),
    "realm-ornament-size": "30px",
    "realm-ornament-inset": "-3px",
    "realm-divider": svg(72, 16, "<path d='M0 8L31 7 36 0l5 7 31 1-31 1-5 7-5-7Z'/>"),
    "realm-line-end": "transparent",
  },
  light: {
    base: {
      background: "#bcb8b0",
      foreground: "#1b1815",
      card: "#cdc9c0",
      popover: "#d6d2ca",
      primary: "#9c8650",
      secondary: "#aeaa9f",
      muted: "#b0aba0",
      "muted-foreground": "#413d36",
      accent: "#a5a094",
      border: "#878175",
      input: "#6b655a",
      ring: "#6e1a12",
      radius: "0rem",
    },
    pigments: {
      metal: "#9c8650",
      "metal-ink": "#4b3d1b",
      gold: "#a68c46",
      "gold-ink": "#4d3e15",
      vermilion: "#7a1c13",
      "vermilion-ink": "#6e1a12",
      verdigris: "#3c5646",
      "verdigris-ink": "#2d4436",
      lapis: "#364766",
      "lapis-ink": "#2b3a56",
      amethyst: "#553a5e",
      "amethyst-ink": "#472f50",
      vellum: "#c9bea2",
      ink: "#13100d",
      wood: "#3b2c20",
    },
  },
  dark: {
    base: {
      background: "#0c0b0a",
      foreground: "#d2cbbd",
      card: "#151311",
      popover: "#1a1815",
      primary: "#a08a56",
      secondary: "#26221e",
      muted: "#211e1a",
      "muted-foreground": "#9a9285",
      accent: "#2d2823",
      border: "#3a342d",
      input: "#6a6155",
      ring: "#c2a96f",
    },
    pigments: {
      metal: "#a08a56",
      "metal-ink": "#b39c68",
      gold: "#b0924a",
      "gold-ink": "#c9ab62",
      vermilion: "#8a2318",
      "vermilion-ink": "#d9796a",
      verdigris: "#43604f",
      "verdigris-ink": "#93b5a0",
      lapis: "#40527a",
      "lapis-ink": "#9aaed6",
      amethyst: "#63456d",
      "amethyst-ink": "#bf9fca",
      vellum: "#b9ac8e",
      ink: "#0f0d0b",
      wood: "#3f2f22",
    },
  },
}

export const realms = { manuscript, epic, celestial, grim }

/** Fills in the shadcn tokens that always follow from the others. */
export function baseTokens({ base, pigments }) {
  return {
    ...base,
    "card-foreground": base.foreground,
    "popover-foreground": base.foreground,
    "primary-foreground": pigments.ink,
    "secondary-foreground": base.foreground,
    "accent-foreground": base.foreground,
    destructive: pigments.vermilion,
  }
}

// These point at inherited --realm-* variables so a realm can change them.
export const themeTokens = {
  "font-display": "var(--realm-font-display)",
  "animate-fantasi-wave": "fantasi-wave calc(3.2s * var(--realm-tempo, 1)) linear infinite",
  "animate-fantasi-bubble": "fantasi-bubble calc(2.8s * var(--realm-tempo, 1)) ease-in infinite",
  "animate-fantasi-flame": "fantasi-flame calc(900ms * var(--realm-tempo, 1)) ease-in-out infinite alternate",
  // Tailwind drops theme keyframes that no --animate-* token refers to.
  "animate-fantasi-cooldown": "fantasi-cooldown 3s linear forwards",
}

const scoop = "calc(var(--notch, 8px) * var(--realm-scoop, 1))"
const scoopEdge = "calc((var(--notch, 8px) + 0.6px) * var(--realm-scoop, 1))"
const quadrant = (at) =>
  `radial-gradient(circle at ${at}, #0000 ${scoop}, #000 ${scoopEdge}) ${at} / 51% 51% no-repeat`
const mask = ["0 0", "100% 0", "0 100%", "100% 100%"].map(quadrant).join(", ")

const cutA = "calc(var(--notch, 8px) * var(--realm-cut-a, 0))"
const cutB = "calc(var(--notch, 8px) * var(--realm-cut-b, 0))"
const cut = `polygon(${cutA} 0, calc(100% - ${cutB}) 0, 100% ${cutB}, 100% calc(100% - ${cutA}), calc(100% - ${cutA}) 100%, ${cutB} 100%, 0 calc(100% - ${cutB}), 0 ${cutA})`

const round = (side) =>
  `min(calc(var(--notch, 8px) * var(--realm-round-${side}, 0)), var(--realm-round-max, 999px))`
const innerRound = (side) => `max(0px, calc(${round(side)} - var(--edge-w, 1px)))`

export const css = {
  // The realm's corner shape with a real border.
  // Set --notch, --edge, --edge-w and --fill on the element.
  "@utility notch": {
    position: "relative",
    isolation: "isolate",
    background: "var(--edge, currentColor)",
    "border-radius": `${round("a")} ${round("b")}`,
    "clip-path": cut,
    mask,
    "&::before": {
      content: '""',
      position: "absolute",
      inset: "var(--edge-w, 1px)",
      "z-index": "-1",
      background: "var(--fill, transparent)",
      "border-radius": `${innerRound("a")} ${innerRound("b")}`,
      "clip-path": cut,
      mask,
    },
  },
  // Only the realm's rounding, for elements with an ordinary CSS border.
  "@utility realm-round": {
    "border-radius": `${round("a")} ${round("b")}`,
  },
  // Ornaments are masks: color them with a background.
  "@utility realm-pip": { mask: "var(--realm-pip) center / contain no-repeat" },
  "@utility realm-ornament": { mask: "var(--realm-ornament) center / contain no-repeat" },
  "@utility realm-divider": { mask: "var(--realm-divider) center / contain no-repeat" },
  "@keyframes fantasi-wave": {
    to: { transform: "translateX(-60px)" },
  },
  "@keyframes fantasi-bubble": {
    "0%": { transform: "translateY(0)", opacity: "0" },
    "20%": { opacity: "0.7" },
    "100%": { transform: "translateY(-46px)", opacity: "0" },
  },
  "@keyframes fantasi-flame": {
    from: { transform: "scale(1, 1) skewX(-3deg)" },
    to: { transform: "scale(0.92, 1.1) skewX(4deg)" },
  },
  "@keyframes fantasi-cooldown": {
    to: { "stroke-dashoffset": "-1" },
  },
}
