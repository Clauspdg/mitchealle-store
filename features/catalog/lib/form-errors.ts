import type { FieldErrors } from "react-hook-form"

import type { ProductFormInput } from "@/schemas/product.schema"

const FIELD_TABS: Partial<Record<keyof ProductFormInput, string>> = {
  basePriceMinor: "pricing",
  salePriceMinor: "pricing",
  currency: "pricing",
  costCurrency: "pricing",
  images: "images",
  variants: "variants",
  status: "publication",
  availableFrom: "publication",
  seo: "seo",
}

function findMessage(error: unknown): string | null {
  if (!error || typeof error !== "object") return null
  if ("message" in error && typeof error.message === "string") {
    return error.message
  }
  for (const [key, value] of Object.entries(error)) {
    // `ref` points at the DOM input.
    const message = key === "ref" ? null : findMessage(value)
    if (message) return message
  }
  return null
}

/** The first refused field, and the tab showing it: an error on a hidden tab
 * would otherwise make the submit button look dead. */
export function firstFormError(
  errors: FieldErrors<ProductFormInput>
): { tab: string; message: string } | null {
  const field = Object.keys(errors)[0] as keyof ProductFormInput | undefined
  if (!field) return null
  return {
    tab: FIELD_TABS[field] ?? "general",
    message: findMessage(errors[field]) ?? "Vérifiez les champs du formulaire.",
  }
}
