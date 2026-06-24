/**
 * Minimal loading state — a quiet cream screen with a hairline.
 * Visible during Suspense boundaries and route transitions.
 */
export default function Loading() {
  return (
    <div className="flex min-h-[100svh] items-center justify-center bg-bone">
      <div className="h-px w-24 bg-taupe animate-pulse" aria-hidden="true" />
    </div>
  );
}
