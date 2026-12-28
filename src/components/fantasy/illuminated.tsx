import * as React from "react"

import { cn } from "@/lib/utils"

const tones = {
  lapis: "fill-lapis",
  vermilion: "fill-vermilion",
  verdigris: "fill-verdigris",
  amethyst: "fill-amethyst",
}

function Illuminated({
  tone = "lapis",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"p">, "children"> & {
  tone?: keyof typeof tones
  children: string
}) {
  const leaf = React.useId()
  const [initial = "", ...rest] = Array.from(children)

  return (
    <p
      data-slot="fantasy-illuminated"
      className={cn("text-lg leading-relaxed after:block after:clear-both", className)}
      {...props}
    >
      <span className="sr-only">{children}</span>
      <span aria-hidden>
        <svg viewBox="0 0 96 96" className="float-left mr-4 mt-1.5 size-28 drop-shadow-[0_3px_4px_rgb(0_0_0/0.3)]">
          <linearGradient id={leaf} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--gold)" />
            <stop offset="0.35" stopColor="color-mix(in oklab, var(--gold) 45%, white)" />
            <stop offset="0.55" stopColor="var(--gold)" />
            <stop offset="1" stopColor="color-mix(in oklab, var(--gold) 70%, black)" />
          </linearGradient>
          <rect width="96" height="96" fill={`url(#${leaf})`} />
          <rect x="5" y="5" width="86" height="86" className={tones[tone]} />
          <g fill="none" stroke={`url(#${leaf})`} strokeWidth="1.8" strokeLinecap="round">
            <path d="M9 87C9 60 11 38 22 26s20-8 18 0-13 6-10-1" />
            <path d="M87 9c0 27-2 49-13 61s-20 8-18 0 13-6 10 1" />
            <path d="M9 87c22 0 34 0 44-7M87 9C65 9 53 9 43 16" />
            <path d="M12 52c8 0 12 5 9 10s-9 1-6-3M84 44c-8 0-12-5-9-10s9-1 6 3" />
          </g>
          <g className="fill-vermilion stroke-gold" strokeWidth="1">
            <circle cx="14" cy="14" r="3.5" />
            <circle cx="82" cy="82" r="3.5" />
          </g>
          <text
            x="48"
            y="68"
            textAnchor="middle"
            className="fill-[#fbf4dc] font-display text-[62px] font-bold"
          >
            {initial.toUpperCase()}
          </text>
        </svg>
        {rest.join("")}
      </span>
    </p>
  )
}

export { Illuminated }
