import { Outlet } from "react-router-dom";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-secondary/20">
      <AdminSidebar />
      <div className="flex-1 min-w-0">
        <Outlet />
      </div>
    </div>
  );
}
