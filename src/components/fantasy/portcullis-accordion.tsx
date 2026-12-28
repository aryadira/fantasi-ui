import * as React from "react"
import { Accordion } from "radix-ui"

import { playFx } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

/** Answers behind gates. Takes the same props as Radix Accordion. */
function PortcullisAccordion({ className, ...props }: React.ComponentProps<typeof Accordion.Root>) {
  return (
    <>
      <style href="fantasy-portcullis-accordion" precedence="default">{`
        @keyframes fantasy-gate-open { from { height: 0 } to { height: var(--radix-accordion-content-height) } }
        @keyframes fantasy-gate-close { from { height: var(--radix-accordion-content-height) } to { height: 0 } }
      `}</style>
      <Accordion.Root data-slot="fantasy-portcullis-accordion" className={cn("grid w-full gap-5", className)} {...props} />
    </>
  )
}

function PortcullisItem({
  title,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Accordion.Item>, "title"> & { title: React.ReactNode }) {
  const bars = React.useId()

  return (
    <Accordion.Item
      data-slot="fantasy-portcullis-item"
      className={cn("group/gate relative drop-shadow-[0_5px_8px_rgb(0_0_0/0.22)] data-disabled:opacity-55", className)}
      {...props}
    >
      <Accordion.Header className="relative z-10">
        <Accordion.Trigger
          onClick={(event) => {
            const wall = event.currentTarget
            const closing = wall.dataset.state === "open"
            playSfx("chain", wall)
            if (closing)
              window.setTimeout(() => {
                playSfx("thud", wall)
                const box = wall.getBoundingClientRect()
                playFx("puff", wall, { amount: 0.6, at: { x: box.left + box.width / 2, y: box.bottom + 24 } })
              }, 420)
          }}
          className="realm-round mat-panel flex min-h-14 w-full cursor-pointer items-center gap-4 border-(length:--realm-frame-w) border-metal bg-card py-2.5 pl-6 pr-4 text-left font-display text-xl font-semibold leading-tight outline-none transition-colors [--notch:7px] hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring disabled:cursor-not-allowed"
        >
          <span className="min-w-0 flex-1">{title}</span>
          {/* The winch turns as the chain runs */}
          <svg aria-hidden viewBox="0 0 32 32" className="size-8 shrink-0 fill-none stroke-metal-ink transition-[rotate] duration-700 ease-[cubic-bezier(0.3,1.3,0.5,1)] group-data-[state=open]/gate:rotate-225 motion-reduce:transition-none">
            <circle cx="16" cy="16" r="10" strokeWidth="1.5" />
            <circle cx="16" cy="16" r="6.5" strokeWidth="1" strokeOpacity="0.6" />
            <path d="M16 1v30M1 16h30" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M16 11c.6 3 2 4.4 5 5-3 .6-4.4 2-5 5-.6-3-2-4.4-5-5 3-.6 4.4-2 5-5Z" className="fill-gold" stroke="none" />
          </svg>
        </Accordion.Trigger>
      </Accordion.Header>
      <div className="relative mx-6 -mt-px min-h-9 overflow-hidden rounded-b-lg border border-t-0 border-metal/70 bg-[color-mix(in_oklab,var(--ink)_55%,#000)]">
        <Accordion.Content className="overflow-hidden data-[state=closed]:[animation:fantasy-gate-close_450ms_ease-in] data-[state=open]:[animation:fantasy-gate-open_550ms_ease-out] motion-reduce:animate-none!">
          <div className="mat-panel bg-popover px-5 py-5 text-popover-foreground">{children}</div>
        </Accordion.Content>
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[calc(100%+6px)] w-full transition-transform duration-600 ease-in-out group-data-[state=open]/gate:-translate-y-[110%] motion-reduce:transition-none"
        >
          <defs>
            <pattern id={bars} width="24" height="42" patternUnits="userSpaceOnUse" x="4" y="-6" className="stroke-metal">
              <path d="M12 0v42M0 20h24" strokeWidth="2" />
              <path d="M12 14c.7 4 2 5.3 6 6-4 .7-5.3 2-6 6-.7-4-2-5.3-6-6 4-.7 5.3-2 6-6Z" className="fill-metal" stroke="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${bars})`} />
        </svg>
      </div>
    </Accordion.Item>
  )
}

export { PortcullisAccordion, PortcullisItem }
