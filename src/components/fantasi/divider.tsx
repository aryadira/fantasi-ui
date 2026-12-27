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
      className={cn("flex w-full items-center text-gold-ink", className)}
      {...props}
    >
      {variant === "sword" ? (
        <>
          <svg aria-hidden viewBox="0 0 64 28" className="h-7 w-16 shrink-0">
            <circle cx="6" cy="14" r="5" className="fill-vermilion stroke-gold-ink" strokeWidth="2" />
            <path d="M11 11h38v6H11z" className="fill-wood" />
            <path d="M18 11l4 6m4-6 4 6m4-6 4 6" className="stroke-gold" strokeWidth="1.5" />
            <path
              d="M49 3c5-3 9 0 9 3 0 2-2 3-2 5v6c0 2 2 3 2 5 0 3-4 6-9 3 2-3 2-19 0-22Z"
              className="fill-gold"
            />
          </svg>
          <span className="-ml-2 h-[10px] flex-1 bg-[linear-gradient(to_bottom,var(--muted-foreground)_50%,var(--border)_50%)] [clip-path:polygon(0_0,calc(100%-22px)_0,100%_50%,calc(100%-22px)_100%,0_100%)]" />
        </>
      ) : (
        <>
          <span className="h-px flex-1 bg-current opacity-60" />
          <svg aria-hidden viewBox="0 0 72 16" className="mx-1 h-4 w-[72px] shrink-0">
            <path d="M36 1l8 7-8 7-8-7z" className="fill-gold" />
            <path d="M14 5l4 3-4 3-4-3zM58 5l4 3-4 3-4-3z" fill="currentColor" />
            <path d="M0 8h8M20 8h6M46 8h6M64 8h8" stroke="currentColor" />
          </svg>
          <span className="h-px flex-1 bg-current opacity-60" />
        </>
      )}
    </div>
  )
}

export { Divider }
