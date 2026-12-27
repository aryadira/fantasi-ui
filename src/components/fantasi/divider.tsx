import * as React from "react"

import { cn } from "@/lib/utils"

function Divider({
  variant = "gem",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { variant?: "gem" | "sword" }) {
  return (
    <div
      role="separator"
      data-slot="fantasi-divider"
      className={cn("flex w-full items-center text-metal-ink", className)}
      {...props}
    >
      {variant === "sword" ? (
        <>
          <svg aria-hidden viewBox="0 0 64 28" className="h-7 w-16 shrink-0">
            <circle cx="6" cy="14" r="5" className="fill-vermilion stroke-metal-ink" strokeWidth="2" />
            <path d="M11 11h38v6H11z" className="fill-wood" />
            <path d="M18 11l4 6m4-6 4 6m4-6 4 6" className="stroke-metal" strokeWidth="1.5" />
            <path
              d="M49 3c5-3 9 0 9 3 0 2-2 3-2 5v6c0 2 2 3 2 5 0 3-4 6-9 3 2-3 2-19 0-22Z"
              className="fill-metal"
            />
          </svg>
          <span className="-ml-2 h-[10px] flex-1 bg-[linear-gradient(to_bottom,var(--muted-foreground)_50%,var(--border)_50%)] [clip-path:polygon(0_0,calc(100%-22px)_0,100%_50%,calc(100%-22px)_100%,0_100%)]" />
        </>
      ) : (
        <>
          <span className="h-px flex-1 bg-[linear-gradient(to_right,var(--realm-line-end,currentColor),currentColor)] opacity-60" />
          <span aria-hidden className="realm-divider mx-1 h-6 w-[108px] shrink-0 bg-metal bg-(image:--realm-sheen)" />
          <span className="h-px flex-1 bg-[linear-gradient(to_left,var(--realm-line-end,currentColor),currentColor)] opacity-60" />
        </>
      )}
    </div>
  )
}

export { Divider }
