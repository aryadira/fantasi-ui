import * as React from "react"
import { Toast } from "radix-ui"

import { playFx } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const tones = {
  vermilion: "fill-vermilion",
  verdigris: "fill-verdigris",
  lapis: "fill-lapis",
  amethyst: "fill-amethyst",
  gold: "fill-gold",
}

type RavenMessage = {
  title: React.ReactNode
  description?: React.ReactNode
  /** Color of the wax seal. */
  tone?: keyof typeof tones
  action?: { label: string; onClick: () => void }
  /** Milliseconds on screen. */
  duration?: number
}

const RavenContext = React.createContext<((message: RavenMessage) => void) | null>(null)

/** Returns a function that sends a raven with a message. */
function useRavenToast() {
  const send = React.useContext(RavenContext)
  if (!send) throw new Error("useRavenToast needs a RavenToastProvider above it")
  return send
}

function RavenToastProvider({
  children,
  limit = 3,
  closeLabel = "Dismiss",
  label = "Notifications",
}: {
  children: React.ReactNode
  /** The oldest letters leave once more than this many are showing. */
  limit?: number
  closeLabel?: string
  label?: string
}) {
  const [letters, setLetters] = React.useState<(RavenMessage & { id: number; open: boolean })[]>([])
  const [realm, setRealm] = React.useState<string>()
  const anchor = React.useRef<HTMLSpanElement>(null)
  const nextId = React.useRef(0)

  const close = React.useCallback((id: number) => {
    setLetters((list) => list.map((letter) => (letter.id === id ? { ...letter, open: false } : letter)))
    // Long enough for the raven to leave.
    window.setTimeout(() => setLetters((list) => list.filter((letter) => letter.id !== id)), 900)
  }, [])

  const showing = letters.filter((letter) => letter.open)
  const oldest = showing.length > limit ? showing[0].id : undefined
  React.useEffect(() => {
    if (oldest !== undefined) close(oldest)
  }, [oldest, close])

  const send = React.useCallback((message: RavenMessage) => {
    setRealm(anchor.current?.closest("[data-realm]")?.getAttribute("data-realm") ?? undefined)
    playSfx("whoosh", anchor.current?.parentElement)
    const id = nextId.current++
    setLetters((list) => [...list, { ...message, id, open: true }])
  }, [])

  return (
    <RavenContext value={send}>
      <span ref={anchor} hidden />
      <Toast.Provider swipeDirection="right" label={label}>
        {children}
        <style href="fantasy-raven-toast" precedence="default">{`
          @keyframes fantasy-raven-in {
            0% { transform: translate(70vw, -45vh) rotate(-12deg) }
            70% { transform: translate(-8px, 6px) rotate(2deg) }
            100% { transform: none }
          }
          @keyframes fantasy-raven-out { to { transform: translate(-40vw, -90vh) rotate(-14deg) } }
          @keyframes fantasy-raven-drop { to { transform: translateY(30px); opacity: 0 } }
          @keyframes fantasy-raven-flap { from { transform: scaleY(1) } to { transform: scaleY(-0.7) } }
        `}</style>
        {letters.map((letter) => (
          <Toast.Root
            key={letter.id}
            open={letter.open}
            forceMount
            duration={letter.duration ?? 6000}
            onOpenChange={(open) => !open && close(letter.id)}
            data-slot="fantasy-raven-toast"
            className="group pointer-events-auto relative pt-11 outline-none data-[state=closed]:pointer-events-none data-[state=open]:[animation:fantasy-raven-in_850ms_cubic-bezier(0.2,0.7,0.3,1)_both] data-[swipe=move]:translate-x-(--radix-toast-swipe-move-x) motion-reduce:animate-none! motion-reduce:data-[state=closed]:hidden"
            onAnimationEnd={(event) => {
              if (event.target !== event.currentTarget || !letter.open) return
              playSfx("page", event.currentTarget)
              playFx("motes", event.currentTarget, { amount: 0.6 })
            }}
          >
            <Raven />
            <div className="drop-shadow-[0_8px_14px_rgb(0_0_0/0.35)] group-data-[state=closed]:[animation:fantasy-raven-drop_350ms_ease-in_both]">
              <div className="realm-round relative flex gap-4 border-(length:--realm-frame-w) border-metal bg-vellum bg-(image:--realm-grain) py-4 pl-4 pr-10 text-ink [--notch:6px] group-focus-visible:border-ring">
                <span aria-hidden className="realm-round pointer-events-none absolute inset-1 border border-metal/70 [--notch:5px]" />
                <svg aria-hidden viewBox="0 0 40 40" className="size-11 shrink-0 drop-shadow-[0_2px_2px_rgb(0_0_0/0.3)]">
                  <path d="M20 2c6 0 9 2 13 6s6 8 5 14-4 11-9 14-12 4-18 1S1 28 2 20 5 9 9 6s7-4 11-4Z" className={tones[letter.tone ?? "vermilion"]} />
                  <circle cx="20" cy="20" r="12" fill="none" stroke="#000" strokeOpacity="0.3" strokeWidth="1.5" />
                  <path d="M9 14c3-5 8-7 13-6" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
                  <path d="M20 11c.8 5.5 3 8 9 9-6 1-8.2 3.5-9 9-.8-5.5-3-8-9-9 6-1 8.2-3.5 9-9Z" fill="#000" fillOpacity="0.4" />
                </svg>
                <div className="min-w-0 flex-1">
                  <Toast.Title className="font-display text-xl font-semibold leading-tight">{letter.title}</Toast.Title>
                  {letter.description ? <Toast.Description className="mt-0.5 leading-snug">{letter.description}</Toast.Description> : null}
                  {letter.action ? (
                    <Toast.Action
                      altText={letter.action.label}
                      onClick={letter.action.onClick}
                      className="mt-2 cursor-pointer font-semibold underline decoration-metal decoration-2 underline-offset-4 outline-none hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink"
                    >
                      {letter.action.label}
                    </Toast.Action>
                  ) : null}
                </div>
                <Toast.Close
                  aria-label={closeLabel}
                  className="absolute right-2 top-2 grid size-8 cursor-pointer place-items-center rounded-full text-ink outline-none hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-ink"
                >
                  <svg aria-hidden viewBox="0 0 16 16" className="size-3 fill-none stroke-current stroke-2 [stroke-linecap:round]">
                    <path d="M3 3l10 10M13 3L3 13" />
                  </svg>
                </Toast.Close>
              </div>
            </div>
          </Toast.Root>
        ))}
        <Toast.Viewport
          data-realm={realm}
          className="pointer-events-none fixed bottom-0 right-0 z-100 flex max-h-dvh w-[min(23rem,100vw)] flex-col gap-1 p-4 outline-none"
        />
      </Toast.Provider>
    </RavenContext>
  )
}

/** Flaps while it arrives, then perches on the letter until it is dismissed. */
function Raven({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 80 58"
      className={cn(
        "pointer-events-none absolute right-10 top-0 z-10 h-[52px] overflow-visible fill-[color-mix(in_oklab,var(--lapis)_45%,#10141f)] stroke-metal group-data-[state=closed]:[animation:fantasy-raven-out_900ms_ease-in_both]",
        className
      )}
      strokeWidth="1"
      strokeLinejoin="round"
    >
      <path d="M27 42l-2 10M33 42v10M21 53l4-2 4 3M30 53l3-1 5 2" fill="none" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M3 21l13-6c3-6 13-7 18-1 12 4 24 14 42 28l-19-2c-12 6-25 5-32-3-5-5-8-10-9-15z" />
      <path d="M3 21l13-6c0 3 0 5 1 7z" className="fill-metal" />
      <circle cx="22" cy="16" r="2.2" className="fill-gold" stroke="none" />
      <path
        d="M27 24c13-1 24-8 32-22 2 17-7 32-23 32-6 0-9-4-9-10z"
        className="origin-[30px_26px] [transform-box:view-box] group-data-[state=closed]:[animation:fantasy-raven-flap_110ms_ease-in-out_infinite_alternate] group-data-[state=open]:[animation:fantasy-raven-flap_110ms_ease-in-out_8_alternate] motion-reduce:animate-none!"
      />
      <path d="M34 28c9-2 16-8 21-15M36 31c7-1 12-5 16-10" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export { RavenToastProvider, useRavenToast, type RavenMessage }
