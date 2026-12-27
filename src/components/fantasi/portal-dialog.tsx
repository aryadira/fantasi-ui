import * as React from "react"
import { Dialog } from "radix-ui"

import { playFx } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const RUNES = [
  "M3 1v14M3 2l6 4-6 4", "M2 15V1l7 5v9", "M5 1v14M1 5l8 6", "M2 1v14M8 1v14M2 6l6 4", "M5 1v14M1 4l4-3 4 3", "M2 1l6 7-6 7M8 1L2 8l6 7",
  "M2 1v14M2 1l6 3-6 4 6 7", "M5 1l4 4-4 4-4-4zM5 9l4 6M5 9l-4 6",
]

const RealmContext = React.createContext<string | undefined>(undefined)

function PortalDialog({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
  ...props
}: React.ComponentProps<typeof Dialog.Root>) {
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const [realm, setRealm] = React.useState<string>()
  const anchor = React.useRef<HTMLSpanElement>(null)
  const open = openProp ?? innerOpen

  // The dialog leaves the page's flow, so it has to bring its realm along.
  React.useLayoutEffect(() => {
    if (open) setRealm(anchor.current?.closest("[data-realm]")?.getAttribute("data-realm") ?? undefined)
  }, [open])

  return (
    <RealmContext value={realm}>
      <span ref={anchor} hidden />
      <Dialog.Root
        open={open}
        onOpenChange={(next) => {
          playSfx("whoosh", anchor.current?.parentElement)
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

const PortalDialogTrigger = Dialog.Trigger
const PortalDialogClose = Dialog.Close

function PortalDialogContent({
  closeLabel = "Close",
  className,
  children,
  ...props
}: React.ComponentProps<typeof Dialog.Content> & { closeLabel?: string }) {
  const realm = React.useContext(RealmContext)

  return (
    <Dialog.Portal>
      <style href="fantasi-portal-dialog" precedence="default">{`
        @keyframes fantasi-portal-open {
          0% { opacity: 0; scale: 0.08 0.4; filter: brightness(3) }
          60% { opacity: 1; scale: 1.03 0.99; filter: brightness(1.25) }
          100% { scale: 1; filter: none }
        }
        @keyframes fantasi-portal-close { to { opacity: 0; scale: 0.1 0.5; filter: brightness(3) } }
        @keyframes fantasi-portal-spin { to { transform: rotate(360deg) } }
        @keyframes fantasi-portal-fade { from { opacity: 0 } }
      `}</style>
      <div data-realm={realm} className="contents text-foreground">
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[radial-gradient(circle,color-mix(in_oklab,var(--lapis)_30%,rgb(8_12_24/0.66)),rgb(8_10_20/0.86)_70%)] backdrop-blur-[3px] data-[state=closed]:animate-fantasi-leave data-[state=open]:[animation:fantasi-portal-fade_300ms]" />
        <Dialog.Content
          data-slot="fantasi-portal-dialog"
          onAnimationStart={(event) => {
            if (event.target !== event.currentTarget || event.currentTarget.dataset.state !== "open") return
            playSfx("rune", event.currentTarget)
            playFx("burst", event.currentTarget, { amount: 0.9 })
          }}
          className={cn(
            "fixed inset-0 z-50 m-auto flex h-fit max-h-[94dvh] w-[min(94vw,29rem)] flex-col text-card-foreground outline-none drop-shadow-[0_18px_36px_rgb(0_0_0/0.5)] data-[state=closed]:[animation:fantasi-portal-close_240ms_ease-in_both] data-[state=open]:[animation:fantasi-portal-open_560ms_cubic-bezier(0.2,0.9,0.3,1)_both] motion-reduce:animate-none!",
            className
          )}
          {...props}
        >
          {/* A lancet window: the arch is the gate, the pane below holds the message */}
          <div className="mat-panel relative flex min-h-0 flex-col overflow-hidden border-(length:--realm-frame-w) border-metal bg-card [border-radius:50%_50%_18px_18px/190px_190px_18px_18px]">
            <div aria-hidden className="relative h-44 shrink-0 overflow-hidden bg-[color-mix(in_oklab,var(--ink)_45%,#000)]">
              <span className="absolute left-1/2 top-[92px] size-[34rem] -translate-1/2 [mask:radial-gradient(#000_4%,transparent_66%)]">
                <span className="absolute inset-0 rounded-full bg-[conic-gradient(var(--lapis),transparent_14%,var(--amethyst)_30%,transparent_46%,var(--lapis-ink)_62%,transparent_78%,var(--lapis))] opacity-80 motion-safe:[animation:fantasi-portal-spin_9s_linear_infinite]" />
                <span className="absolute inset-[14%] rounded-full bg-[conic-gradient(transparent,var(--gold)_9%,transparent_20%,transparent_50%,var(--lapis-ink)_60%,transparent_72%)] opacity-75 blur-[4px] motion-safe:[animation:fantasi-portal-spin_4.5s_linear_infinite]" />
              </span>
              <svg viewBox="0 0 200 200" className="absolute left-1/2 top-[92px] size-40 -translate-1/2 overflow-visible fill-none stroke-gold stroke-1 drop-shadow-[0_0_6px_var(--gold)]">
                <g className="origin-center motion-safe:[animation:fantasi-portal-spin_26s_linear_infinite]">
                  <circle cx="100" cy="100" r="96" />
                  <circle cx="100" cy="100" r="74" />
                  {RUNES.map((rune, i) => (
                    <path key={rune} d={rune} strokeWidth="1.6" transform={`rotate(${i * 45} 100 100) translate(95 7)`} />
                  ))}
                </g>
                <g className="origin-center motion-safe:[animation:fantasi-portal-spin_18s_linear_infinite_reverse]">
                  <path d="M100 34l57 99H43zM100 166L43 67h114z" strokeOpacity="0.8" />
                  <circle cx="100" cy="100" r="33" />
                </g>
              </svg>
              <span className="realm-pip absolute left-1/2 top-[92px] size-12 -translate-1/2 animate-fantasi-glow bg-white motion-reduce:animate-none" />
              <span className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-card to-transparent" />
            </div>
            <div className="min-h-0 overflow-y-auto px-7 pb-8 text-center">{children}</div>
            <span aria-hidden className="pointer-events-none absolute inset-1.5 border border-metal/45 [border-radius:50%_50%_13px_13px/184px_184px_13px_13px]" />
          </div>
          <span aria-hidden className="realm-ornament absolute left-1/2 top-0 size-7 -translate-1/2 bg-metal" />
          <Dialog.Close
            aria-label={closeLabel}
            className="absolute right-1 top-1 grid size-10 cursor-pointer place-items-center rounded-full border border-metal bg-card text-metal-ink outline-none transition-[rotate,background-color] duration-300 ease-out hover:rotate-90 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white motion-reduce:transition-none"
          >
            <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-none stroke-current stroke-[1.8] [stroke-linecap:round]">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </Dialog.Close>
        </Dialog.Content>
      </div>
    </Dialog.Portal>
  )
}

function PortalDialogTitle({ className, ...props }: React.ComponentProps<typeof Dialog.Title>) {
  return <Dialog.Title className={cn("font-display text-3xl font-semibold leading-tight", className)} {...props} />
}

function PortalDialogDescription({ className, ...props }: React.ComponentProps<typeof Dialog.Description>) {
  return <Dialog.Description className={cn("mt-2 text-muted-foreground", className)} {...props} />
}

function PortalDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mt-6 flex flex-wrap justify-center gap-3", className)} {...props} />
}

export { PortalDialog, PortalDialogTrigger, PortalDialogContent, PortalDialogTitle, PortalDialogDescription, PortalDialogFooter, PortalDialogClose }
