import { ThumbsUp, CornerDownRight } from "lucide-react";
import type { Review } from "@/types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/common/rating-stars";
import { formatDateLong } from "@/lib/format";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="py-6 border-b border-border last:border-0">
      <div className="flex items-start gap-3">
        <Avatar>
          <AvatarFallback>{review.authorInitials}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-sm">{review.author}</span>
            <Badge variant="outline" className="text-[10px]">{review.tripType}</Badge>
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">{formatDateLong(review.date)}</div>
        </div>
        <RatingStars rating={review.rating} />
      </div>

      <h4 className="font-medium mt-3">{review.title}</h4>
      <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{review.body}</p>

      <button className="flex items-center gap-1.5 text-xs text-muted-foreground mt-3 hover:text-foreground transition-colors">
        <ThumbsUp className="size-3.5" /> Helpful ({review.helpful})
      </button>

      {review.ownerReply && (
        <div className="mt-4 ml-4 pl-4 border-l-2 border-border">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
            <CornerDownRight className="size-3.5" /> Response from the host
          </div>
          <p className="text-sm text-muted-foreground mt-1.5">{review.ownerReply}</p>
        </div>
      )}
    </div>
  );
}

export function RatingBreakdownBars({ breakdown }: { breakdown: Record<string, number> }) {
  const labels: Record<string, string> = {
    cleanliness: "Cleanliness",
    comfort: "Comfort",
    location: "Location",
    facilities: "Facilities",
    staff: "Staff",
    value: "Value for money",
  };

  return (
    <div className="space-y-3">
      {Object.entries(breakdown).map(([key, value]) => (
        <div key={key} className="flex items-center gap-3">
          <span className="text-sm w-32 shrink-0 text-muted-foreground">{labels[key] ?? key}</span>
          <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: `${(value / 5) * 100}%` }} />
          </div>
          <span className="text-sm font-semibold w-8 text-right">{value.toFixed(1)}</span>
        </div>
      ))}
    </div>
  );
}
