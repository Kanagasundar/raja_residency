import { Link } from "react-router-dom";
import { CloudAlert, RefreshCw, LifeBuoy } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServerErrorPage() {
  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8 py-28 text-center">
      <div className="relative mx-auto size-24 mb-6">
        <div className="absolute inset-0 rounded-full bg-destructive/10" />
        <div className="absolute inset-0 flex items-center justify-center">
          <CloudAlert className="size-11 text-destructive" strokeWidth={1.5} />
        </div>
      </div>
      <div className="font-display text-6xl font-semibold text-destructive/20 mb-1">500</div>
      <h1 className="font-display text-2xl sm:text-3xl font-semibold text-balance">Something went wrong on our end</h1>
      <p className="text-muted-foreground mt-3">
        Our team has been notified. Please try again in a moment — your booking, if any, hasn't been affected.
      </p>
      <div className="flex items-center justify-center gap-3 mt-8">
        <Button variant="outline" asChild>
          <Link to="/support"><LifeBuoy className="size-4" /> Contact support</Link>
        </Button>
        <Button onClick={() => window.location.reload()}>
          <RefreshCw className="size-4" /> Try again
        </Button>
      </div>
    </div>
  );
}
