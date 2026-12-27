import * as React from "react"
import { Tabs } from "radix-ui"

import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const tones = {
  vermilion: "mat-enamel bg-vermilion text-white",
  verdigris: "mat-enamel bg-verdigris text-white",
  lapis: "mat-enamel bg-lapis text-white",
  amethyst: "mat-enamel bg-amethyst text-white",
  gold: "mat-metal bg-gold text-ink",
}

function GrimoireTabs({
  ref,
  className,
  onValueChange,
  ...props
}: React.ComponentProps<typeof Tabs.Root>) {
  const root = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => root.current!)

  return (
    <Tabs.Root
      ref={root}
      onValueChange={(value) => {
        playSfx("page", root.current)
        onValueChange?.(value)
      }}
      data-slot="fantasi-grimoire-tabs"
      className={cn(
        "realm-round mat-panel relative w-full border border-border bg-card text-card-foreground [--notch:5px] shadow-[0_-7px_0_var(--wood),3px_3px_0_var(--muted),4px_4px_0_var(--border),7px_7px_0_var(--muted),8px_8px_0_var(--border),12px_12px_0_var(--wood),12px_18px_24px_rgb(0_0_0/0.25)]",
        className
      )}
      {...props}
    />
  )
}

function GrimoireTabsList({ className, ...props }: React.ComponentProps<typeof Tabs.List>) {
  return (
    <Tabs.List
      data-slot="fantasi-grimoire-tabs-list"
      className={cn("flex h-20 items-start gap-2 px-4 sm:gap-3 sm:px-6", className)}
      {...props}
    />
  )
}

function GrimoireTabsTrigger({
  tone = "vermilion",
  className,
  children,
  ...props
}: React.ComponentProps<typeof Tabs.Trigger> & { tone?: keyof typeof tones }) {
  return (
    <Tabs.Trigger
      data-slot="fantasi-grimoire-tabs-trigger"
      className={cn(
        "group flex h-12 min-w-0 cursor-pointer items-end justify-center px-3 pb-4 font-semibold outline-none transition-[height,filter] duration-300 ease-out [clip-path:polygon(0_0,100%_0,100%_100%,50%_calc(100%-10px),0_100%)] hover:h-14 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:h-[72px] data-[state=inactive]:brightness-90 motion-reduce:transition-none sm:px-5",
        tones[tone],
        className
      )}
      {...props}
    >
      <span className="truncate border-b-2 border-transparent leading-tight group-focus-visible:border-current">
        {children}
      </span>
    </Tabs.Trigger>
  )
}

function GrimoireTabsContent({ className, ...props }: React.ComponentProps<typeof Tabs.Content>) {
  return (
    <Tabs.Content
      data-slot="fantasi-grimoire-tabs-content"
      className={cn(
        "origin-top px-6 pb-6 pt-3 outline-none data-[state=active]:animate-fantasi-arrive motion-reduce:animate-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
        className
      )}
      {...props}
    />
  )
}

export { GrimoireTabs, GrimoireTabsList, GrimoireTabsTrigger, GrimoireTabsContent }
