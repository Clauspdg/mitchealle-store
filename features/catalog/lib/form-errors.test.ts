import { describe, expect, it } from "vitest"

import { firstFormError } from "@/features/catalog/lib/form-errors"

describe("firstFormError", () => {
  it("opens the tab of the refused field", () => {
    expect(
      firstFormError({
        images: { type: "too_small", message: "Ajoutez au moins une image." },
      })
    ).toEqual({ tab: "images", message: "Ajoutez au moins une image." })
  })

  it("finds the message of a variant's own field", () => {
    expect(
      firstFormError({
        variants: [{ sku: { type: "too_small", message: "SKU requis." } }],
      })
    ).toEqual({ tab: "variants", message: "SKU requis." })
  })

  it("says nothing when the form is valid", () => {
    expect(firstFormError({})).toBeNull()
  })
})
