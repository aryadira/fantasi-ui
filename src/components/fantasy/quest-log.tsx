import * as React from "react"

import { playFx, shake } from "@/lib/fantasy-fx"
import { playSfx } from "@/lib/fantasy-sfx"
import { cn } from "@/lib/utils"

function QuestLog({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="fantasy-quest-log"
      className={cn("w-full divide-y-2 divide-dotted divide-ink/25 bg-vellum bg-(image:--realm-grain) p-7 text-ink shadow-[inset_0_0_40px_rgb(90_55_15/0.3),0_8px_18px_rgb(0_0_0/0.3)] [clip-path:polygon(0_6px,8%_0,21%_5px,37%_1px,52%_6px,68%_0,83%_5px,100%_1px,calc(100%-3px)_24%,100%_51%,calc(100%-5px)_76%,100%_100%,88%_calc(100%-5px),71%_100%,55%_calc(100%-6px),34%_100%,16%_calc(100%-5px),2px_100%,5px_72%,0_47%,4px_22%)]", className)}
      {...props}
    />
  )
}

function Quest({
  title,
  giver,
  reward,
  completed = false,
  completedLabel = "Complete",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & {
  title: React.ReactNode
  giver?: React.ReactNode
  reward?: React.ReactNode
  completed?: boolean
  completedLabel?: string
}) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  const wasCompleted = React.useRef(completed)

  React.useEffect(() => {
    if (completed && !wasCompleted.current) {
      playSfx("complete", heading.current, { auto: true })
      playFx("burst", heading.current)
      shake(heading.current?.closest("li"), 3)
    }
    wasCompleted.current = completed
  }, [completed])

  return (
    <li
      data-slot="fantasy-quest"
      data-state={completed ? "completed" : "active"}
      className={cn("relative py-5 first:pt-0 last:pb-0", className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 ref={heading} className="font-display text-2xl font-semibold leading-tight">{title}</h4>
          {giver ? <p className="opacity-75">{giver}</p> : null}
        </div>
        {completed ? (
          <span className="shrink-0 -rotate-6 animate-fantasy-arrive border-4 border-double border-current px-2 py-0.5 font-display text-lg font-bold leading-tight text-[#8d2410] mix-blend-multiply motion-reduce:animate-none">
            {completedLabel}
          </span>
        ) : reward ? (
          <span className="realm-round mat-metal shrink-0 bg-gold px-2.5 py-0.5 font-semibold text-ink [--notch:4px]">{reward}</span>
        ) : null}
      </div>
      <ul className="mt-3 grid gap-1">{children}</ul>
    </li>
  )
}

function QuestObjective({
  checked,
  onCheckedChange,
  disabled,
  className,
  children,
}: {
  checked: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <li data-slot="fantasy-quest-objective" className={className}>
      <label
        className={cn(
          "group flex cursor-pointer items-start gap-3 py-1 text-lg leading-snug",
          disabled && "cursor-not-allowed opacity-50"
        )}
      >
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(event) => {
            playSfx(event.target.checked ? "scratch" : "erase", event.target)
            onCheckedChange?.(event.target.checked)
          }}
          className="peer sr-only"
        />
        <span
          aria-hidden
          className="mt-0.5 size-5 shrink-0 border-2 border-ink/60 bg-white/30 peer-focus-visible:ring-2 peer-focus-visible:ring-ink"
        >
          <svg viewBox="0 0 20 20" className="size-full overflow-visible fill-none stroke-[#a02d14] stroke-[3] [stroke-linecap:round]">
            <path
              pathLength={1}
              d="M2 3c5 4 9 9 16 14M18 1C13 6 7 11 3 19"
              className={cn(
                "transition-[stroke-dashoffset,opacity] duration-300 [stroke-dasharray:1] motion-reduce:transition-none",
                checked ? "opacity-100 [stroke-dashoffset:0]" : "opacity-0 [stroke-dashoffset:1]"
              )}
            />
          </svg>
        </span>
        <span
          className={cn(
            "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-[position:0_55%] bg-no-repeat transition-[background-size,color] duration-500 [box-decoration-break:clone] motion-reduce:transition-none",
            checked && "bg-[length:100%_1.5px] opacity-70"
          )}
        >
          {children}
        </span>
      </label>
    </li>
  )
}

export { QuestLog, Quest, QuestObjective }
