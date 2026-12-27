import * as React from "react"
import { Select } from "radix-ui"

import { gleam } from "@/lib/fantasi-fx"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

type ScrollOption = {
  value: string
  label: string
  hint?: string
  icon?: React.ReactNode
  disabled?: boolean
}

/** A slim gold rod with a star at each end. */
function Rod({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("absolute block h-2.5", className)}>
      <span className="mat-metal absolute inset-0 rounded-full bg-metal" />
      <span className="realm-pip absolute -left-4 top-1/2 size-6 -translate-y-1/2 bg-metal bg-(image:--realm-sheen)" />
      <span className="realm-pip absolute -right-4 top-1/2 size-6 -translate-y-1/2 bg-metal bg-(image:--realm-sheen)" />
    </span>
  )
}

/** A select whose options unroll from a scroll. */
function ScrollSelect({
  label,
  options,
  placeholder = "Choose…",
  id,
  className,
  onValueChange,
  onOpenChange,
  ref,
  ...props
}: Omit<React.ComponentProps<typeof Select.Root>, "children"> & {
  label: React.ReactNode
  options: ScrollOption[]
  placeholder?: string
  id?: string
  className?: string
  ref?: React.Ref<HTMLButtonElement>
}) {
  const fallbackId = React.useId()
  const triggerId = id ?? fallbackId
  const box = React.useRef<HTMLDivElement>(null)

  return (
    <div ref={box} data-slot="fantasi-scroll-select" className={cn("w-full max-w-sm", className)}>
      <label htmlFor={triggerId} className="mb-2.5 block text-lg font-semibold">{label}</label>
      <Select.Root
        onOpenChange={(open) => {
          playSfx(open ? "unroll" : "rollup", box.current)
          onOpenChange?.(open)
        }}
        onValueChange={(value) => {
          playSfx("choose", box.current)
          onValueChange?.(value)
        }}
        {...props}
      >
        {/* The rolled scroll: a cylinder of paper with caps and a tie */}
        <Select.Trigger
          ref={ref}
          id={triggerId}
          onPointerMove={gleam}
          className="group realm-gleam relative mx-3 flex h-13 w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 bg-vellum bg-[linear-gradient(rgb(90_60_25/0.28),#fff8_32%,transparent_55%,rgb(90_60_25/0.34))] px-7 text-left text-lg text-ink outline-none drop-shadow-[0_4px_6px_rgb(0_0_0/0.25)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
        >
          {["-left-3", "-right-3 -scale-x-100"].map((side) => (
            <svg key={side} aria-hidden viewBox="0 0 18 60" className={cn("absolute -top-1 h-15 w-[18px] overflow-visible", side)}>
              <path d="M12 2h5v56h-5c-4-8-6-18-6-28S8 10 12 2z" className="fill-metal stroke-metal-ink" strokeWidth="0.8" />
              <path d="M12 2h2c-4 10-5 40 0 56h-2C5 44 5 16 12 2z" fill="#fff" fillOpacity="0.55" />
              <path d="M3 24c.4 4 1.5 5.5 5 6-3.5.5-4.6 2-5 6-.4-4-1.5-5.5-5-6 3.5-.5 4.6-2 5-6z" className="fill-metal stroke-metal-ink" strokeWidth="0.5" />
            </svg>
          ))}
          <span className="min-w-0 flex-1 truncate font-semibold">
            <Select.Value placeholder={placeholder} />
          </span>
          <Select.Icon asChild>
            <svg aria-hidden viewBox="0 0 16 16" className="size-4 shrink-0 fill-none stroke-current stroke-2 transition-transform duration-300 group-data-[state=open]:rotate-180 motion-reduce:transition-none">
              <path d="M2 5l6 6 6-6" />
            </svg>
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content
            position="popper"
            sideOffset={10}
            collisionPadding={16}
            className="relative z-50 w-(--radix-select-trigger-width) py-1 drop-shadow-[0_14px_20px_rgb(0_0_0/0.32)] data-[state=open]:animate-fantasi-unfurl motion-reduce:animate-none"
          >
            <Rod className="inset-x-0 top-0 z-10" />
            <Select.Viewport className="mx-2 max-h-96 bg-vellum bg-(image:--realm-grain) px-2 py-5 text-ink shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--ink)_35%,transparent),inset_0_0_26px_rgb(120_80_30/0.18)]">
              {options.map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className="group/item relative flex cursor-pointer select-none items-center gap-3 rounded-full py-2 pl-4 pr-10 text-lg leading-tight outline-none transition-[padding,background-color] duration-150 data-disabled:cursor-not-allowed data-disabled:opacity-45 data-highlighted:bg-ink/10 data-highlighted:pl-6 motion-reduce:transition-none [&_svg]:size-7"
                >
                  {option.icon}
                  <span className="min-w-0">
                    <Select.ItemText>{option.label}</Select.ItemText>
                    {option.hint ? <span className="block text-base opacity-80">{option.hint}</span> : null}
                  </span>
                  <Select.ItemIndicator className="absolute right-4">
                    <span aria-hidden className="realm-pip block size-5 bg-[color-mix(in_oklab,var(--vermilion)_85%,black)]" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
            <Rod className="inset-x-0 bottom-0 z-10" />
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  )
}

export { ScrollSelect, type ScrollOption }
