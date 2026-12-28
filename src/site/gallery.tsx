import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { cn } from "@/lib/utils"

import { demos, groups, items, loadSource, sets, type Item } from "./catalog"
import { Code, CopyButton } from "./code"

/** Mounts its children once they come near the screen, so 100 live demos stay light. */
function NearScreen({ className, children }: { className?: string; children: React.ReactNode }) {
  const [near, setNear] = React.useState(false)
  const box = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        observer.disconnect()
      },
      { rootMargin: "500px" }
    )
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={box} className={className}>
      {near ? <React.Suspense>{children}</React.Suspense> : null}
    </div>
  )
}

function Source({ name }: { name: string }) {
  const [source, setSource] = React.useState("")
  React.useEffect(() => void loadSource(name).then(setSource), [name])
  return <Code className="w-full">{source.trim()}</Code>
}

function Install({ item }: { item: Item }) {
  const command = `npx shadcn@latest add @fantasy/${item.name}`
  return (
    <div className="flex items-center justify-between gap-2 border-t border-border py-0.5 pl-4 pr-1">
      <code className="overflow-x-auto whitespace-nowrap font-mono text-[13px]">{command}</code>
      <CopyButton text={command} label={`Salin perintah instal ${item.title}`} />
    </div>
  )
}

function Example({ item }: { item: Item }) {
  const [showCode, setShowCode] = React.useState(false)
  const Demo = demos[item.name]

  return (
    <section
      id={item.name}
      aria-labelledby={`${item.name}-title`}
      className={cn("flex min-w-0 flex-col border border-border bg-card/40", item.wide && "xl:col-span-2")}
    >
      <div className="flex items-start justify-between gap-4 p-4 pb-0 sm:p-5 sm:pb-0">
        <div className="min-w-0">
          <h3 id={`${item.name}-title`} className="font-display text-2xl font-semibold leading-tight">
            {item.title}
          </h3>
          <p className="mt-1 text-base leading-snug text-muted-foreground">{item.description}</p>
        </div>
        <Button variant="outline" size="sm" aria-pressed={showCode} onClick={() => setShowCode(!showCode)}>
          {showCode ? "Hasil" : "Kode"}
        </Button>
      </div>
      <NearScreen className="flex min-h-72 min-w-0 flex-1 items-center justify-center px-4 py-8 sm:px-6">
        {showCode ? <Source name={item.name} /> : <Demo />}
      </NearScreen>
      <Install item={item} />
    </section>
  )
}

export function Sets() {
  const [name, setName] = React.useState(sets[0]?.name)
  const item = sets.find((set) => set.name === name)
  const [showCode, setShowCode] = React.useState(false)
  if (!item) return null
  const Demo = demos[item.name]

  return (
    <div>
      <div role="group" aria-label="Pilih layar" className="mb-5 flex flex-wrap gap-2">
        {sets.map((set) => (
          <Button
            key={set.name}
            size="sm"
            variant={set.name === name ? "gilded" : "outline"}
            aria-pressed={set.name === name}
            sfx="page"
            onClick={() => setName(set.name)}
          >
            {set.title}
          </Button>
        ))}
      </div>
      <div className="border border-border bg-card">
        <NearScreen className="min-h-[34rem]">
          {showCode ? <Source key={item.name} name={item.name} /> : <Demo key={item.name} />}
        </NearScreen>
        <div className="flex flex-wrap items-center justify-between gap-3 p-4">
          <p className="max-w-2xl leading-snug text-muted-foreground">{item.description}</p>
          <Button variant="outline" size="sm" aria-pressed={showCode} onClick={() => setShowCode(!showCode)}>
            {showCode ? "Hasil" : "Kode"}
          </Button>
        </div>
        <Install item={item} />
      </div>
    </div>
  )
}

export function Gallery() {
  const [search, setSearch] = React.useState("")
  const words = search.toLowerCase().split(/\s+/).filter(Boolean)
  const found = items.filter((item) => {
    const text = `${item.name} ${item.title} ${item.group} ${item.description}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })
  const shownGroups = groups.filter((group) => found.some((item) => item.group === group))

  return (
    <div id="komponen" className="grid gap-10 pb-24 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
      <nav aria-label="Daftar komponen" className="hidden lg:block">
        <div className="sticky top-24 grid max-h-[calc(100vh-7rem)] gap-5 overflow-y-auto pb-6">
          {shownGroups.map((group) => (
            <div key={group}>
              <a href={`#kelompok-${group.toLowerCase()}`} className="font-display text-2xl font-semibold leading-tight text-metal-ink">
                {group}
              </a>
              <ul className="mt-1">
                {found
                  .filter((item) => item.group === group)
                  .map((item) => (
                    <li key={item.name}>
                      <a href={`#${item.name}`} className="block py-0.5 text-base leading-snug text-muted-foreground hover:text-foreground">
                        {item.title}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>
      <div className="grid min-w-0 content-start gap-14">
        <div>
          <h2 className="font-display text-(length:--heading-size) font-bold leading-none">{items.length} komponen satuan</h2>
          <label className="mt-5 block max-w-md">
            <span className="sr-only">Cari komponen</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari: dadu, peta, tombol…"
              className="mat-pit h-12 w-full rounded-sm border-2 border-input bg-muted px-4 text-lg outline-none placeholder:text-muted-foreground focus-visible:border-ring"
            />
          </label>
          <p role="status" className="mt-2 text-muted-foreground">
            {words.length === 0 ? "" : found.length > 0 ? `${found.length} komponen cocok.` : "Tidak ada yang cocok. Coba kata lain."}
          </p>
        </div>
        {shownGroups.map((group) => (
          <section key={group} aria-labelledby={`kelompok-${group.toLowerCase()}`} className="min-w-0">
            <h2 id={`kelompok-${group.toLowerCase()}`} className="mb-5 font-display text-4xl font-bold leading-none text-metal-ink">
              {group}
            </h2>
            <div className="grid min-w-0 grid-flow-dense gap-5 xl:grid-cols-2">
              {found
                .filter((item) => item.group === group)
                .map((item) => (
                  <Example key={item.name} item={item} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
