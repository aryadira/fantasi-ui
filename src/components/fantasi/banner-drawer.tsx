import * as React from "react"
import { Dialog } from "radix-ui"

import { Glyph, type GlyphName } from "@/components/fantasi/glyph"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const tones = {
  vermilion: "bg-vermilion",
  verdigris: "bg-verdigris",
  lapis: "bg-lapis",
  amethyst: "bg-amethyst",
}

const RealmContext = React.createContext<string | undefined>(undefined)

function BannerDrawer({ open: openProp, defaultOpen = false, onOpenChange, children, ...props }: React.ComponentProps<typeof Dialog.Root>) {
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const [realm, setRealm] = React.useState<string>()
  const anchor = React.useRef<HTMLSpanElement>(null)
  const open = openProp ?? innerOpen

  // The banner leaves the page's flow, so it has to bring its realm along.
  React.useLayoutEffect(() => {
    if (open) setRealm(anchor.current?.closest("[data-realm]")?.getAttribute("data-realm") ?? undefined)
  }, [open])

  return (
    <RealmContext value={realm}>
      <span ref={anchor} hidden />
      <Dialog.Root
        open={open}
        onOpenChange={(next) => {
          playSfx(next ? "unroll" : "rollup", anchor.current?.parentElement)
          setInnerOpen(next)
          onOpenChange?.(next)
        }}
        {...props}
      >
        {children}
      </Dialog.Root>
    </RealmContext>
  )
}

const BannerDrawerTrigger = Dialog.Trigger
const BannerDrawerClose = Dialog.Close

function BannerDrawerContent({
  title,
  description,
  side = "right",
  tone = "lapis",
  glyph = "crown",
  closeLabel = "Close",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Dialog.Content>, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  side?: "left" | "right"
  tone?: keyof typeof tones
  /** Embroidered at the top of the cloth. */
  glyph?: GlyphName
  closeLabel?: string
}) {
  const realm = React.useContext(RealmContext)

  return (
    <Dialog.Portal>
      <style href="fantasi-banner-drawer" precedence="default">{`
        @keyframes fantasi-banner-pole { from { transform: translateX(var(--banner-from)) } }
        @keyframes fantasi-banner-drop {
          from { clip-path: inset(0 -20px 100% -20px) }
          to { clip-path: inset(0 -20px -20px -20px) }
        }
        @keyframes fantasi-banner-leave { to { transform: translateX(var(--banner-from)) } }
        @keyframes fantasi-banner-dim { from { opacity: 0 } }
      `}</style>
      <div data-realm={realm} className="contents">
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[rgb(10_14_26/0.62)] backdrop-blur-[2px] data-[state=closed]:animate-fantasi-leave data-[state=open]:[animation:fantasi-banner-dim_300ms]" />
        <Dialog.Content
          data-slot="fantasi-banner-drawer"
          {...(description ? {} : { "aria-describedby": undefined })}
          className={cn(
            "fixed top-0 z-50 flex h-dvh w-[min(24rem,94vw)] flex-col px-6 pt-5 text-white outline-none [filter:drop-shadow(0_12px_20px_rgb(0_0_0/0.4))] data-[state=closed]:[animation:fantasi-banner-leave_300ms_ease-in_both] data-[state=open]:[animation:fantasi-banner-pole_340ms_ease-out_both] motion-reduce:animate-none!",
            side === "right" ? "right-0 [--banner-from:110%]" : "left-0 [--banner-from:-110%]",
            className
          )}
          {...props}
        >
          <div aria-hidden className="relative z-10 -mx-3 h-3 shrink-0">
            <span className="mat-metal absolute inset-x-3 top-1 h-1.5 rounded-full bg-metal" />
            <span className="realm-ornament absolute -left-1 top-1/2 size-7 -translate-y-1/2 bg-metal" />
            <span className="realm-ornament absolute -right-1 top-1/2 size-7 -translate-y-1/2 bg-metal" />
          </div>
          <div className="-mt-1 mb-4 flex min-h-0 flex-1 flex-col motion-safe:[animation:fantasi-banner-drop_650ms_240ms_cubic-bezier(0.3,1,0.4,1)_both]">
            {/* A gold hem shows as the gap between two swallowtails */}
            <div className="flex min-h-0 flex-1 bg-metal p-[2px] pt-0 [clip-path:polygon(0_0,100%_0,100%_100%,50%_calc(100%-46px),0_100%)]">
              <div className={cn("flex min-h-0 w-full flex-col bg-[linear-gradient(90deg,rgb(0_0_0/0.2),transparent_14%,rgb(255_255_255/0.08)_28%,transparent_44%,rgb(0_0_0/0.12)_62%,rgb(255_255_255/0.07)_80%,rgb(0_0_0/0.18)),linear-gradient(transparent_40%,rgb(0_0_0/0.35))] px-3 pb-16 [clip-path:polygon(0_0,100%_0,100%_calc(100%-1px),50%_calc(100%-47px),0_calc(100%-1px))]", tones[tone])}>
                <div className="flex shrink-0 flex-col items-center gap-2 px-9 pb-5 pt-7 text-center">
                  <span aria-hidden className="relative grid size-20 place-items-center">
                    <span className="absolute inset-0 rounded-full border border-gold" />
                    <span className="absolute inset-1.5 rounded-full border border-gold/50" />
                    <Glyph name={glyph} className="size-11 text-gold" />
                  </span>
                  <Dialog.Title className="font-display text-3xl font-semibold leading-none">{title}</Dialog.Title>
                  {description ? <Dialog.Description className="leading-snug">{description}</Dialog.Description> : null}
                </div>
                <div className="realm-round mat-panel min-h-0 flex-1 overflow-y-auto border border-metal bg-card p-5 text-card-foreground [--notch:5px]">{children}</div>
              </div>
            </div>
          </div>
          <Dialog.Close
            aria-label={closeLabel}
            className="absolute right-9 top-11 grid size-9 cursor-pointer place-items-center rounded-full border border-gold text-white outline-none transition-[rotate,background-color] duration-300 ease-out hover:rotate-90 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white motion-reduce:transition-none"
          >
            <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 fill-none stroke-current stroke-2 [stroke-linecap:round]">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </Dialog.Close>
        </Dialog.Content>
      </div>
    </Dialog.Portal>
  )
}

export { BannerDrawer, BannerDrawerTrigger, BannerDrawerContent, BannerDrawerClose }
