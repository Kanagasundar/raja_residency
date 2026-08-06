import { Link } from "react-router-dom";
import { TimerReset } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SessionExpired() {
  return (
    <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8 py-28 text-center">
      <div className="flex items-center justify-center size-16 rounded-2xl bg-warning/10 text-warning mx-auto mb-6">
        <TimerReset className="size-7" />
      </div>
      <h1 className="font-display text-2xl sm:text-3xl font-semibold text-balance">Your session has expired</h1>
      <p className="text-muted-foreground mt-3">
        We couldn't find your booking details — this can happen if a link is opened after a long
        pause. Please start your search again to pick up where you left off.
      </p>
      <Button className="mt-8" asChild>
        <Link to="/search">Start a new search</Link>
      </Button>
    </div>
  );
}
