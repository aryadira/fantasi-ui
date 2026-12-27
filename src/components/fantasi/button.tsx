import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { playSfx, type SfxName } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "notch inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap font-semibold outline-none transition-[translate,filter] duration-150 [--edge-w:1px] hover:brightness-110 focus-visible:[--edge-w:3px] focus-visible:[--edge:var(--ring)] active:translate-y-px active:brightness-95 disabled:pointer-events-none disabled:opacity-50 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        gilded: "text-ink [--edge:var(--metal-ink)] [--fill:var(--metal)]",
        vermilion: "text-white [--edge:var(--vermilion-ink)] [--fill:var(--vermilion)]",
        verdigris: "text-white [--edge:var(--verdigris-ink)] [--fill:var(--verdigris)]",
        lapis: "text-white [--edge:var(--lapis-ink)] [--fill:var(--lapis)]",
        outline:
          "text-foreground [--edge:var(--input)] [--fill:var(--card)] hover:[--fill:var(--accent)]",
        ghost:
          "text-foreground [--edge:transparent] [--fill:transparent] hover:[--fill:var(--accent)]",
      },
      size: {
        sm: "h-8 px-3.5 text-sm [--notch:5px]",
        default: "h-10 px-5 text-base [--notch:7px]",
        lg: "h-12 px-7 text-lg [--notch:9px]",
        icon: "size-10 [--notch:7px]",
      },
    },
    defaultVariants: { variant: "gilded", size: "default" },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  sfx = "press",
  onClick,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    /** Sound played on click, or false for a silent button. */
    sfx?: SfxName | false
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="fantasi-button"
      className={cn(buttonVariants({ variant, size }), className)}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        if (sfx) playSfx(sfx, event.currentTarget)
        onClick?.(event)
      }}
      {...props}
    />
  )
}

export { Button, buttonVariants }
