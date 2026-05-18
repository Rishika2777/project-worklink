import { Navigate, Outlet, useLocation } from "react-router-dom";
import { CompanySidebar } from "@/components/dashboard/company/CompanySidebar";
import { CompanyTopBar } from "@/components/dashboard/company/CompanyTopBar";
import { useCompanyProfileGate } from "@/hooks/useCompanyProfileGate";

export function CompanyLayout() {
  const { isProfileComplete } = useCompanyProfileGate();
  const location = useLocation();
  const onProfilePage = location.pathname.replace(/\/$/, "").endsWith("/profile");

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <CompanySidebar isProfileComplete={isProfileComplete} />
      <div className="flex min-w-0 flex-1 flex-col">
        <CompanyTopBar />
        {!isProfileComplete && !onProfilePage ? (
          <Navigate to="/dashboard/company/profile" replace />
        ) : (
          <Outlet />
        )}
      </div>
    </div>
  );
}
