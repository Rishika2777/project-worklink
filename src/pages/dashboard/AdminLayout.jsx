import { Outlet, useLocation } from "react-router-dom";
import { AdminSidebar } from "@/components/dashboard/admin/AdminSidebar";
import { AdminTopBar } from "@/components/dashboard/admin/AdminTopBar";
import { AdminMarquee } from "@/components/dashboard/admin/AdminMarquee";

export function AdminLayout() {
  const location = useLocation();
  const path = location.pathname.replace(/\/$/, "") || "/dashboard/admin";
  const showMarquee = path === "/dashboard/admin";

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopBar />
        {showMarquee ? <AdminMarquee /> : null}
        <Outlet />
      </div>
    </div>
  );
}
