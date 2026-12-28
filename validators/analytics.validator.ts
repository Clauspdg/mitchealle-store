import { storeDay } from "@/config/region"
export interface OrdersByDayPoint {
  date: string
  orderCount: number
  revenueMinor: number
}

/** Amounts in different currencies never add up: every revenue figure
 * covers one currency, the rest is only counted. */
export function splitByCurrency<T extends { currency: string }>(
  orders: T[],
  currency: string
): { inCurrency: T[]; otherCurrencyOrders: number } {
  const inCurrency = orders.filter((order) => order.currency === currency)
  return { inCurrency, otherCurrencyOrders: orders.length - inCurrency.length }
}

/**
 * Pure grouping/aggregation — deliberately framework-agnostic (plain objects,
 * no Firestore types) so it's testable without a database, same idiom as
 * `computeOrderTotals`. Only needs `createdAt`/`totalMinor` off each order.
 */
export function computeOrdersByDay(
  orders: Array<{ createdAt: { toDate(): Date }; totalMinor: number }>
): OrdersByDayPoint[] {
  const byDay = new Map<string, { orderCount: number; revenueMinor: number }>()
  for (const order of orders) {
    const date = storeDay(order.createdAt.toDate())
    const entry = byDay.get(date) ?? { orderCount: 0, revenueMinor: 0 }
    entry.orderCount += 1
    entry.revenueMinor += order.totalMinor
    byDay.set(date, entry)
  }

  return [...byDay.entries()]
    .map(([date, stats]) => ({ date, ...stats }))
    .sort((a, b) => a.date.localeCompare(b.date))
}

/** The last `days` calendar days at the store, ending today: a day without a
 * sale shows as zero instead of disappearing from the chart. */
export function fillDays(
  points: OrdersByDayPoint[],
  days: number,
  now: Date = new Date()
): OrdersByDayPoint[] {
  const byDate = new Map(points.map((point) => [point.date, point]))
  // Stepping from noon UTC keeps every step on its own calendar day.
  const today = new Date(`${storeDay(now)}T12:00:00Z`)

  return Array.from({ length: days }, (_, index) => {
    const day = new Date(today)
    day.setUTCDate(day.getUTCDate() - (days - 1 - index))
    const date = day.toISOString().slice(0, 10)
    return byDate.get(date) ?? { date, orderCount: 0, revenueMinor: 0 }
  })
}

export interface TopEntry {
  label: string
  revenueMinor: number
  unitsSold: number
}

/** Pure ranking — same idiom as `computeOrdersByDay`. */
export function computeTopProducts(
  orders: Array<{
    items: Array<{
      productId: string
      nameSnapshot: string
      lineTotalMinor: number
      quantity: number
    }>
  }>,
  limit = 10
): TopEntry[] {
  const byProduct = new Map<
    string,
    { label: string; revenueMinor: number; unitsSold: number }
  >()

  for (const order of orders) {
    for (const item of order.items) {
      const entry = byProduct.get(item.productId) ?? {
        label: item.nameSnapshot,
        revenueMinor: 0,
        unitsSold: 0,
      }
      entry.revenueMinor += item.lineTotalMinor
      entry.unitsSold += item.quantity
      byProduct.set(item.productId, entry)
    }
  }

  return [...byProduct.values()]
    .sort((a, b) => b.revenueMinor - a.revenueMinor)
    .slice(0, limit)
}
