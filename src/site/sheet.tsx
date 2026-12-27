import * as React from "react"

const modules = import.meta.glob<{ default: React.ComponentType }>("../demos/*.tsx")

/** Development only: /?sheet=button,potion&w=2&realm=epic&mode=light shows bare demos side by side. */
export function Sheet({ query }: { query: URLSearchParams }) {
  const [demos] = React.useState(() =>
    (query.get("sheet") || Object.keys(modules).map((path) => path.slice(9, -4)).join())
      .split(",")
      .map((name) => {
        const load = modules[`../demos/${name}.tsx`]
        return { name, Demo: load ? React.lazy(load) : () => "?" }
      })
  )

  return (
    <div className="grid gap-3 p-3" style={{ gridTemplateColumns: `repeat(${query.get("w") ?? 3}, minmax(0, 1fr))` }}>
      {demos.map(({ name, Demo }) => (
        <section key={name} id={name} className="min-w-0 border border-border">
          <p className="bg-card px-2 font-mono text-xs">{name}</p>
          <div className="flex min-h-40 items-center justify-center p-5">
            <React.Suspense>
              <Demo />
            </React.Suspense>
          </div>
        </section>
      ))}
    </div>
  )
}
