import { Outlet } from "react-router-dom";
import { EmployeeSidebar } from "@/components/employee/employee-sidebar";

export function EmployeeLayout() {
  return (
    <div className="flex min-h-screen bg-secondary/20">
      <EmployeeSidebar />
      <div className="flex-1 min-w-0">
        <Outlet />
      </div>
    </div>
  );
}
