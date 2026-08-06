import { Outlet } from "react-router-dom";
import { OwnerSidebar } from "@/components/owner/owner-sidebar";

export function OwnerLayout() {
  return (
    <div className="flex min-h-screen bg-secondary/20">
      <OwnerSidebar />
      <div className="flex-1 min-w-0">
        <Outlet />
      </div>
    </div>
  );
}
