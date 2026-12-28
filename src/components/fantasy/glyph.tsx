import * as React from "react"

import { cn } from "@/lib/utils"

/*
 * Two-tone icons drawn on a 32 unit grid and lit from the top left.
 * base takes the current color, low is its shadow, high its highlight,
 * accent a second pigment and cut the lines engraved into it.
 */
type Drawing = { base: string; low?: string; high?: string; accent?: [string, string]; cut?: string }

const drawings = {
  sword: { base: "M29 3l-1.5 6.5L14.5 22.5l-5-5L22.5 4.5zM6 14.5L17.5 26l-2.3 2.3L3.7 16.8zM9.2 21.2l1.6 1.6-4.6 4.6-1.6-1.6zM4 25a3 3 0 1 1-.1 6A3 3 0 0 1 4 25z", low: "M29 3l-1.5 6.5L14.5 22.5 12 20zM11 20.5l5.4 6.6-1.2 1.2-5.7-5.7z", high: "M27 5L11 18.9l-1.5-1.4L22.5 4.5z" },
  axe: { base: "M18 5C13 6 8 5 4 2 1 9 1 15 4 22c4-3 9-4 14-3zM22 8l7 3.5-7 3.5z", low: "M18 12v7c-5-1-10 0-14 3-1.5-3.500-2-6.500-2-10zM22 11.500h7L22 15z", high: "M4 2C1 9 1 15 4 22l1.200-.8C3 15 3 9 5.800 3.200z", accent: ["M17.500 1h5v30h-5z", "fill-wood"], cut: "M17.500 5h5M17.500 19h5M12 8v8" },
  bow: { base: "M2 5l3-3C20 1 31 12 30 27l-3 3-1-3.500C27 14 18 5 5.500 6zM4.500 25.500L23 7l2 2L6.500 27.500z", high: "M5 2C20 1 30 11 30 25 27 13 18 5 3.500 3.500z", low: "M30 27l-3 3-1-3.500c.2-3-.3-6-1.300-8.500l2.600-1.500c2 3 2.800 6.500 2.700 10.500z", accent: ["M30 2l-2.500 8L22 4.500zM5 22l1.500 3.500L10 27l-4 4-2-3-3-2z", "fill-metal"], cut: "M4 4l24 24" },
  staff: { base: "M15 13l4 4L6 30l-4-4z", low: "M17 15l2 2L6 30l-2-2z", accent: ["M22 2l8 8-6 8-10-10z", "fill-lapis"], high: "M22 2l-8 6 4 1z", cut: "M22 2l-4 7 5 5 7-4M18 9l-4-1M23 14l1 4" },
  dagger: { base: "M27 3l1 2-2 7-9 8-5-5 8-9zM10 13l9 9-2 2-9-9zM11 19l2 2-6 7-3-3z", low: "M28 5l-2 7-9 8-2.5-2.5zM12 20l1 1-6 7-1.5-1.5z", high: "M27 3l-7 3-8 9 1.5 1.5z" },
  hammer: { base: "M12 3l12 3 5 9-4 4-5-5-3 1-7-7zM15 13l4 4L7 30l-5-5z", low: "M29 15l-4 4-5-5-3 1-2-2 8-3zM17 15l2 2L7 30l-2.5-2.5z", high: "M12 3l12 3 1.5 3L12 5.5 11 6z" },
  shield: { base: "M16 2l12 4c0 12-3 19-12 24C7 25 4 18 4 6z", low: "M16 2l12 4c0 12-3 19-12 24z", high: "M16 5L7 8c0 3 .2 5 .7 7C8 11 9 9 16 7.5z", accent: ["M16 9l4 5-4 8-4-8z", "fill-gold"] },
  helm: { base: "M16 3c8 0 11 6 11 13v11l-7 3v-9h-8v9l-7-3V16C5 9 8 3 16 3z", low: "M16 3c8 0 11 6 11 13v11l-7 3v-9h-4z", high: "M14 5c-5 1-7 5-7 10v3c1-6 3-10 7-13z", accent: ["M14.5 1h3v14h-3z", "fill-vermilion"], cut: "M9 17h14" },
  armor: { base: "M10 4c2 3 10 3 12 0l7 4-3 8-2-1v14H8V15l-2 1-3-8z", low: "M16 6.200c3 0 5-.7 6-2.200l7 4-3 8-2-1v14h-8z", high: "M10 4L5 7l1.500 4L10 7z", accent: ["M8 21h16v4H8z", "fill-wood"], cut: "M16 8v12M9 14c3 4 11 4 14 0" },
  boots: { base: "M9 3h10v14l8 5c2 1 2 3 2 6H8c0-8 1-14 1-25z", low: "M14 3h5v14l8 5c2 1 2 3 2 6h-6c0-5-9-5-9-12z", high: "M9 3h3l-1 14H8.7z", accent: ["M8 26h21v4H8z", "fill-wood"], cut: "M9 8h10" },
  ring: { base: "M16 11a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19zm0 4a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z", low: "M16 26a5.5 5.5 0 0 0 5.5-5.5h4A9.5 9.5 0 0 1 16 30z", accent: ["M11 2h10l4 5-9 8-9-8z", "fill-vermilion"], high: "M11 2L7 7h5l2-5z", cut: "M7 7h18M12 7l4 8 4-8" },
  potion: { base: "M12 3h8v3h-1.5v6C25 14 28 18 28 22c0 5-5 8-12 8S4 27 4 22c0-4 3-8 9.5-10V6H12z", low: "M18.5 12C25 14 28 18 28 22c0 5-5 8-12 8 6-2 8-9 2.5-18z", high: "M9 17c-2 2-2.5 4-2 7 1-3 2-5 4-7z", accent: ["M11 1h10v4H11z", "fill-wood"], cut: "M8 20c3 2 5-1 8 0s5 1 8 0" },
  gem: { base: "M9 4h14l7 9-14 16L2 13z", low: "M23 4l7 9-14 16 5-16z", high: "M9 4L2 13h9l3-9z", cut: "M2 13h28M11 13l5 16 5-16-5-9z" },
  key: { base: "M9 3a7 7 0 0 1 6 10.5L28 26.5V30h-5v-3h-3v-3h-3l-4.5-5A7 7 0 1 1 9 3zm-1 4a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z", low: "M15 13.5L28 26.5V30h-2L12.5 16.5z", high: "M9 3a7 7 0 0 0-6 10.5C3 8 5 6 10 5z" },
  coin: { base: "M16 3a13 13 0 1 1 0 26 13 13 0 0 1 0-26z", low: "M25 7a13 13 0 0 1-18 18A13 13 0 0 0 25 7z", high: "M16 5A11 11 0 0 0 5 16C6 10 10 7 16 5z", cut: "M16 7.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM16 11l3 5-3 5-3-5z" },
  bag: { base: "M11 3l5 3 5-3-1 7c6 3 9 8 9 13 0 4-3 7-13 7S3 27 3 23c0-5 3-10 9-13z", low: "M20 10c6 3 9 8 9 13 0 4-3 7-13 7 8-3 8-12 4-20z", high: "M10 14c-3 2-4 5-4 8 1-3 3-6 6-8z", accent: ["M10 9h12v3H10z", "fill-gold"] },
  book: { base: "M5 5c0-2 1-3 3-3h19v24H9c-1.5 0-1.5 2 0 2h18v2H8c-2 0-3-1-3-3z", low: "M27 2v24H9c-2 0-3 0-4 2V25c0-1 1-2 3-2h15V2z", high: "M8 2v20c-1 0-2 .5-3 1V5c0-2 1-3 3-3z", accent: ["M17 6l4 5-4 6-4-6z", "fill-gold"] },
  scroll: { base: "M8 4h17c3 0 4 2 4 4s-2 3-4 3h-1v14c0 3-2 5-5 5H7c-3 0-4-2-4-4s2-3 4-3h1z", low: "M25 4c3 0 4 2 4 4s-2 3-4 3h-3V8c0-2 1-4 3-4zM7 23h12c0 3-1 5 0 7H7c-3 0-4-2-4-4s2-3 4-3z", high: "M8 4h3v19H8z", cut: "M13 10h7M13 14h7M13 18h5" },
  map: { base: "M3 7l9-4 8 4 9-4v22l-9 4-8-4-9 4z", low: "M12 3l8 4v22l-8-4z", high: "M3 7l9-4v3L5 9v14l-2 1z", accent: ["M20 11l2-2 2 2 2-2 1.5 1.5-2 2 2 2L26 16l-2-2-2 2-1.5-1.5 2-2-2-2z", "fill-vermilion"], cut: "M6 20c3-4 5 1 8-3s2-5 6-3" },
  feather: { base: "M29 2C17 3 8 9 7 21L2 30l2 .5L8.5 24C20 24 28 15 29 2z", low: "M29 2c-1 13-9 22-20.5 22z", high: "M29 2C18 4 10 10 8 19 11 11 18 6 29 2z", cut: "M29 2L6 26M20 9l1 5M15 14l1 5" },
  lantern: { base: "M13 2h6v3h4l2 5v14l-2 5H9l-2-5V10l2-5h4z", low: "M19 2v3h4l2 5v14l-2 5h-5V5h-2V2z", accent: ["M11 11h10v12H11z", "fill-gold"], high: "M9 5L7 10v6l3-9z", cut: "M16 11v12" },
  torch: { base: "M11 16h10l-3 14h-4z", low: "M16 16h5l-3 14h-2z", accent: ["M16 1c1 4 7 5 7 10 0 3-3 5-7 5s-7-2-7-5c0-3 2-4 3-6 1 1 2 2 3 2 1-2 0-4 1-6z", "fill-vermilion"], high: "M16 8c1 2 3 2 3 4s-1 3-3 3-3-1-3-3 2-2 3-4z" },
  skull: { base: "M16 3c8 0 12 5 12 11 0 4-2 6-4 8v5c0 1-1 2-2 2H10c-1 0-2-1-2-2v-5c-2-2-4-4-4-8C4 8 8 3 16 3z", low: "M18 3c7 1 10 6 10 11 0 4-2 6-4 8v5c0 1-1 2-2 2h-4c6-7 6-18 0-26z", high: "M13 5c-4 1-7 4-7 9 1-4 3-7 7-9z", accent: ["M9 13c3-1 5 0 5 3s-5 4-6 1zM23 13c-3-1-5 0-5 3s5 4 6 1zM16 19l2 4h-4z", "fill-ink"], cut: "M13 29v-4M16 29v-4M19 29v-4" },
  bone: { base: "M22 3c2-1 4 1 3.5 3 2 0 4 2 2.5 4-1.5 2-4 1.5-5 .5L11.5 22c1 1 1.5 4-.5 5.5-2 1.5-4-.5-4-2.5-2 .5-4-1.5-3-3.5 1.5-2 4-2 5-1L20.5 9C19.5 8 20 4 22 3z", low: "M28 10c-1.5 2-4 1.5-5 .5L11.5 22c1 1 1.5 4-.5 5.5L10 22 25 8z" },
  flame: { base: "M17 1c1 6 10 9 10 18 0 7-5 11-11 11S5 26 5 19c0-5 3-7 5-11 1 2 2 3 4 4 2-3 2-7 3-11z", low: "M17 1c1 6 10 9 10 18 0 7-5 11-11 11 9-5 7-13 3-17-2-2-3-6-2-12z", accent: ["M16 14c1 4 6 5 6 10 0 3-3 5-6 5s-6-2-6-5c0-3 2-4 3-6 1 1 1 1 2 1 1-2 1-3 1-5z", "fill-gold"] },
  frost: { base: "M14.5 1h3v6l3-3 2 2-5 5v2.4l2.1-1.2 1.8-6.8 2.8.7-1.1 4.1 5.2-3 1.5 2.6-5.2 3 4.1 1.1-.7 2.8-6.8-1.8L19 16l2.2 1.1 6.8-1.8.7 2.8-4.1 1.1 5.2 3-1.5 2.6-5.2-3 1.1 4.1-2.8.7-1.8-6.8-2.1-1.2V21l5 5-2 2-3-3v6h-3v-6l-3 3-2-2 5-5v-2.4l-2.1 1.2-1.8 6.8-2.8-.7 1.1-4.1-5.2 3-1.5-2.6 5.2-3-4.1-1.1.7-2.8 6.8 1.8L13 16l-2.2-1.1L4 16.7l-.7-2.8 4.1-1.1-5.2-3 1.5-2.6 5.2 3-1.1-4.1 2.8-.7 1.8 6.8 2.1 1.2V11l-5-5 2-2 3 3z", accent: ["M16 12l3.5 2v4L16 20l-3.5-2v-4z", "fill-lapis"] },
  bolt: { base: "M20 1L5 18h8l-3 13 17-19h-9z", low: "M20 1l-2 11h9L10 31l7-14h-4l7-16z", high: "M18 4L7.5 17H10z" },
  leaf: { base: "M29 3C13 2 4 9 5 22l-3 6 3 1 3-5c13 2 21-6 21-21z", low: "M29 3c0 15-8 23-21 21z", high: "M26 4C14 5 7 10 7 19 9 11 15 7 26 4z", cut: "M29 3L6 26M14 18v-7M19 13l7 1M11 21l8 1" },
  sun: { base: "M16 8a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM16 0l3 6h-6zM16 32l3-6h-6zM0 16l6-3v6zM32 16l-6-3v6zM4.7 4.7l6.4 2.1-4.3 4.3zM27.3 27.3l-2.1-6.4-4.3 4.3zM27.3 4.7l-6.4 2.1 4.3 4.3zM4.7 27.3l2.1-6.4 4.3 4.3z", low: "M22 11a8 8 0 0 1-11 11A8 8 0 0 0 22 11z", high: "M16 10a6 6 0 0 0-6 6c1-3 3-5 6-6z" },
  moon: { base: "M20 3A13.5 13.5 0 1 0 29 21 11 11 0 0 1 20 3z", low: "M29 21A13.5 13.5 0 0 1 8 26.5C16 28 22 25 24 21.5c2 .3 3.5 0 5-.5z", high: "M15 5A11 11 0 0 0 5 17C7 11 10 8 15 5z" },
  star: { base: "M16 1c1.5 10 5 13.5 15 15-10 1.5-13.5 5-15 15-1.5-10-5-13.5-15-15C11 14.5 14.5 11 16 1z", low: "M16 1c1.5 10 5 13.5 15 15-10 1.5-13.5 5-15 15z", high: "M14 11c-1 2-3 3-5 4 3 0 5-1 5-4z" },
  eye: { base: "M1 16C6 8 11 5 16 5s10 3 15 11c-5 8-10 11-15 11S6 24 1 16z", low: "M31 16c-5 8-10 11-15 11S6 24 1 16c5 4 10 6 15 6s10-2 15-6z", accent: ["M16 9c4 0 6 3 6 7s-2 7-6 7-6-3-6-7 2-7 6-7z", "fill-gold"], cut: "M16 9c2 5 2 9 0 14-2-5-2-9 0-14z" },
  heart: { base: "M16 29C6 21 2 16 2 10c0-4 3-7 7-7 3 0 5 1.5 7 4 2-2.5 4-4 7-4 4 0 7 3 7 7 0 6-4 11-14 19z", low: "M27 4.3c2 1.2 3 3.4 3 5.7 0 6-4 11-14 19 8-9 13-15 11-24.7z", high: "M9 5c-3 0-5 2-5 5 0 2 .5 3 1 4 0-4 2-6 6-8z" },
  crown: { base: "M2 8l7 6 7-11 7 11 7-6-3 18H5z", low: "M16 3l7 11 7-6-3 18H16z", accent: ["M5 24h22v5H5zM16 13l3 4-3 4-3-4z", "fill-vermilion"], high: "M3.5 11L9 16l6-9 .5 3L9 20l-4-4z" },
  tower: { base: "M5 3h5v4h3V3h6v4h3V3h5v10l-3 2v15H8V15l-3-2z", low: "M16 7h3V7h3V3h5v10l-3 2v15h-8z", accent: ["M13 30v-6c0-4 6-4 6 0v6zM14.5 14h3v5h-3z", "fill-ink"], high: "M5 3h2v9l3 2v16H8V15l-3-2z" },
  wing: { base: "M2 6c10-5 22-3 28 4-3 0-5 0-7 1 2 1 3 2 4 4-3-1-5-1-7 0 2 1 2 3 2 5-3-2-5-2-7-1 1 2 1 4 0 7C10 23 3 17 2 6z", low: "M30 10c-3 0-5 0-7 1 2 1 3 2 4 4-3-1-5-1-7 0 2 1 2 3 2 5-3-2-5-2-7-1 1 2 1 4 0 7-3-2-5-4-7-6 2-7 9-11 22-10z" },
  claw: { base: "M6 2c5 6 6 14 3 26C5 20 3 11 6 2zM16 2c5 7 5 16 1 28-4-9-5-19-1-28zM26 2c4 8 3 16-2 26-2-9-2-18 2-26z", low: "M6 2c5 6 6 14 3 26 0-10 0-18-3-26zM16 2c5 7 5 16 1 28 1-10 1-19-1-28zM26 2c4 8 3 16-2 26 2-9 3-18 2-26z" },
  mushroom: { base: "M12 17h8l2 9c0 3-2 4-6 4s-6-1-6-4z", low: "M16 17h4l2 9c0 3-2 4-6 4z", accent: ["M16 3c8 0 14 6 14 12 0 3-6 4-14 4S2 18 2 15C2 9 8 3 16 3z", "fill-vermilion"], high: "M10 8a2.5 2 0 1 0 .1 0zM19 6a2 1.6 0 1 0 .1 0zM23 11a2.5 2 0 1 0 .1 0zM14 13a2 1.5 0 1 0 .1 0z" },
  bread: { base: "M3 20C3 11 12 4 22 5c5 0 8 3 7 8-1 9-10 15-19 14-4 0-7-3-7-7z", low: "M29 13c-1 9-10 15-19 14-4 0-7-3-7-7 9 3 18 0 26-7z", high: "M11 11l5 5-2 1-5-5zM17 7l5 5-2 1-5-5z" },
  bomb: { base: "M14 9a11 11 0 1 1 0 22 11 11 0 0 1 0-22zM18 5l6 4-2 4-6-4z", low: "M21 11.5a11 11 0 0 1-15 16C17 28 23 20 21 11.5z", high: "M8 14c-2 2-3 4-2.5 7 1-3 2-5 5-6.5z", accent: ["M24 1l1 4 4-1-2 3 3 2-4 1v4l-3-3-3 1 1-4-3-2h4z", "fill-gold"] },
  horn: { base: "M29 3c1 13-7 24-25 26l-2-5c12-2 18-8 18-19z", low: "M29 3c1 13-7 24-25 26l-1-2.5C17 24 25 15 25.5 4z", accent: ["M19 3l11-1 .5 4L20 7zM2 23l3-.5L7 29l-4 .5z", "fill-gold"] },
  anvil: { base: "M10 7h20v3c-5 1-8 3-8 6v3l4 3v5H7v-5l4-3v-2C5 17 2 14 1 10h9z", low: "M30 7v3c-5 1-8 3-8 6v3l4 3v5h-9V10h13z", high: "M10 7h20v1.5H10z" },
  hourglass: { base: "M6 2h20v4H6zM6 26h20v4H6zM8 6h16c0 6-3 8-5 10 2 2 5 4 5 10H8c0-6 3-8 5-10-2-2-5-4-5-10z", low: "M16 2h10v4H16zM16 26h10v4H16zM19 16c2 2 5 4 5 10h-4c0-4-2-8-4-10 2-2 4-6 4-10h4c0 6-3 8-5 10z", accent: ["M11 9h10c-1 3-3 4-5 6-2-2-4-3-5-6zM16 19c2 1 4 3 5 7H11c1-4 3-6 5-7z", "fill-gold"] },
  anchor: { base: "M16 2a4 4 0 0 1 2 7.5V12h5v3h-5v11c4-1 6-3 7-6l-2-1 6-4 1 7-2-1c-1 6-6 9-12 9S5 27 4 21l-2 1 1-7 6 4-2 1c1 3 3 5 7 6V15H9v-3h5V9.5A4 4 0 0 1 16 2zm0 2.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z", low: "M18 26c4-1 6-3 7-6l-2-1 6-4 1 7-2-1c-1 6-6 9-12 9V4a4 4 0 0 1 2 5.5z" },
  paw: { base: "M16 14c5 0 9 6 9 10 0 5-5 4-9 4s-9 1-9-4c0-4 4-10 9-10zM5 11c3 0 4 6 1 7s-6-6-1-7zM27 11c-3 0-4 6-1 7s6-6 1-7zM11 3c4 0 5 8 2 9s-7-8-2-9zM21 3c-4 0-5 8-2 9s7-8 2-9z", low: "M20 16c3 2 5 6 5 8 0 5-5 4-9 4 5-2 6-7 4-12z" },
  rune: { base: "M8 2h16l5 7-2 17-6 5H10l-6-5L3 9z", low: "M24 2l5 7-2 17-6 5H10l-3-2.5h13l4-4z", high: "M8 2h16l1 1.5H9L5 9.5 5.5 18 3 9z", cut: "M12 26V8l8 6-8 5" },
} satisfies Record<string, Drawing>

type GlyphName = keyof typeof drawings
const glyphNames = Object.keys(drawings) as GlyphName[]

/** An engraved two-tone icon. Give it a `label` when it stands on its own. */
function Glyph({
  name,
  label,
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "name" | "children"> & { name: GlyphName; label?: string }) {
  const { base, low, high, accent, cut }: Drawing = drawings[name]

  return (
    <svg
      data-slot="fantasy-glyph"
      viewBox="-1 -1 34 34"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("size-6 shrink-0 overflow-visible fill-current", className)}
      {...props}
    >
      <g
        strokeLinejoin="round"
        className="[&>.o]:[paint-order:stroke] [&>.o]:stroke-[color-mix(in_oklab,currentColor_35%,#000)] [&>.o]:stroke-[1.6]"
      >
        <path className="o" d={base} />
        {accent ? <path className={cn("o", accent[1])} d={accent[0]} /> : null}
        {low ? <path d={low} fill="#000" fillOpacity="0.26" /> : null}
        {high ? <path d={high} fill="#fff" fillOpacity="0.5" /> : null}
        {cut ? (
          <path d={cut} fill="none" stroke="#000" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" />
        ) : null}
      </g>
    </svg>
  )
}

export { Glyph, glyphNames, type GlyphName }
