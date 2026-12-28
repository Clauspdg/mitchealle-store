import "server-only"

import { addCartItem } from "@/services/firestore/carts"
import type { Order } from "@/types/order"

/** Puts back what an unpaid order had taken from the cart. Best effort: a
 * line that sold out meanwhile is left out. Call once the stock is free. */
export async function restoreCart(uid: string, order: Order): Promise<void> {
  // One at a time: they all write the same cart document.
  for (const { productId, variantId, quantity } of order.items) {
    await addCartItem(uid, { productId, variantId, quantity }).catch(() => {})
  }
}
