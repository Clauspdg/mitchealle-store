"use client"

import { Fragment, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon } from "lucide-react"

import { adminNav } from "@/config/nav"
import { useAuth } from "@/hooks/use-auth"
import { hasPermission } from "@/lib/permissions"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function AdminSidebar() {
  const pathname = usePathname()
  const { role } = useAuth()
  const [open, setOpen] = useState(false)

  // Sprint 10A — filters by the fixed capability matrix (`lib/permissions.ts`)
  // instead of a single role threshold, so `support` (ranked below `staff`)
  // still sees the sections its permission set actually grants (Orders,
  // Retours) without seeing catalog/settings sections it can't access.
  const items = adminNav.filter(
    (item) => role && hasPermission(role, item.permission)
  )

  const links = (
    <nav className="flex flex-col gap-1 p-3">
      {items.map((item, index) => {
        const startsGroup = item.group && item.group !== items[index - 1]?.group
        const active =
          pathname === item.href ||
          (item.href !== "/admin" && pathname.startsWith(`${item.href}/`))
        const link = (
          <Link
            href={item.href}
            onClick={() => setOpen(false)}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-md px-3 py-2 text-sm",
              active
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "hover:bg-sidebar-accent/50"
            )}
          >
            {item.title}
          </Link>
        )
        return (
          <Fragment key={item.href}>
            {startsGroup ? (
              <p className="text-muted-foreground mt-3 px-3 text-xs font-medium tracking-wide uppercase">
                {item.group}
              </p>
            ) : null}
            {link}
          </Fragment>
        )
      })}
    </nav>
  )

  return (
    <>
      <aside className="bg-sidebar text-sidebar-foreground hidden w-56 shrink-0 border-r md:block print:hidden">
        {links}
      </aside>

      {/* Phones have no room for the column: the same links open on demand. */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button className="fixed bottom-4 left-4 z-40 shadow-lg md:hidden print:hidden" />
          }
        >
          <MenuIcon />
          Menu admin
        </SheetTrigger>
        <SheetContent side="left" className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Administration</SheetTitle>
          </SheetHeader>
          {links}
        </SheetContent>
      </Sheet>
    </>
  )
}
