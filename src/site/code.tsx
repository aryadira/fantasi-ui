import * as React from "react"
import { Check, Copy } from "lucide-react"

import { cn } from "@/lib/utils"

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = React.useState(false)

  async function copy() {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button
      type="button"
      aria-label={label}
      onClick={copy}
      className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
    >
      {copied ? <Check className="size-4 text-verdigris-ink" /> : <Copy className="size-4" />}
      <span role="status" className="sr-only">{copied ? "Tersalin" : ""}</span>
    </button>
  )
}

export function Code({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("relative border border-border bg-card", className)}>
      <pre tabIndex={0} className="max-h-[28rem] overflow-auto p-4 pr-12 font-mono text-[13px] leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {children}
      </pre>
      <div className="absolute right-1 top-1 bg-card">
        <CopyButton text={children} label="Salin kode" />
      </div>
    </div>
  )
}
