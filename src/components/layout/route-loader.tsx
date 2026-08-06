import { Loader2 } from "lucide-react";

export function RouteLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] w-full" role="status" aria-live="polite">
      <Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
