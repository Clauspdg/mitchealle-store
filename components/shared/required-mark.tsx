/** Red star next to a required field, shown until it is filled. */
export function RequiredMark({ missing }: { missing: boolean }) {
  if (!missing) return null
  return (
    <span className="text-destructive font-semibold">
      <span aria-hidden>*</span>
      <span className="sr-only"> (obligatoire)</span>
    </span>
  )
}
