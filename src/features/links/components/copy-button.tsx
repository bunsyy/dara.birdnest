import { useEffect, useState } from "react"

import { BrandIcon } from "@/features/links/components/brand-icon"
import { UI, type Lang } from "@/features/links/i18n"
import { cn } from "@/lib/utils"

// Copies a phone number without its spaces, ready to paste into a phone or banking app. The icon
// turns into a tick for two seconds. Some in-app browsers refuse the clipboard; then nothing
// changes, so the page never claims a copy that didn't happen.
export function CopyButton({
  lang,
  number,
  className,
}: {
  lang: Lang
  number: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(number.replace(/[\s-]/g, ""))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`${UI[lang].copy} ${number}`}
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15 text-primary-foreground outline-none hover:bg-primary-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground active:bg-primary-foreground/30",
          className,
        )}
      >
        <BrandIcon slug={copied ? "check" : "copy"} />
      </button>
      <span role="status" className="sr-only">
        {copied ? UI[lang].copied : ""}
      </span>
    </>
  )
}
