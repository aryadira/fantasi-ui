// Single source of truth for every Fantasy realm (theme).
// build-registry.mjs turns this into src/styles/fantasy.css (used by the docs)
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

/** A repeating texture. The filter runs once, when the browser rasterizes the tile. */
const noise = (size, frequency, strength, { seed = 1, octaves = 3 } = {}) =>
  svg(size, size, `<filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='${frequency}' numOctaves='${octaves}' seed='${seed}' stitchTiles='stitch'/><feColorMatrix values='3 0 0 0 -1 3 0 0 0 -1 3 0 0 0 -1 0 0 0 0 ${strength}'/></filter><rect width='${size}' height='${size}' filter='url(#n)'/>`)
    .replace("viewBox=", `width='${size}' height='${size}' viewBox=`)

const STAR = "M5 0C5.5 3.4 6.6 4.5 10 5 6.6 5.5 5.5 6.6 5 10 4.5 6.6 3.4 5.5 0 5 3.4 4.5 4.5 3.4 5 0Z"

export const manuscript = {
  fonts: ["@fontsource-variable/grenze-gotisch"],
  structure: {
    "realm-voice": "manuscript",
    "realm-frame-w": "4px",
    // Gold leaf over vellum.
    "realm-sheen": `linear-gradient(105deg, #fff0 18%, rgb(255 246 205 / 0.55) 36%, #fff0 50%, #fff0 68%, rgb(255 246 205 / 0.35) 82%, #fff0), ${noise(120, "0.9", 0.07, { seed: 4 })}`,
    "realm-grain": noise(220, "0.55", 0.07, { seed: 8, octaves: 5 }),
    "realm-panel": `radial-gradient(90% 70% at 12% 0%, rgb(255 244 205 / 0.16), #fff0), radial-gradient(60% 50% at 100% 100%, rgb(110 70 20 / 0.12), #fff0), ${noise(220, "0.02", 0.07, { seed: 8, octaves: 5 })}`,
    "realm-lit": "0.5",
    "realm-shade": "0.24",
    "realm-glow": "var(--gold)",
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
      button: "#d2a036",
      "button-ink": "#1a2b2e",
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
      button: "#dcae48",
      "button-ink": "#14262a",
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
    "realm-frame-w": "3px",
    // Brushed silver and mist.
    "realm-sheen": "repeating-linear-gradient(90deg, rgb(255 255 255 / 0.1) 0 1px, #fff0 1px 3px), linear-gradient(180deg, rgb(255 255 255 / 0.6), #fff0 46%, rgb(0 0 0 / 0.05) 50%, rgb(255 255 255 / 0.25))",
    "realm-grain": noise(240, "0.4", 0.05, { seed: 3, octaves: 5 }),
    "realm-panel": `linear-gradient(0deg, rgb(190 215 205 / 0.14), #fff0 55%), radial-gradient(80% 60% at 50% 0%, rgb(255 255 255 / 0.12), #fff0), ${noise(240, "0.014 0.03", 0.06, { seed: 3, octaves: 5 })}`,
    "realm-lit": "0.55",
    "realm-shade": "0.2",
    "realm-glow": "var(--metal)",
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
      button: "#a5bac5",
      "button-ink": "#17281f",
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
      button: "#c3d0d6",
      "button-ink": "#122018",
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
    "realm-frame-w": "2px",
    // Pearl, with stars caught in it.
    "realm-sheen": "linear-gradient(180deg, rgb(255 255 255 / 0.6), #fff0 58%)",
    "realm-grain": noise(200, "1.1", 0.03, { seed: 6 }),
    "realm-panel": `radial-gradient(90% 60% at 20% 0%, rgb(255 255 255 / 0.2), #fff0), radial-gradient(70% 60% at 100% 100%, rgb(150 190 255 / 0.16), #fff0), ${svg(160, 160, `<g fill='#fff' opacity='.4'><path transform='translate(20 26) scale(.8)' d='${STAR}'/><path transform='translate(112 14) scale(.45)' d='${STAR}'/><path transform='translate(74 88) scale(.6)' d='${STAR}'/><path transform='translate(136 120) scale(.9)' d='${STAR}'/><circle cx='50' cy='60' r='1'/><circle cx='130' cy='66' r='1'/><circle cx='30' cy='128' r='1.2'/><circle cx='96' cy='144' r='.8'/></g>`).replace("viewBox=", "width='160' height='160' viewBox=")}`,
    "realm-lit": "0.75",
    "realm-shade": "0.13",
    "realm-glow": "var(--gold)",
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
      background: "#dde6f0",
      foreground: "#3a4157",
      card: "#f5f0e6",
      popover: "#fbf8f1",
      primary: "#ece2cc",
      secondary: "#e9e1d1",
      muted: "#e6dfd0",
      "muted-foreground": "#565b6d",
      accent: "#ded3bb",
      border: "#d2c4a6",
      input: "#8f8469",
      ring: "#2f67a8",
      radius: "0.75rem",
    },
    pigments: {
      button: "#f0e8d9",
      "button-ink": "#39415a",
      metal: "#dcc597",
      "metal-ink": "#735627",
      gold: "#eec06a",
      "gold-ink": "#77560f",
      vermilion: "#bd4a2c",
      "vermilion-ink": "#a3381d",
      verdigris: "#22776a",
      "verdigris-ink": "#1a6358",
      lapis: "#3569ab",
      "lapis-ink": "#275890",
      amethyst: "#7c58b4",
      "amethyst-ink": "#68469a",
      vellum: "#fbf3df",
      ink: "#39415a",
      wood: "#7a5a3c",
    },
  },
  dark: {
    base: {
      background: "#1a2031",
      foreground: "#f0e9dc",
      card: "#2a3247",
      popover: "#343d56",
      primary: "#ede5d6",
      secondary: "#3a435e",
      muted: "#374059",
      "muted-foreground": "#bfbecd",
      accent: "#454f6e",
      border: "#55607f",
      input: "#8691b3",
      ring: "#f0d9a5",
    },
    pigments: {
      button: "#f0e8d9",
      "button-ink": "#39415a",
      metal: "#dcc699",
      "metal-ink": "#e6d3a8",
      gold: "#f2c46d",
      "gold-ink": "#f6d288",
      vermilion: "#c24e33",
      "vermilion-ink": "#ffa88f",
      verdigris: "#2a8074",
      "verdigris-ink": "#7fdcc8",
      lapis: "#3f74b8",
      "lapis-ink": "#a3cdfb",
      amethyst: "#8562c0",
      "amethyst-ink": "#d3b8fb",
      vellum: "#f3e9d2",
      ink: "#39415a",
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
    "realm-frame-w": "4px",
    // Pitted iron, close to a fire.
    "realm-sheen": `linear-gradient(168deg, rgb(255 226 170 / 0.3), #fff0 42%), ${noise(140, "0.45", 0.12, { seed: 9, octaves: 4 })}`,
    "realm-grain": noise(240, "0.32", 0.075, { seed: 5, octaves: 5 }),
    "realm-panel": `radial-gradient(75% 65% at 50% 0%, rgb(190 90 40 / 0.1), #fff0), radial-gradient(130% 110% at 50% 40%, #fff0 55%, rgb(0 0 0 / 0.3)), ${noise(240, "0.05 0.09", 0.035, { seed: 5, octaves: 5 })}`,
    "realm-lit": "0.22",
    "realm-shade": "0.5",
    "realm-glow": "var(--vermilion)",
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
      button: "#9c8650",
      "button-ink": "#13100d",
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
      button: "#a08a56",
      "button-ink": "#0f0d0b",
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

export const realms = { celestial, manuscript, epic, grim }

/** The realm used when no data-realm is set. */
export const BASE = "celestial"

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
  "animate-fantasy-wave": "fantasy-wave calc(3.2s * var(--realm-tempo, 1)) linear infinite",
  "animate-fantasy-bubble": "fantasy-bubble calc(2.8s * var(--realm-tempo, 1)) ease-in infinite",
  "animate-fantasy-flame": "fantasy-flame calc(900ms * var(--realm-tempo, 1)) ease-in-out infinite alternate",
  "animate-fantasy-float": "fantasy-float calc(3.6s * var(--realm-tempo, 1)) ease-in-out infinite alternate",
  "animate-fantasy-sway": "fantasy-sway calc(2.8s * var(--realm-tempo, 1)) ease-in-out infinite alternate",
  "animate-fantasy-turn": "fantasy-turn calc(24s * var(--realm-tempo, 1)) linear infinite",
  "animate-fantasy-glow": "fantasy-glow calc(1.8s * var(--realm-tempo, 1)) ease-in-out infinite alternate",
  "animate-fantasy-rise": "fantasy-rise calc(2.6s * var(--realm-tempo, 1)) ease-out infinite",
  "animate-fantasy-twinkle": "fantasy-twinkle calc(2.2s * var(--realm-tempo, 1)) ease-in-out infinite alternate",
  "animate-fantasy-arrive": "fantasy-arrive calc(420ms * var(--realm-tempo, 1)) cubic-bezier(0.2, 1.4, 0.4, 1) both",
  "animate-fantasy-leave": "fantasy-leave calc(200ms * var(--realm-tempo, 1)) ease-in both",
  "animate-fantasy-unfurl": "fantasy-unfurl calc(520ms * var(--realm-tempo, 1)) cubic-bezier(0.2, 1.1, 0.4, 1) both",
  "animate-fantasy-gleam": "fantasy-gleam calc(5s * var(--realm-tempo, 1)) ease-in-out infinite",
  // Tailwind drops theme keyframes that no --animate-* token refers to.
  "animate-fantasy-cooldown": "fantasy-cooldown 3s linear forwards",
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

const lit = "rgb(255 255 255 / var(--realm-lit, 0.5))"
const shade = "rgb(0 0 0 / var(--realm-shade, 0.24))"

// What things are made of: a texture plus the way light catches the edges.
const materials = {
  metal: {
    "background-image": "var(--realm-sheen)",
    "box-shadow": `inset 0 1px 0 ${lit}, inset 0 -2px 0 ${shade}`,
  },
  enamel: {
    "background-image": "linear-gradient(#0000 35%, rgb(0 0 0 / 0.24)), var(--realm-grain)",
    "box-shadow": `inset 0 1.5px 0 rgb(255 255 255 / 0.38), inset 0 -2px 0 ${shade}`,
  },
  stone: {
    "background-image": "linear-gradient(160deg, rgb(255 255 255 / 0.12), #0000 45%, rgb(0 0 0 / 0.14)), var(--realm-grain)",
    "box-shadow": `inset 0 2px 0 rgb(255 255 255 / 0.2), inset 0 -4px 0 ${shade}`,
  },
  panel: { "background-image": "var(--realm-panel)" },
  wood: {
    "background-image": noise(260, "0.006 0.22", 0.16, { seed: 12, octaves: 4 }),
    "box-shadow": "inset 0 2px 0 rgb(255 255 255 / 0.14), inset 0 -4px 0 rgb(0 0 0 / 0.28)",
  },
  // A hole cut into the surface: slots, tracks and wells.
  pit: {
    "background-image": "linear-gradient(rgb(0 0 0 / 0.18), #0000 60%)",
    "box-shadow": "inset 0 2px 5px rgb(0 0 0 / 0.38), inset 0 -1px 0 rgb(255 255 255 / 0.14)",
  },
}

export const css = {
  // mat-* dresses an ordinary element, notch-* dresses the inside of a notch.
  ...Object.fromEntries(
    Object.entries(materials).flatMap(([name, look]) => [
      [`@utility mat-${name}`, look],
      [`@utility notch-${name}`, { "&::before": look }],
    ])
  ),
  // Light that follows the pointer. Pair it with onPointerMove={gleam}.
  "@utility realm-gleam": {
    "&::after": {
      content: '""',
      position: "absolute",
      inset: "0",
      "pointer-events": "none",
      background:
        "radial-gradient(circle at var(--gleam-x, 50%) var(--gleam-y, 50%), color-mix(in oklab, var(--realm-glow) 45%, #fff8), #fff0 45%)",
      "mix-blend-mode": "soft-light",
      opacity: "0",
      transition: "opacity 250ms",
    },
    "&:hover::after": { opacity: "1" },
  },
  // The realm's corner shape with a real border.
  // Set --notch, --edge, --edge-w and --fill on the element.
  "@utility notch": {
    position: "relative",
    isolation: "isolate",
    "background-color": "var(--edge, currentColor)",
    "border-radius": `${round("a")} ${round("b")}`,
    "clip-path": cut,
    mask,
    "&::before": {
      content: '""',
      position: "absolute",
      inset: "var(--edge-w, 1px)",
      "z-index": "-1",
      "background-color": "var(--fill, transparent)",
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
  "@keyframes fantasy-wave": {
    to: { transform: "translateX(-60px)" },
  },
  "@keyframes fantasy-bubble": {
    "0%": { transform: "translateY(0)", opacity: "0" },
    "20%": { opacity: "0.7" },
    "100%": { transform: "translateY(-46px)", opacity: "0" },
  },
  "@keyframes fantasy-flame": {
    from: { transform: "scale(1, 1) skewX(-3deg)" },
    to: { transform: "scale(0.92, 1.1) skewX(4deg)" },
  },
  "@keyframes fantasy-cooldown": {
    to: { "stroke-dashoffset": "-1" },
  },
  "@keyframes fantasy-float": { from: { translate: "0 3px" }, to: { translate: "0 -5px" } },
  "@keyframes fantasy-sway": { from: { rotate: "-2.5deg" }, to: { rotate: "2.5deg" } },
  "@keyframes fantasy-turn": { to: { rotate: "360deg" } },
  "@keyframes fantasy-glow": { from: { opacity: "0.35" }, to: { opacity: "1" } },
  "@keyframes fantasy-rise": {
    "0%": { translate: "0 0", opacity: "0" },
    "25%": { opacity: "1" },
    "100%": { translate: "0 -36px", opacity: "0" },
  },
  "@keyframes fantasy-twinkle": {
    from: { scale: "0.5", opacity: "0.2" },
    to: { scale: "1", opacity: "1" },
  },
  "@keyframes fantasy-arrive": {
    from: { opacity: "0", scale: "0.86", translate: "0 10px" },
    to: { opacity: "1", scale: "1", translate: "0 0" },
  },
  "@keyframes fantasy-leave": {
    from: { opacity: "1", scale: "1" },
    to: { opacity: "0", scale: "0.94" },
  },
  "@keyframes fantasy-unfurl": {
    from: { "clip-path": "inset(0 0 100% 0)", translate: "0 -8px" },
    to: { "clip-path": "inset(0 -20% -20% -20%)", translate: "0 0" },
  },
  "@keyframes fantasy-gleam": {
    "0%, 55%": { "background-position": "160% 0" },
    "85%, 100%": { "background-position": "-60% 0" },
  },
}
