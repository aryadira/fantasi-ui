import * as React from "react"
import { Tabs } from "radix-ui"

import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const tones = {
  vermilion: "bg-vermilion text-white",
  verdigris: "bg-verdigris text-white",
  lapis: "bg-lapis text-white",
  amethyst: "bg-amethyst text-white",
  gold: "bg-gold text-ink",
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
        "realm-round relative w-full border border-border border-t-4 border-t-wood bg-card text-card-foreground [--notch:5px] shadow-[4px_4px_0_var(--muted),5px_5px_0_var(--border)]",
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
        "px-6 pb-6 pt-3 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
        className
      )}
      {...props}
    />
  )
}

export { GrimoireTabs, GrimoireTabsList, GrimoireTabsTrigger, GrimoireTabsContent }
