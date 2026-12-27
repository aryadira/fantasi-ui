import * as React from "react"

import { cn } from "@/lib/utils"

const tones = {
  vermilion: "[--cloth:var(--vermilion)] text-white",
  verdigris: "[--cloth:var(--verdigris)] text-white",
  lapis: "[--cloth:var(--lapis)] text-white",
  amethyst: "[--cloth:var(--amethyst)] text-white",
  gold: "[--cloth:var(--gold)] text-ink",
  vellum: "[--cloth:var(--vellum)] text-ink",
}

/** A folded ribbon that unrolls when it appears. */
function RibbonBanner({
  as: Tag = "h2",
  tone = "lapis",
  className,
  children,
  ...props
}: React.ComponentProps<"h2"> & {
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "div"
  tone?: keyof typeof tones
}) {
  const tail = (left: boolean) => (
    <span
      aria-hidden
      className={cn(
        "absolute top-2.5 -z-10 h-full w-14 bg-metal",
        left
          ? "left-0 [clip-path:polygon(0_0,100%_0,100%_100%,0_100%,16px_50%)] motion-safe:[animation:fantasi-ribbon-left_420ms_320ms_cubic-bezier(0.2,1.3,0.4,1)_both]"
          : "right-0 [clip-path:polygon(0_0,100%_0,calc(100%-16px)_50%,100%_100%,0_100%)] motion-safe:[animation:fantasi-ribbon-right_420ms_320ms_cubic-bezier(0.2,1.3,0.4,1)_both]"
      )}
    >
      <span
        className={cn(
          "absolute inset-[1.5px] bg-[color-mix(in_oklab,var(--cloth)_76%,black)]",
          left ? "[clip-path:polygon(0_0,100%_0,100%_100%,0_100%,16px_50%)]" : "[clip-path:polygon(0_0,100%_0,calc(100%-16px)_50%,100%_100%,0_100%)]"
        )}
      />
    </span>
  )

  return (
    <Tag
      data-slot="fantasi-ribbon-banner"
      className={cn("relative isolate mx-auto mb-2.5 flex w-fit max-w-full px-8 font-display text-2xl font-semibold leading-tight drop-shadow-[0_7px_7px_rgb(0_0_0/0.28)]", tones[tone], className)}
      {...props}
    >
      <style href="fantasi-ribbon-banner" precedence="default">{`
        @keyframes fantasi-ribbon-open { from { clip-path: inset(0 50% -20px 50%) } to { clip-path: inset(0 0 -20px 0) } }
        @keyframes fantasi-ribbon-left { from { transform: translateX(46px); opacity: 0 } }
        @keyframes fantasi-ribbon-right { from { transform: translateX(-46px); opacity: 0 } }
        @keyframes fantasi-ribbon-shine { from { transform: translateX(-120%) skewX(-20deg) } to { transform: translateX(520%) skewX(-20deg) } }
      `}</style>
      {tail(true)}
      {tail(false)}
      <span className="relative min-w-0 motion-safe:[animation:fantasi-ribbon-open_520ms_cubic-bezier(0.2,0.9,0.3,1)_both]">
        {/* The folds that tuck the tails behind */}
        <span aria-hidden className="absolute left-0 top-full h-2.5 w-6 bg-[color-mix(in_oklab,var(--cloth)_45%,black)] [clip-path:polygon(0_0,100%_0,100%_100%)]" />
        <span aria-hidden className="absolute right-0 top-full h-2.5 w-6 bg-[color-mix(in_oklab,var(--cloth)_45%,black)] [clip-path:polygon(0_0,100%_0,0_100%)]" />
        <span className="relative flex items-center justify-center gap-3 overflow-hidden border border-metal bg-(--cloth) bg-[linear-gradient(90deg,rgb(0_0_0/0.16),transparent_16%,rgb(255_255_255/0.12)_50%,transparent_84%,rgb(0_0_0/0.16))] px-6 py-2.5 text-center">
          <span aria-hidden className="absolute inset-x-0 inset-y-1 border-y border-current opacity-35" />
          <span aria-hidden className="absolute inset-y-0 left-0 w-1/5 bg-white/30 blur-sm motion-safe:[animation:fantasi-ribbon-shine_1100ms_600ms_ease-in-out_both] motion-reduce:hidden" />
          <span aria-hidden className="realm-pip size-3.5 shrink-0 bg-current opacity-80" />
          <span className="relative min-w-0">{children}</span>
          <span aria-hidden className="realm-pip size-3.5 shrink-0 bg-current opacity-80" />
        </span>
      </span>
    </Tag>
  )
}

export { RibbonBanner }
