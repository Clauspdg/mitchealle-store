import Link from "next/link"
import { ChevronRightIcon } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { TodoItem } from "@/features/analytics/lib/todo-items"

export function TodoPanel({ items }: { items: TodoItem[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>À faire</CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            Rien en attente pour le moment.
          </p>
        ) : (
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className="hover:border-foreground/30 flex h-full items-center gap-3 rounded-lg border p-3 transition-colors"
                >
                  <span className="text-2xl font-semibold tabular-nums">
                    {item.count}
                  </span>
                  <span className="flex-1 text-sm">{item.label}</span>
                  <ChevronRightIcon className="text-muted-foreground size-4" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
