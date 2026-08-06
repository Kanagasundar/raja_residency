import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, Menu, Bell, User, LogOut, LifeBuoy, MapPin, Building2, ChevronDown } from "lucide-react";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useWishlist } from "@/lib/wishlist";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Explore stays", to: "/search" },
  { label: "Collections", to: "/collections" },
  { label: "Offers", to: "/offers" },
  { label: "Trips", to: "/trips" },
];

export function Header({ variant = "solid" }: { variant?: "solid" | "transparent" }) {
  const { count } = useWishlist();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    if (variant !== "transparent") return;
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  const isTransparent = variant === "transparent" && !scrolled;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300 ease-out",
        isTransparent
          ? "bg-transparent"
          : "bg-background/95 backdrop-blur-md shadow-soft border-b border-border/70"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Logo light={isTransparent} />
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "px-3.5 py-2 rounded-full text-sm font-medium transition-colors duration-300 ease-out",
                  isTransparent ? "text-white/90 hover:bg-white/10" : "text-foreground/80 hover:bg-secondary/60 hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className={cn("hidden md:inline-flex gap-1.5", isTransparent && "text-white hover:bg-white/10 hover:text-white")}
            onClick={() => navigate("/become-a-partner")}
          >
            <Building2 className="size-4" />
            List your property
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className={cn("relative", isTransparent && "text-white hover:bg-white/10 hover:text-white")}
            asChild
          >
            <Link to="/wishlist" aria-label="Wishlist">
              <Heart className="size-5" />
              {count > 0 && (
                <Badge
                  variant="accent"
                  className="absolute -top-1 -right-1 size-4.5 p-0 justify-center text-[10px] rounded-full"
                >
                  {count}
                </Badge>
              )}
            </Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "flex items-center gap-2 rounded-full border pl-1.5 pr-3 py-1.5 transition-colors duration-300 ease-out",
                  isTransparent
                    ? "border-white/30 text-white hover:bg-white/10"
                    : "border-border hover:bg-secondary/60"
                )}
              >
                <Avatar className="size-7">
                  <AvatarImage src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop" />
                  <AvatarFallback>AS</AvatarFallback>
                </Avatar>
                <ChevronDown className="size-3.5 hidden sm:block" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col gap-0.5 px-1 py-1">
                  <span className="text-sm font-semibold text-foreground">Ananya Sharma</span>
                  <span className="text-xs text-muted-foreground">ananya.sharma@gmail.com</span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/trips"><MapPin />Trips</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/wishlist"><Heart />Wishlist</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/profile"><User />Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/notifications"><Bell />Notifications</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/support"><LifeBuoy />Help & support</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                <LogOut />Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn("lg:hidden", isTransparent && "text-white hover:bg-white/10 hover:text-white")}
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle><Logo /></SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-5">
                {NAV_LINKS.map((link) => (
                  <Link key={link.to} to={link.to} className="px-3 py-3 rounded-xl text-base font-medium hover:bg-secondary/60">
                    {link.label}
                  </Link>
                ))}
                <Link to="/become-a-partner" className="px-3 py-3 rounded-xl text-base font-medium hover:bg-secondary/60">
                  List your property
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
