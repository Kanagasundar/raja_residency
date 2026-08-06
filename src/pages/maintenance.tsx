import { Wrench, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function MaintenancePage() {
  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8 py-28 text-center">
      <div className="flex items-center justify-center size-16 rounded-2xl bg-warning/10 text-warning mx-auto mb-6">
        <Wrench className="size-7" />
      </div>
      <Badge variant="warning" className="mb-3">Scheduled maintenance</Badge>
      <h1 className="font-display text-2xl sm:text-3xl font-semibold text-balance">
        We're making a few improvements
      </h1>
      <p className="text-muted-foreground mt-3">
        Raja Residency is briefly offline for scheduled maintenance. Your bookings are safe, and
        we'll be back shortly.
      </p>
      <div className="flex items-center justify-center gap-2 mt-6 text-sm text-muted-foreground">
        <Clock className="size-4" /> Expected back online within 30 minutes
      </div>
    </div>
  );
}
