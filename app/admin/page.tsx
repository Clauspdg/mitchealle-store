import type { Metadata } from "next"

import { requirePermission } from "@/lib/session.server"
import { hasPermission, type PermissionKey } from "@/lib/permissions"
import { getTodoCounts } from "@/services/firestore/admin-todo"
import {
  getCouponUsageStats,
  getCustomerCounts,
  getOrdersByDay,
  getPreorderOrderCount,
  getProductHealthCounts,
  getSalesOverview,
  getStockLevelBreakdown,
  getTopBrands,
  getTopCategories,
  getTopCustomers,
  getTopProducts,
} from "@/services/firestore/analytics"
import { formatPriceMinor } from "@/utils/currency"
import { AdminSidebar } from "@/components/layout/admin-sidebar"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { TodoPanel } from "@/features/analytics/components/todo-panel"
import { buildTodoItems } from "@/features/analytics/lib/todo-items"
import { StatTile } from "@/features/analytics/components/stat-tile"
import { OrdersByDayChart } from "@/features/analytics/components/orders-by-day-chart"
import { TopEntriesChart } from "@/features/analytics/components/top-entries-chart"
import { StockLevelChart } from "@/features/analytics/components/stock-level-chart"
import { CouponUsageTable } from "@/features/analytics/components/coupon-usage-table"
import { ExportAnalyticsButtons } from "@/features/analytics/components/export-analytics-buttons"

export const metadata: Metadata = { title: "Administration" }
// Live order/sales data must never be baked into the build output.
export const dynamic = "force-dynamic"

const RANGE_DAYS = 90

export default async function AdminPage() {
  const { role } = await requirePermission("dashboard")
  const linkIf = (permission: PermissionKey, href: string) =>
    hasPermission(role, permission) ? href : undefined

  const [
    overview,
    ordersByDay,
    topProducts,
    topCategories,
    topBrands,
    topCustomers,
    coupons,
    preorderCount,
    productHealth,
    customerCounts,
    stockLevels,
    todoCounts,
  ] = await Promise.all([
    getSalesOverview(RANGE_DAYS),
    getOrdersByDay(30),
    getTopProducts(RANGE_DAYS),
    getTopCategories(RANGE_DAYS),
    getTopBrands(RANGE_DAYS),
    getTopCustomers(RANGE_DAYS),
    getCouponUsageStats(),
    getPreorderOrderCount(RANGE_DAYS),
    getProductHealthCounts(),
    getCustomerCounts(RANGE_DAYS),
    getStockLevelBreakdown(),
    getTodoCounts(),
  ])

  return (
    <div className="flex flex-1">
      <AdminSidebar />

      <div className="flex w-full flex-col gap-6 px-6 py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              Tableau de bord
            </h1>
            <p className="text-muted-foreground text-sm">
              Les {overview.rangeDays} derniers jours
              {overview.truncated
                ? " (données tronquées au-delà de 2000 commandes)"
                : ""}
              {overview.otherCurrencyOrders > 0
                ? ` · montants en ${overview.currency} uniquement : ${overview.otherCurrencyOrders} commande(s) dans une autre devise non incluse(s)`
                : ""}
            </p>
          </div>
          <ExportAnalyticsButtons rangeDays={RANGE_DAYS} />
        </div>

        <TodoPanel
          items={buildTodoItems(
            { ...todoCounts, outOfStock: productHealth.outOfStock },
            role
          )}
        />

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
          <StatTile
            label="Revenus"
            value={formatPriceMinor(
              overview.totalRevenueMinor,
              overview.currency
            )}
          />
          <StatTile
            label="Commandes"
            value={String(overview.orderCount)}
            href={linkIf("orders", "/admin/orders")}
          />
          <StatTile
            label="Panier moyen"
            value={formatPriceMinor(
              overview.averageOrderValueMinor,
              overview.currency
            )}
          />
          <StatTile label="Précommandes" value={String(preorderCount)} />
          <StatTile
            label="Produits actifs"
            value={String(productHealth.active)}
            href={linkIf("products", "/admin/products/list?status=published")}
          />
          <StatTile
            label="Produits en rupture"
            value={String(productHealth.outOfStock)}
            href={linkIf("stock", "/admin/stock")}
          />
          <StatTile
            label="Clients"
            value={String(customerCounts.total)}
            href={linkIf("customers", "/admin/customers")}
          />
          <StatTile
            label="Nouveaux clients"
            value={String(customerCounts.newInRange)}
            href={linkIf("customers", "/admin/customers")}
          />
        </div>

        <Card>
          <CardContent>
            <OrdersByDayChart data={ordersByDay} currency={overview.currency} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Stocks</CardTitle>
          </CardHeader>
          <CardContent>
            <StockLevelChart data={stockLevels} />
          </CardContent>
        </Card>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Top produits</CardTitle>
            </CardHeader>
            <CardContent>
              <TopEntriesChart
                data={topProducts}
                currency={overview.currency}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Top catégories</CardTitle>
            </CardHeader>
            <CardContent>
              <TopEntriesChart
                data={topCategories}
                currency={overview.currency}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Top marques</CardTitle>
            </CardHeader>
            <CardContent>
              <TopEntriesChart data={topBrands} currency={overview.currency} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Top clients</CardTitle>
            </CardHeader>
            <CardContent>
              <TopEntriesChart
                currency={overview.currency}
                data={topCustomers.map((c) => ({
                  label: c.label,
                  revenueMinor: c.revenueMinor,
                }))}
              />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Utilisation des coupons</CardTitle>
          </CardHeader>
          <CardContent>
            <CouponUsageTable stats={coupons} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
