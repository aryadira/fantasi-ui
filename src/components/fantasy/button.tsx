import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { gleam, playFx, pop, type FxName } from "@/lib/fantasy-fx"
import { playSfx, type SfxName } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "notch realm-gleam inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap font-semibold outline-none transition-[translate,filter] duration-150 [--edge-w:1px] hover:brightness-110 focus-visible:[--edge-w:3px] focus-visible:[--edge:var(--ring)] active:translate-y-[2px] active:brightness-90 disabled:pointer-events-none disabled:opacity-50 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        gilded: "notch-metal [text-shadow:0_1px_0_rgb(255_255_255/0.35)] [--edge:var(--metal-ink)] [--fill:var(--button)] text-button-ink",
        vermilion: "notch-enamel text-white [--edge:var(--vermilion-ink)] [--fill:var(--vermilion)]",
        verdigris: "notch-enamel text-white [--edge:var(--verdigris-ink)] [--fill:var(--verdigris)]",
        lapis: "notch-enamel text-white [--edge:var(--lapis-ink)] [--fill:var(--lapis)]",
        amethyst: "notch-enamel text-white [--edge:var(--amethyst-ink)] [--fill:var(--amethyst)]",
        stone: "notch-stone text-foreground [--edge:var(--input)] [--fill:var(--secondary)]",
        outline:
          "text-foreground [--edge:var(--input)] [--fill:var(--card)] hover:[--fill:var(--accent)]",
        ghost:
          "text-foreground [--edge:transparent] [--fill:transparent] hover:[--fill:var(--accent)]",
      },
      size: {
        sm: "h-8 px-3.5 text-sm [--notch:5px]",
        default: "h-10 px-5 text-base [--notch:7px]",
        lg: "h-13 px-8 text-lg [--edge-w:2px] [--notch:10px]",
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
  fx = false,
  seal,
  children,
  onClick,
  onPointerMove,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    /** Sound played on click, or false for a silent button. */
    sfx?: SfxName | false
    /** An icon in a dark disc at the start of the button, for main actions. */
    seal?: React.ReactNode
    /** Particles thrown on click. Keep it for the actions that matter. */
    fx?: FxName | false
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="fantasy-button"
      className={cn(buttonVariants({ variant, size }), className)}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        if (sfx) playSfx(sfx, event.currentTarget)
        if (fx) {
          playFx(fx, event.currentTarget)
          pop(event.currentTarget)
        }
        onClick?.(event)
      }}
      onPointerMove={(event: React.PointerEvent<HTMLButtonElement>) => {
        gleam(event)
        onPointerMove?.(event)
      }}
      {...props}
    >
      {seal ? (
        <span
          aria-hidden
          className="-ml-[0.9em] grid aspect-square h-[calc(100%-10px)] place-items-center rounded-full bg-ink text-gold shadow-[0_0_0_1px_var(--metal),inset_0_1px_3px_rgb(0_0_0/0.5)] [&_svg]:size-[58%]"
        >
          {seal}
        </span>
      ) : null}
      <Slot.Slottable>{children}</Slot.Slottable>
    </Comp>
  )
}

export { Button, buttonVariants }
