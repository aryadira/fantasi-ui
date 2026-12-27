import type * as React from "react"

export type Item = {
  name: string
  title: string
  group: string
  description: string
  /** Takes the full width of the gallery. */
  wide?: boolean
}

const byName = <T,>(modules: Record<string, T>) =>
  Object.fromEntries(
    Object.entries(modules).map(([path, value]) => [path.replace(/^.*\/|\.tsx$/g, ""), value])
  ) as Record<string, T>

export const items = Object.entries(
  import.meta.glob<Item[]>("../../scripts/components/*.json", { eager: true, import: "default" })
)
  .sort(([a], [b]) => a.localeCompare(b))
  .flatMap(([, list]) => list)

export const demos = byName(
  import.meta.glob<React.ComponentType>("../demos/*.tsx", { eager: true, import: "default" })
)
export const sources = byName(
  import.meta.glob<string>("../demos/*.tsx", { eager: true, import: "default", query: "?raw" })
)
