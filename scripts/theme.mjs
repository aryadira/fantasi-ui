// Single source of truth for the Fantasi theme.
// build-registry.mjs turns this into src/styles/fantasi.css (used by the docs)
// and into the `theme` and `realm` registry items (used by the shadcn CLI).

/** Pigments every component relies on. Safe to add to an existing shadcn theme. */
export const pigments = {
  light: {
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
  dark: {
    gold: "#dcae48",
    "gold-ink": "#e5be67",
    vermilion: "#c8421f",
    "vermilion-ink": "#f38a6f",
    verdigris: "#3b8a74",
    "verdigris-ink": "#7bc8b0",
    lapis: "#4c69c6",
    "lapis-ink": "#9cb0f2",
    amethyst: "#8f59ac",
    "amethyst-ink": "#cda3e4",
    vellum: "#e3d8b6",
    ink: "#14262a",
    wood: "#7a5230",
  },
}

/** Optional: replaces the base shadcn tokens with the Fantasi palette. */
export const realm = {
  light: {
    background: "#dbdfd2",
    foreground: "#1a2b2e",
    card: "#e9eadd",
    "card-foreground": "#1a2b2e",
    popover: "#f0f0e5",
    "popover-foreground": "#1a2b2e",
    primary: "#d2a036",
    "primary-foreground": "#1a2b2e",
    secondary: "#c9d0c3",
    "secondary-foreground": "#1a2b2e",
    muted: "#ccd3c6",
    "muted-foreground": "#445655",
    accent: "#c3ccbe",
    "accent-foreground": "#1a2b2e",
    destructive: "#bf391c",
    border: "#98a69a",
    input: "#7d8d83",
    ring: "#3450a8",
    radius: "0.25rem",
  },
  dark: {
    background: "#0e1d20",
    foreground: "#e8e5d6",
    card: "#15292c",
    "card-foreground": "#e8e5d6",
    popover: "#1a3134",
    "popover-foreground": "#e8e5d6",
    primary: "#dcae48",
    "primary-foreground": "#14262a",
    secondary: "#21393c",
    "secondary-foreground": "#e8e5d6",
    muted: "#1d3538",
    "muted-foreground": "#a2b5ae",
    accent: "#274245",
    "accent-foreground": "#e8e5d6",
    destructive: "#c8421f",
    border: "#36524f",
    input: "#5a7772",
    ring: "#e5be67",
  },
}

export const themeTokens = {
  "font-display": '"Grenze Gotisch Variable", "Iowan Old Style", Georgia, serif',
  "animate-fantasi-wave": "fantasi-wave 3.2s linear infinite",
  "animate-fantasi-bubble": "fantasi-bubble 2.8s ease-in infinite",
  "animate-fantasi-flame": "fantasi-flame 900ms ease-in-out infinite alternate",
  // Tailwind drops theme keyframes that no --animate-* token refers to.
  "animate-fantasi-cooldown": "fantasi-cooldown 3s linear forwards",
}

const corner = (at, pos) =>
  `radial-gradient(circle at ${at}, #0000 var(--notch, 8px), #000 calc(var(--notch, 8px) + 0.6px)) ${pos} / 51% 51% no-repeat`

const notchMask = [
  corner("0 0", "0 0"),
  corner("100% 0", "100% 0"),
  corner("0 100%", "0 100%"),
  corner("100% 100%", "100% 100%"),
].join(", ")

export const css = {
  // Scooped corners with a real border. Set --notch, --edge, --edge-w and --fill.
  "@utility notch": {
    position: "relative",
    isolation: "isolate",
    background: "var(--edge, currentColor)",
    mask: notchMask,
    "&::before": {
      content: '""',
      position: "absolute",
      inset: "var(--edge-w, 1px)",
      "z-index": "-1",
      background: "var(--fill, transparent)",
      mask: notchMask,
    },
  },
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
