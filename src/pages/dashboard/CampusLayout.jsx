import { Navigate, Outlet, useLocation } from "react-router-dom";
import { CampusSidebar } from "@/components/dashboard/campus/CampusSidebar";
import { CampusTopBar } from "@/components/dashboard/campus/CampusTopBar";
import { useCampusProfileGate } from "@/hooks/useCampusProfileGate";

export function CampusLayout() {
  const { isProfileComplete } = useCampusProfileGate();
  const location = useLocation();
  const onProfilePage = location.pathname.replace(/\/$/, "").endsWith("/profile");

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <CampusSidebar isProfileComplete={isProfileComplete} />
      <div className="flex min-w-0 flex-1 flex-col">
        <CampusTopBar />
        {!isProfileComplete && !onProfilePage ? (
          <Navigate to="/dashboard/campus/profile" replace />
        ) : (
          <Outlet />
        )}
      </div>
    </div>
  );
}
