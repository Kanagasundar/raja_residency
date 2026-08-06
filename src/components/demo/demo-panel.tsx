import * as React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Sparkles,
  User,
  Building2,
  UserCog,
  ShieldCheck,
  Hotel,
  CreditCard,
  LayoutDashboard,
  BarChart3,
  Handshake,
  X,
  RotateCcw,
  Eye,
  EyeOff,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { getFeaturedProperties } from "@/data/properties";
import { cn } from "@/lib/utils";

const PRESENTATION_KEY = "raja-residency:presentation-mode";

const ROLES = [
  { key: "guest", label: "Guest", icon: User, to: "/", tone: "text-primary bg-primary/10" },
  { key: "owner", label: "Property Owner", icon: Building2, to: "/owner/dashboard", tone: "text-info bg-info/10" },
  { key: "employee", label: "Employee", icon: UserCog, to: "/employee/dashboard", tone: "text-accent bg-accent/15" },
  { key: "admin", label: "Super Admin", icon: ShieldCheck, to: "/admin/dashboard", tone: "text-destructive bg-destructive/10" },
] as const;

function buildJumpLinks() {
  const featured = getFeaturedProperties()[0];
  const room = featured?.rooms[0];
  const checkIn = new Date();
  checkIn.setDate(checkIn.getDate() + 14);
  const checkOut = new Date(checkIn);
  checkOut.setDate(checkOut.getDate() + 2);
  const bookingParams = featured && room
    ? `?property=${featured.slug}&room=${room.id}&guests=2&in=${checkIn.toISOString().slice(0, 10)}&out=${checkOut.toISOString().slice(0, 10)}`
    : "";

  return [
    { label: "Open featured hotel", icon: Hotel, to: featured ? `/property/${featured.slug}` : "/search" },
    { label: "Open booking flow", icon: CreditCard, to: `/booking/guest-details${bookingParams}` },
    { label: "Open owner dashboard", icon: LayoutDashboard, to: "/owner/dashboard" },
    { label: "Open employee dashboard", icon: LayoutDashboard, to: "/employee/dashboard" },
    { label: "Open admin dashboard", icon: LayoutDashboard, to: "/admin/dashboard" },
    { label: "Open analytics", icon: BarChart3, to: "/admin/analytics" },
    { label: "Open marketplace onboarding", icon: Handshake, to: "/partner/onboarding" },
  ];
}

export function DemoPanel() {
  const navigate = useNavigate();
  const [open, setOpen] = React.useState(false);
  const [presentationMode, setPresentationMode] = React.useState(() => {
    try {
      return localStorage.getItem(PRESENTATION_KEY) === "1";
    } catch {
      return false;
    }
  });

  React.useEffect(() => {
    try {
      localStorage.setItem(PRESENTATION_KEY, presentationMode ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, [presentationMode]);

  const jumpLinks = React.useMemo(buildJumpLinks, []);

  const goTo = (to: string) => {
    navigate(to);
    setOpen(false);
  };

  const resetDemoData = () => {
    try {
      localStorage.removeItem("raja-residency:wishlist");
      localStorage.removeItem("raja-residency:recent-searches");
      localStorage.removeItem("raja-residency:recently-viewed");
    } catch {
      /* ignore */
    }
    toast.success("Demo data reset — wishlist, recent & recently viewed cleared");
    setOpen(false);
    window.setTimeout(() => window.location.reload(), 600);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 print:hidden">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            className={cn(
              "flex items-center gap-2 rounded-full shadow-elevated border transition-all duration-300",
              presentationMode
                ? "size-9 justify-center bg-card/70 border-border/60 text-muted-foreground hover:bg-card"
                : "px-4 py-3 bg-foreground text-background border-transparent hover:brightness-110"
            )}
            aria-label="Open demo controls"
          >
            {presentationMode ? (
              <Eye className="size-4" />
            ) : (
              <>
                <Sparkles className="size-4" />
                <span className="text-sm font-semibold">Demo mode</span>
              </>
            )}
          </button>
        </PopoverTrigger>
        <PopoverContent side="top" align="end" sideOffset={12} className="w-[22rem] p-0 overflow-hidden">
          <div className="p-4 pb-3 flex items-start justify-between bg-secondary/40">
            <div>
              <div className="text-sm font-semibold flex items-center gap-1.5"><Sparkles className="size-3.5 text-accent" /> Demo controls</div>
              <p className="text-xs text-muted-foreground mt-0.5">Prototype-only — never shown to real users</p>
            </div>
            <Button variant="ghost" size="icon-sm" onClick={() => setOpen(false)} aria-label="Close demo controls"><X className="size-3.5" /></Button>
          </div>

          <div className="p-4 space-y-4 max-h-[65vh] overflow-y-auto">
            <div>
              <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-2">Switch role — no login required</div>
              <div className="grid grid-cols-2 gap-2">
                {ROLES.map((r) => (
                  <button
                    key={r.key}
                    onClick={() => goTo(r.to)}
                    className="flex flex-col items-start gap-2 rounded-xl border border-border p-3 text-left hover:border-primary/40 hover:shadow-soft transition-all"
                  >
                    <span className={cn("flex items-center justify-center size-8 rounded-lg", r.tone)}>
                      <r.icon className="size-4" />
                    </span>
                    <span className="text-xs font-medium leading-tight">{r.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-2">Jump to</div>
              <div className="space-y-0.5">
                {jumpLinks.map((j) => (
                  <button
                    key={j.label}
                    onClick={() => goTo(j.to)}
                    className="w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm hover:bg-secondary/60 transition-colors"
                  >
                    <j.icon className="size-3.5 text-muted-foreground shrink-0" />
                    <span className="flex-1 text-left">{j.label}</span>
                    <ChevronRight className="size-3.5 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-medium flex items-center gap-1.5">
                  {presentationMode ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                  Presentation mode
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">Shrinks this panel to a discreet icon</div>
              </div>
              <Button
                variant={presentationMode ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setPresentationMode((v) => !v);
                  setOpen(false);
                }}
              >
                {presentationMode ? "Showing controls" : "Hide controls"}
              </Button>
            </div>

            <Button variant="outline" size="sm" className="w-full" onClick={resetDemoData}>
              <RotateCcw className="size-3.5" /> Reset demo data
            </Button>
            <Badge variant="soft" className="w-full justify-center">Raja Residency prototype build</Badge>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
