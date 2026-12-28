import {
  getShippingFeeMinor,
  type ShippingFeeSettings,
} from "@/features/delivery/lib/shipping"
import type { DeliveryMethod, ShippingTier } from "@/types/order"

/**
 * What the customer is about to pay, with the same rules as
 * `createOrderFromCart`. A preview only: the order is always computed again
 * on the server.
 */
export function previewTotals(input: {
  subtotalMinor: number
  method: DeliveryMethod
  tier: ShippingTier
  shipping: ShippingFeeSettings
  taxRatePercent: number
  coupon: { discountMinor: number; freeShipping: boolean } | null
}) {
  const { subtotalMinor, method, tier, shipping, coupon } = input
  const shippingFeeMinor = coupon?.freeShipping
    ? 0
    : getShippingFeeMinor(method, tier, subtotalMinor, shipping)
  const discountMinor = coupon?.discountMinor ?? 0
  const taxable = Math.max(0, subtotalMinor - discountMinor)
  const taxMinor = Math.round((taxable * input.taxRatePercent) / 100)

  return {
    shippingFeeMinor,
    discountMinor,
    taxMinor,
    totalMinor: subtotalMinor + shippingFeeMinor - discountMinor + taxMinor,
  }
}
