import * as React from "react"

import { Button } from "@/components/fantasy/button"
import { EmberField } from "@/components/fantasy/ember-field"
import { Divider } from "@/components/fantasy/divider"
import { Glyph } from "@/components/fantasy/glyph"
import { Scene } from "@/components/fantasy/scene"
import { SoundToggle } from "@/components/fantasy/sound-toggle"
import { TorchSwitch } from "@/components/fantasy/torch-switch"

import { art } from "@/lib/fantasy-art"
import { gleam } from "@/lib/fantasy-fx"

import { Battle } from "./battle"
import { items, sets } from "./catalog"
import { Code } from "./code"
import { Gallery, Sets } from "./gallery"
import { RealmPicker, realms } from "./realm-picker"
import { Soundboard } from "./soundboard"

const REPO = "https://github.com/aryadira/fantasy-ui"
const REGISTRY = `{
  "registries": {
    "@fantasy": "https://raw.githubusercontent.com/aryadira/fantasy-ui/main/public/r/{name}.json"
  }
}`

export function App() {
  const [light, setLight] = React.useState(
    () => !document.documentElement.classList.contains("dark")
  )

  const [realm, setRealm] = React.useState(() => {
    const saved = document.documentElement.dataset.realm
    return realms.some(({ id }) => id === saved) ? saved! : "celestial"
  })
  const { item: realmItem } = realms.find(({ id }) => id === realm)!

  // The page renders after the browser looks for the #component in the address.
  // Demos above it still grow while they load, so hold on until things settle
  // or the reader scrolls.
  React.useEffect(() => {
    const target = location.hash && document.getElementById(location.hash.slice(1))
    if (!target) return
    const hold = new ResizeObserver(() => target.scrollIntoView())
    const release = () => hold.disconnect()
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const
    hold.observe(document.body)
    events.forEach((name) => window.addEventListener(name, release, { once: true, passive: true }))
    const timer = window.setTimeout(release, 5000)
    return () => {
      release()
      window.clearTimeout(timer)
      events.forEach((name) => window.removeEventListener(name, release))
    }
  }, [])

  function changeRealm(next: string) {
    setRealm(next)
    document.documentElement.dataset.realm = next
    try {
      localStorage.setItem("fantasy-realm", next)
    } catch {
      // Private browsing: the realm just won't be remembered.
    }
  }

  function changeTheme(next: boolean) {
    setLight(next)
    document.documentElement.classList.toggle("dark", !next)
    try {
      localStorage.setItem("fantasy-theme", next ? "light" : "dark")
    } catch {
      // Private browsing: the theme just won't be remembered.
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:gap-7 sm:px-8">
          <a href="#top" className="mr-auto whitespace-nowrap font-display text-(length:--brand-size) font-bold leading-none">
            Fantasy UI
          </a>
          <a href="#set" className="hidden font-semibold hover:text-metal-ink lg:block">Set</a>
          <a href="#tema" className="hidden font-semibold hover:text-metal-ink lg:block">Tema</a>
          <a href="#pasang" className="hidden font-semibold hover:text-metal-ink lg:block">Pasang</a>
          <a href="#komponen" className="hidden font-semibold hover:text-metal-ink md:block">Komponen</a>
          <a href={REPO} className="hidden font-semibold hover:text-metal-ink md:block">GitHub</a>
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

      <main id="top">
        <Scene
          image={art("dragon")}
          onPointerMove={gleam}
          className="bg-background max-lg:[&>img]:top-auto max-lg:[&>img]:bottom-0 max-lg:[&>img]:h-[27rem] sm:max-lg:[&>img]:h-[36rem] max-lg:[&>img]:[mask-image:linear-gradient(transparent,#000_45%)] [--scene-focus:92%_60%] lg:[--scene-focus:78%_60%]"
        >
          <div aria-hidden className="absolute inset-0 hidden lg:block bg-[linear-gradient(90deg,rgb(8_14_34/0.6),rgb(8_14_34/0.28)_38%,transparent_58%)]" />
          <EmberField className="absolute inset-0" />
          <div className="relative mx-auto flex min-h-[54rem] max-w-7xl flex-col px-4 py-12 sm:min-h-[48rem] sm:px-8 lg:min-h-[min(52rem,calc(100svh-4rem))] lg:justify-center lg:py-20">
            <div className="lg:max-w-[31rem] xl:max-w-[39rem]">
              <h1 className="text-balance font-display text-(length:--hero-size) font-bold leading-[0.95] [text-shadow:0_2px_24px_rgb(0_0_0/0.5)]">
                Komponen React untuk aplikasi yang punya naga
              </h1>
              <p className="mt-6 max-w-lg text-xl leading-snug [text-shadow:0_1px_8px_rgb(0_0_0/0.8)]">
                {items.length} komponen fantasi dan {sets.length} layar game siap pakai dalam empat tema, dibangun dengan Tailwind CSS dan
                Radix. Kodenya disalin ke proyekmu, jadi bebas kamu ubah.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" seal={<Glyph name="star" />}>
                  <a href="#set">Mainkan layarnya</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="#komponen">Jelajahi komponen</a>
                </Button>
              </div>
            </div>
          </div>
        </Scene>

        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <section id="naga" className="grid items-center gap-10 pt-16 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-display text-(length:--heading-size) font-bold leading-none">Naganya terbangun</h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Pertarungan ini dirakit dari lima komponen: bingkai, dadu, bar nyawa, tombol mantra, dan slot
                mantra. Lempar dadunya. Makin lemah naganya, makin berat matanya.
              </p>
            </div>
            <Battle />
          </section>

          {sets.length > 0 ? (
            <section id="set" className="py-16">
              <h2 className="font-display text-(length:--heading-size) font-bold leading-none">Dirakit jadi layar game</h2>
              <p className="mb-6 mt-3 max-w-xl text-muted-foreground">
                Tiap layar tersusun dari komponen satuan dan benar-benar jalan. Pasang satu layar, semua
                komponennya ikut.
              </p>
              <Sets />
            </section>
          ) : null}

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
                  Daftarkan registry Fantasy di <code className="font-mono text-[0.85em]">components.json</code>.
                </p>
                <Code>{REGISTRY}</Code>
              </li>
              <li className="min-w-0">
                <p className="mb-3">Tambahkan komponen yang kamu mau. Pigmen dan animasinya ikut terpasang.</p>
                <Code>npx shadcn@latest add @fantasy/potion</Code>
              </li>
              <li className="min-w-0">
                <p className="mb-3">
                  {realm === "celestial"
                    ? "Mau seluruh palet tema Celestial juga? Langkah ini opsional dan mengganti warna dasar shadcn milikmu."
                    : "Pasang tema yang sedang kamu pilih, lalu aktifkan di elemen html atau di bagian halaman mana pun."}
                </p>
                <Code>{`npx shadcn@latest add @fantasy/${realm === "celestial" ? "realm" : realmItem}`}</Code>
                {realm === "celestial" ? null : (
                  <Code className="mt-3">{`<html data-realm="${realm}">`}</Code>
                )}
              </li>
            </ol>
          </section>

          <Gallery />
        </div>
      </main>

      <footer className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 py-8 text-muted-foreground sm:px-8">
          Fantasy UI, lisensi MIT. Tidak ada naga yang terluka secara permanen.
        </p>
      </footer>
    </>
  )
}
