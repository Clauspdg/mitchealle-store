import { hasPermission, type PermissionKey } from "@/lib/permissions"
import type { Role } from "@/types/roles"

export interface TodoCounts {
  confirmed: number
  paid: number
  processing: number
  ready: number
  returnsRequested: number
  returnsApproved: number
  applications: number
  moderation: number
  outOfStock: number
}

export interface TodoItem {
  key: keyof TodoCounts
  label: string
  count: number
  href: string
}

const TODO_ENTRIES: Array<{
  key: keyof TodoCounts
  label: string
  href: string
  permission: PermissionKey
}> = [
  {
    key: "confirmed",
    label: "Commandes confirmées",
    href: "/admin/orders?status=confirmed",
    permission: "orders",
  },
  {
    key: "paid",
    label: "Commandes payées à préparer",
    href: "/admin/orders?status=paid",
    permission: "orders",
  },
  {
    key: "processing",
    label: "Commandes en préparation",
    href: "/admin/orders?status=processing",
    permission: "orders",
  },
  {
    key: "ready",
    label: "Commandes prêtes à remettre ou expédier",
    href: "/admin/orders?status=ready",
    permission: "orders",
  },
  {
    key: "returnsRequested",
    label: "Retours à examiner",
    href: "/admin/returns?status=requested",
    permission: "returns",
  },
  {
    key: "returnsApproved",
    label: "Retours approuvés à réceptionner",
    href: "/admin/returns?status=approved",
    permission: "returns",
  },
  {
    key: "applications",
    label: "Candidatures vendeurs à examiner",
    href: "/admin/sellers?tab=applications&status=pending",
    permission: "sellers",
  },
  {
    key: "moderation",
    label: "Produits vendeurs à modérer",
    href: "/admin/sellers?tab=products",
    permission: "sellers",
  },
  {
    key: "outOfStock",
    label: "Produits en rupture",
    href: "/admin/stock",
    permission: "stock",
  },
]

/** Only what is actually waiting, and only what this role can open. */
export function buildTodoItems(counts: TodoCounts, role: Role): TodoItem[] {
  return TODO_ENTRIES.filter(
    (entry) => counts[entry.key] > 0 && hasPermission(role, entry.permission)
  ).map(({ key, label, href }) => ({ key, label, href, count: counts[key] }))
}
