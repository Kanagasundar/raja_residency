import * as React from "react";
import { Link } from "react-router-dom";
import { Menu, Bell, ChevronDown, LogOut, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { OwnerSidebarContent } from "./owner-sidebar";
import { CURRENT_OWNER } from "@/data/owner";

export function OwnerTopbar({ title, description }: { title: string; description?: string }) {
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-16">
        <div className="flex items-center gap-3 min-w-0">
          <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
            <Button variant="ghost" size="icon" className="lg:hidden shrink-0" onClick={() => setMobileNavOpen(true)}>
              <Menu className="size-5" />
            </Button>
            <SheetContent side="left" className="p-0 w-72">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <OwnerSidebarContent onNavigate={() => setMobileNavOpen(false)} />
            </SheetContent>
          </Sheet>
          <div className="min-w-0">
            <h1 className="font-display font-semibold text-lg leading-tight truncate">{title}</h1>
            {description && <p className="text-xs text-muted-foreground truncate hidden sm:block">{description}</p>}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button variant="ghost" size="icon" className="relative" asChild>
            <Link to="/owner/support">
              <Bell className="size-5" />
              <Badge variant="accent" className="absolute -top-1 -right-1 size-4.5 p-0 justify-center text-[10px] rounded-full">3</Badge>
            </Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 rounded-full border border-border pl-1.5 pr-2.5 py-1.5 hover:bg-secondary/60 transition-colors">
                <Avatar className="size-7">
                  <AvatarFallback>VM</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium hidden sm:block">{CURRENT_OWNER.name.split(" ")[0]}</span>
                <ChevronDown className="size-3.5 text-muted-foreground hidden sm:block" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col gap-0.5 px-1 py-1">
                  <span className="text-sm font-semibold text-foreground">{CURRENT_OWNER.name}</span>
                  <span className="text-xs text-muted-foreground">{CURRENT_OWNER.businessName}</span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/owner/settings"><User />Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/owner/settings"><Settings />Settings</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                <LogOut />Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
