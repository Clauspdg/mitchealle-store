import { describe, expect, it } from "vitest"

import {
  buildTodoItems,
  type TodoCounts,
} from "@/features/analytics/lib/todo-items"

const counts: TodoCounts = {
  confirmed: 0,
  paid: 2,
  processing: 0,
  ready: 0,
  returnsRequested: 1,
  returnsApproved: 0,
  applications: 3,
  moderation: 0,
  outOfStock: 4,
}

describe("buildTodoItems", () => {
  it("lists only what is waiting", () => {
    expect(buildTodoItems(counts, "admin").map((item) => item.key)).toEqual([
      "paid",
      "returnsRequested",
      "applications",
      "outOfStock",
    ])
  })

  it("never shows a page the role cannot open", () => {
    expect(buildTodoItems(counts, "support").map((item) => item.key)).toEqual([
      "paid",
      "returnsRequested",
    ])
    expect(
      buildTodoItems(counts, "staff").map((item) => item.key)
    ).not.toContain("applications")
  })
})
