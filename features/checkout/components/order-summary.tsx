"use client"

import { useI18n } from "@/i18n/client"

export interface SummaryLine {
  key: string
  name: string
  variantLabel: string | null
  quantity: number
  totalMinor: number
}

export function OrderSummary({
  lines,
  currency,
  shippingFeeMinor,
  discountMinor,
  taxMinor,
  totalMinor,
}: {
  lines: SummaryLine[]
  currency: string
  shippingFeeMinor: number
  discountMinor: number
  taxMinor: number
  totalMinor: number
}) {
  const { t, price } = useI18n()
  const subtotalMinor = lines.reduce((sum, line) => sum + line.totalMinor, 0)

  return (
    <section className="bg-card flex flex-col gap-2 rounded-xl border p-4 text-sm">
      <h2 className="font-heading text-lg font-medium">{t("cart.summary")}</h2>
      {lines.map((line) => (
        <div key={line.key} className="flex justify-between gap-3">
          <span className="min-w-0 break-words">
            {line.name}
            {line.variantLabel ? ` (${line.variantLabel})` : ""} ×{" "}
            {line.quantity}
          </span>
          <span className="whitespace-nowrap">
            {price(line.totalMinor, currency)}
          </span>
        </div>
      ))}
      <div className="mt-1 flex justify-between border-t pt-2">
        <span>{t("cart.subtotal")}</span>
        <span>{price(subtotalMinor, currency)}</span>
      </div>
      {discountMinor > 0 ? (
        <div className="flex justify-between">
          <span>{t("checkout.discount")}</span>
          <span>−{price(discountMinor, currency)}</span>
        </div>
      ) : null}
      <div className="flex justify-between">
        <span>{t("checkout.shippingLine")}</span>
        <span>{price(shippingFeeMinor, currency)}</span>
      </div>
      {taxMinor > 0 ? (
        <div className="flex justify-between">
          <span>{t("checkout.tax")}</span>
          <span>{price(taxMinor, currency)}</span>
        </div>
      ) : null}
      <div className="flex justify-between border-t pt-2 text-base font-semibold">
        <span>{t("checkout.total")}</span>
        <span>{price(totalMinor, currency)}</span>
      </div>
    </section>
  )
}
