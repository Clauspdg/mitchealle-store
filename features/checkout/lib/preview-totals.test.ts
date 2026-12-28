import { describe, expect, it } from "vitest"

import { previewTotals } from "@/features/checkout/lib/preview-totals"

const base = {
  subtotalMinor: 10000,
  method: "delivery" as const,
  tier: "standard" as const,
  shipping: {
    standardFeeMinor: 500,
    expressFeeMinor: 1500,
    freeShippingThresholdMinor: 15000,
  },
  taxRatePercent: 10,
  coupon: null,
}

describe("previewTotals", () => {
  it("adds shipping and tax", () => {
    expect(previewTotals(base)).toMatchObject({
      shippingFeeMinor: 500,
      taxMinor: 1000,
      totalMinor: 11500,
    })
  })

  it("taxes the discounted amount and honours free shipping", () => {
    expect(
      previewTotals({
        ...base,
        coupon: { discountMinor: 2000, freeShipping: true },
      })
    ).toMatchObject({ shippingFeeMinor: 0, taxMinor: 800, totalMinor: 8800 })
  })

  it("charges nothing for a pickup", () => {
    expect(previewTotals({ ...base, method: "pickup" }).shippingFeeMinor).toBe(
      0
    )
  })
})
