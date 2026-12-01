import { Clock, Phone } from "lucide-react"
import type { Dict } from "@/content"
import { isSet, site, telHref } from "@/lib/site"
import { cn } from "@/lib/utils"

/** "Call us" button for the business number, next to a page's main quote button. */
export function CallButton({ t, className }: { t: Dict["reach"]; className?: string }) {
  if (!isSet(site.whatsapp)) return null
  return (
    <a href={telHref(site.whatsapp)} aria-label={t.callLabel} data-track="page" className={cn("btn btn-line", className)}>
      <Phone aria-hidden="true" className="size-5 shrink-0" />
      {t.call}
    </a>
  )
}

/** The first-reply promise shown under quote buttons. */
export function ReplyNote({ t, className }: { t: Dict["reach"]; className?: string }) {
  return (
    <p className={cn("flex items-center gap-2 text-sm text-muted-foreground", className)}>
      <Clock aria-hidden="true" className="size-4 shrink-0 text-gold" />
      {t.reply}
    </p>
  )
}
