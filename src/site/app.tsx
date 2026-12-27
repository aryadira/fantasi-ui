import * as React from "react"
import { Check, Copy } from "lucide-react"

import { Button } from "@/components/fantasi/button"
import { Divider } from "@/components/fantasi/divider"
import { SoundToggle } from "@/components/fantasi/sound-toggle"
import { TorchSwitch } from "@/components/fantasi/torch-switch"
import { cn } from "@/lib/utils"
import manifest from "../../scripts/components.json"

import { Battle } from "./battle"
import { RealmPicker, realms } from "./realm-picker"
import { Soundboard } from "./soundboard"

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

  const [realm, setRealm] = React.useState(() => {
    const saved = document.documentElement.dataset.realm
    return realms.some(({ id }) => id === saved) ? saved! : "manuscript"
  })
  const { item: realmItem } = realms.find(({ id }) => id === realm)!

  function changeRealm(next: string) {
    setRealm(next)
    document.documentElement.dataset.realm = next
    try {
      localStorage.setItem("fantasi-realm", next)
    } catch {
      // Private browsing: the realm just won't be remembered.
    }
  }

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
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:gap-7 sm:px-8">
          <a href="#top" className="mr-auto whitespace-nowrap font-display text-(length:--brand-size) font-bold leading-none">
            Fantasi UI
          </a>
          <a href="#tema" className="hidden font-semibold hover:text-metal-ink md:block">Tema</a>
          <a href="#pasang" className="hidden font-semibold hover:text-metal-ink sm:block">Pasang</a>
          <a href="#komponen" className="hidden font-semibold hover:text-metal-ink sm:block">Komponen</a>
          <a href={REPO} className="hidden font-semibold hover:text-metal-ink sm:block">GitHub</a>
          <select
            aria-label="Tema"
            value={realm}
            onChange={(event) => changeRealm(event.target.value)}
            className="hidden h-9 cursor-pointer rounded-sm min-[440px]:block border border-input bg-card px-2 font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {realms.map(({ id, title }) => (
              <option key={id} value={id}>{title}</option>
            ))}
          </select>
          <SoundToggle label="Efek suara" />
          <TorchSwitch aria-label="Nyalakan obor (tema terang)" checked={light} onCheckedChange={changeTheme} />
        </div>
      </header>

      <main id="top" className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-center gap-12 py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <h1 className="text-balance font-display text-(length:--hero-size) font-bold leading-[0.95]">
              Komponen React untuk aplikasi yang punya naga
            </h1>
            <p className="mt-6 max-w-lg text-xl leading-snug text-muted-foreground">
              {manifest.length} komponen fantasi dalam empat tema, dibangun dengan Tailwind CSS dan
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

        <section id="tema" className="pb-16">
          <h2 className="font-display text-(length:--heading-size) font-bold leading-none">Empat tema, komponen yang sama</h2>
          <p className="mb-8 mt-3 max-w-xl text-muted-foreground">
            Warna, huruf, bentuk sudut, hiasan, suara, dan tempo geraknya berubah. Kode komponennya tidak.
          </p>
          <RealmPicker value={realm} onValueChange={changeRealm} />
        </section>

        <section id="suara" className="pb-16">
          <h2 className="font-display text-(length:--heading-size) font-bold leading-none">Tiap tema punya suaranya</h2>
          <p className="mb-8 mt-3 max-w-xl text-muted-foreground">
            Semua suara dibuat langsung oleh browser, tanpa file audio. Ganti temanya, lalu tekan
            tombol yang sama untuk mendengar bedanya.
          </p>
          <Soundboard />
        </section>

        <Divider variant="sword" />

        <section id="pasang" className="grid gap-8 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 className="font-display text-(length:--heading-size) font-bold leading-none">Pasang</h2>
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
                {realm === "manuscript"
                  ? "Mau seluruh palet tema Manuskrip juga? Langkah ini opsional dan mengganti warna dasar shadcn milikmu."
                  : "Pasang tema yang sedang kamu pilih, lalu aktifkan di elemen html atau di bagian halaman mana pun."}
              </p>
              <Code>{`npx shadcn@latest add @fantasi/${realmItem}`}</Code>
              {realm === "manuscript" ? null : (
                <Code className="mt-3">{`<html data-realm="${realm}">`}</Code>
              )}
            </li>
          </ol>
        </section>

        <div id="komponen" className="grid gap-12 pb-24 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="Daftar komponen" className="hidden lg:block">
            <div className="sticky top-24 grid max-h-[calc(100vh-7rem)] gap-5 overflow-y-auto pb-6">
              {groups.map((group) => (
                <div key={group}>
                  <p className="font-display text-2xl font-semibold leading-tight text-metal-ink">{group}</p>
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
                <h2 className="font-display text-(length:--heading-size) font-bold leading-none text-metal-ink">{group}</h2>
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
