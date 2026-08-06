import { Link } from "react-router-dom";
import { Compass, ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8 py-28 text-center">
      <div className="relative mx-auto size-24 mb-6">
        <div className="absolute inset-0 rounded-full bg-primary/10 animate-pulse" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Compass className="size-11 text-primary" strokeWidth={1.5} />
        </div>
      </div>
      <div className="font-display text-6xl font-semibold text-primary/20 mb-1">404</div>
      <h1 className="font-display text-2xl sm:text-3xl font-semibold text-balance">Looks like this trail ends here</h1>
      <p className="text-muted-foreground mt-3">
        The page you're looking for doesn't exist, or may have moved. Let's get you back on route.
      </p>
      <div className="flex items-center justify-center gap-3 mt-8">
        <Button variant="outline" asChild>
          <Link to="/"><ArrowLeft className="size-4" /> Back to home</Link>
        </Button>
        <Button asChild>
          <Link to="/search"><Search className="size-4" /> Explore stays</Link>
        </Button>
      </div>
    </div>
  );
}
