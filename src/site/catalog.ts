import * as React from "react"

export type Item = {
  name: string
  title: string
  group: string
  description: string
  /** Takes the full width of the gallery. */
  wide?: boolean
  /** A whole game screen assembled from other components. */
  set?: boolean
  uses?: string[]
  /** Extra files only this item needs. */
  parts?: string[]
}

export const all = Object.entries(
  import.meta.glob<Item[]>("../../scripts/components/*.json", { eager: true, import: "default" })
)
  .sort(([a], [b]) => a.localeCompare(b))
  .flatMap(([, list]) => list)

export const items = all.filter((item) => !item.set)
export const sets = all.filter((item) => item.set)
export const groups = [...new Set(items.map((item) => item.group))]

const modules = import.meta.glob<{ default: React.ComponentType }>("../demos/*.tsx")
const sources = import.meta.glob<string>("../demos/*.tsx", { import: "default", query: "?raw" })
const path = (name: string) => `../demos/${name}.tsx`

export const demos = Object.fromEntries(
  all.map(({ name }) => [name, React.lazy(modules[path(name)] ?? (async () => ({ default: () => null })))])
)
export const loadSource = (name: string) => sources[path(name)]?.() ?? Promise.resolve("")
