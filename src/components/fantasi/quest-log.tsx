import * as React from "react"

import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"

function QuestLog({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="fantasi-quest-log"
      className={cn("w-full divide-y divide-border", className)}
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
    if (completed && !wasCompleted.current)
      playSfx("complete", heading.current, { auto: true })
    wasCompleted.current = completed
  }, [completed])

  return (
    <li
      data-slot="fantasi-quest"
      data-state={completed ? "completed" : "active"}
      className={cn("relative py-5 first:pt-0 last:pb-0", className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 ref={heading} className="font-display text-2xl font-semibold leading-tight">{title}</h4>
          {giver ? <p className="text-muted-foreground">{giver}</p> : null}
        </div>
        {completed ? (
          <span className="shrink-0 -rotate-6 border-2 border-double border-current px-2 py-0.5 font-display text-lg font-bold leading-tight text-vermilion-ink">
            {completedLabel}
          </span>
        ) : reward ? (
          <span className="shrink-0 font-semibold text-gold-ink">{reward}</span>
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
    <li data-slot="fantasi-quest-objective" className={className}>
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
          className="mt-0.5 size-5 shrink-0 border border-input bg-card peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background"
        >
          <svg viewBox="0 0 20 20" className="size-full overflow-visible fill-none stroke-vermilion-ink stroke-[2.5] [stroke-linecap:round]">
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
            checked && "bg-[length:100%_1.5px] text-muted-foreground"
          )}
        >
          {children}
        </span>
      </label>
    </li>
  )
}

export { QuestLog, Quest, QuestObjective }
