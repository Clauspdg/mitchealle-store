import Link from "next/link"

import { Card, CardContent } from "@/components/ui/card"

export function StatTile({
  label,
  value,
  href,
}: {
  label: string
  value: string
  /** Opens the matching list. */
  href?: string
}) {
  const card = (
    <Card className={href ? "hover:border-foreground/30 h-full" : "h-full"}>
      <CardContent className="flex flex-col gap-1">
        <span className="text-muted-foreground text-sm">{label}</span>
        <span className="text-2xl font-semibold">{value}</span>
      </CardContent>
    </Card>
  )
  return href ? <Link href={href}>{card}</Link> : card
}
