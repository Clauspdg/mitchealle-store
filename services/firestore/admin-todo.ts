import "server-only"

import { adminDb } from "@/firebase/admin"
import { countPendingModeration } from "@/services/firestore/seller/moderation"
import type { TodoCounts } from "@/features/analytics/lib/todo-items"

/** One equality filter each: no composite index, and no document is read. */
async function countByStatus(
  collection: string,
  status: string
): Promise<number> {
  const snapshot = await adminDb
    .collection(collection)
    .where("status", "==", status)
    .count()
    .get()
  return snapshot.data().count
}

/** Everything waiting on the team, whatever its age. */
export async function getTodoCounts(): Promise<Omit<TodoCounts, "outOfStock">> {
  const [
    confirmed,
    paid,
    processing,
    ready,
    returnsRequested,
    returnsApproved,
    applications,
    moderation,
  ] = await Promise.all([
    countByStatus("orders", "confirmed"),
    countByStatus("orders", "paid"),
    countByStatus("orders", "processing"),
    countByStatus("orders", "ready"),
    countByStatus("returns", "requested"),
    countByStatus("returns", "approved"),
    countByStatus("sellerApplications", "pending"),
    countPendingModeration(),
  ])

  return {
    confirmed,
    paid,
    processing,
    ready,
    returnsRequested,
    returnsApproved,
    applications,
    moderation,
  }
}
