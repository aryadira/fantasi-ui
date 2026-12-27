import * as React from "react"
import { Check, Copy } from "lucide-react"

import { Button } from "@/components/fantasi/button"
import { Divider } from "@/components/fantasi/divider"
import { TorchSwitch } from "@/components/fantasi/torch-switch"
import { cn } from "@/lib/utils"
import manifest from "../../scripts/components.json"

import { Battle } from "./battle"

const REPO = "https://github.com/aryadira/fantasi-ui"
const REGISTRY = `{
  "registries": {
    "@fantasi": "https://raw.githubusercontent.com/aryadira/fantasi-ui/main/public/r/{name}.json"
  }
}`

const demos = import.meta.glob<React.ComponentType>("../demos/*.tsx", {
  eager: true,
  import: "default",
})
const sources = import.meta.glob<string>("../demos/*.tsx", {
  eager: true,
  import: "default",
  query: "?raw",
})
const groups = [...new Set(manifest.map((item) => item.group))]

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = React.useState(false)

  async function copy() {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button
      type="button"
      aria-label={label}
      onClick={copy}
      className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
    >
      {copied ? <Check className="size-4 text-verdigris-ink" /> : <Copy className="size-4" />}
      <span role="status" className="sr-only">{copied ? "Tersalin" : ""}</span>
    </button>
  )
}

function Code({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("relative border border-border bg-card", className)}>
      <pre tabIndex={0} className="max-h-[28rem] overflow-auto p-4 pr-12 font-mono text-[13px] leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {children}
      </pre>
      <div className="absolute right-1 top-1 bg-card">
        <CopyButton text={children} label="Salin kode" />
      </div>
    </div>
  )
}

function Example({ item }: { item: (typeof manifest)[number] }) {
  const [showCode, setShowCode] = React.useState(false)
  const path = `../demos/${item.name}.tsx`
  const Demo = demos[path]
  const command = `npx shadcn@latest add @fantasi/${item.name}`

  return (
    <section id={item.name} aria-labelledby={`${item.name}-title`} className="min-w-0">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div className="max-w-xl">
          <h3 id={`${item.name}-title`} className="font-display text-4xl font-semibold leading-none">
            {item.title}
          </h3>
          <p className="mt-2 text-muted-foreground">{item.description}</p>
        </div>
        <Button variant="outline" size="sm" aria-pressed={showCode} onClick={() => setShowCode(!showCode)}>
          {showCode ? "Lihat hasil" : "Lihat kode"}
        </Button>
      </div>
      {showCode ? (
        <Code className="mt-4">{sources[path].trim()}</Code>
      ) : (
        <div className="mt-4 flex min-h-72 items-center justify-center border border-border px-4 py-10 sm:px-8">
          <Demo />
        </div>
      )}
      <div className="flex items-center justify-between border border-t-0 border-border bg-card py-0.5 pl-4 pr-1">
        <code className="overflow-x-auto whitespace-nowrap font-mono text-[13px]">{command}</code>
        <CopyButton text={command} label={`Salin perintah instal ${item.title}`} />
      </div>
    </section>
  )
}

export function App() {
  const [light, setLight] = React.useState(
    () => !document.documentElement.classList.contains("dark")
  )

  function changeTheme(next: boolean) {
    setLight(next)
    document.documentElement.classList.toggle("dark", !next)
    try {
      localStorage.setItem("fantasi-theme", next ? "light" : "dark")
    } catch {
      // Private browsing: the theme just won't be remembered.
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-5 px-4 sm:gap-7 sm:px-8">
          <a href="#top" className="mr-auto whitespace-nowrap font-display text-3xl font-bold leading-none">
            Fantasi UI
          </a>
          <a href="#pasang" className="hidden font-semibold hover:text-gold-ink sm:block">Pasang</a>
          <a href="#komponen" className="hidden font-semibold hover:text-gold-ink sm:block">Komponen</a>
          <a href={REPO} className="font-semibold hover:text-gold-ink">GitHub</a>
          <TorchSwitch aria-label="Nyalakan obor (tema terang)" checked={light} onCheckedChange={changeTheme} />
        </div>
      </header>

      <main id="top" className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-center gap-12 py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <h1 className="text-balance font-display text-6xl font-bold leading-[0.88] sm:text-8xl">
              Komponen React untuk aplikasi yang punya naga
            </h1>
            <p className="mt-6 max-w-lg text-xl leading-snug text-muted-foreground">
              {manifest.length} komponen bergaya manuskrip dan RPG, dibangun dengan Tailwind CSS dan
              Radix. Kodenya disalin ke proyekmu, jadi bebas kamu ubah.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#komponen">Jelajahi komponen</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#pasang">Cara pasang</a>
              </Button>
            </div>
          </div>
          <Battle />
        </div>

        <Divider variant="sword" />

        <section id="pasang" className="grid gap-8 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 className="font-display text-5xl font-bold leading-none">Pasang</h2>
            <p className="mt-3 max-w-sm text-muted-foreground">
              Butuh proyek React dengan Tailwind CSS 4 dan shadcn yang sudah di-init.
            </p>
          </div>
          <ol className="grid min-w-0 gap-8">
            <li className="min-w-0">
              <p className="mb-3">
                Daftarkan registry Fantasi di <code className="font-mono text-[0.85em]">components.json</code>.
              </p>
              <Code>{REGISTRY}</Code>
            </li>
            <li className="min-w-0">
              <p className="mb-3">Tambahkan komponen yang kamu mau. Pigmen dan animasinya ikut terpasang.</p>
              <Code>npx shadcn@latest add @fantasi/potion</Code>
            </li>
            <li className="min-w-0">
              <p className="mb-3">
                Mau seluruh palet halaman ini juga? Langkah ini opsional dan mengganti warna dasar shadcn milikmu.
              </p>
              <Code>npx shadcn@latest add @fantasi/realm</Code>
            </li>
          </ol>
        </section>

        <div id="komponen" className="grid gap-12 pb-24 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="Daftar komponen" className="hidden lg:block">
            <div className="sticky top-24 grid max-h-[calc(100vh-7rem)] gap-5 overflow-y-auto pb-6">
              {groups.map((group) => (
                <div key={group}>
                  <p className="font-display text-2xl font-semibold leading-tight text-gold-ink">{group}</p>
                  <ul className="mt-1">
                    {manifest
                      .filter((item) => item.group === group)
                      .map((item) => (
                        <li key={item.name}>
                          <a href={`#${item.name}`} className="block py-0.5 leading-snug text-muted-foreground hover:text-foreground">
                            {item.title}
                          </a>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
          <div className="grid min-w-0 gap-20">
            {groups.map((group) => (
              <div key={group} className="grid min-w-0 gap-16">
                <h2 className="font-display text-6xl font-bold leading-none text-gold-ink">{group}</h2>
                {manifest
                  .filter((item) => item.group === group)
                  .map((item) => (
                    <Example key={item.name} item={item} />
                  ))}
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 py-8 text-muted-foreground sm:px-8">
          Fantasi UI, lisensi MIT. Tidak ada naga yang terluka secara permanen.
        </p>
      </footer>
    </>
  )
}
