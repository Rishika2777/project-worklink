import { useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { StudentSidebar } from "@/components/dashboard/student/StudentSidebar";
import { StudentTopBar } from "@/components/dashboard/student/StudentTopBar";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { useStudentProfileGate } from "@/hooks/useStudentProfileGate";

export function StudentLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { isProfileComplete } = useStudentProfileGate();
  const location = useLocation();
  const onProfilePage = location.pathname.replace(/\/$/, "").endsWith("/profile");

  return (
    <div className="flex min-h-dvh bg-background text-foreground">
      <StudentSidebar
        className="hidden min-h-0 w-[17rem] shrink-0 lg:flex"
        isProfileComplete={isProfileComplete}
      />

      <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        <SheetContent
          side="left"
          className="w-[min(17.5rem,calc(100vw-env(safe-area-inset-left)-1rem))] max-w-[100vw] border-r border-border p-0 sm:max-w-[17.5rem]"
        >
          <StudentSidebar
            className="flex h-full w-full min-w-0 border-0"
            isProfileComplete={isProfileComplete}
            onNavigate={() => setMobileNavOpen(false)}
          />
        </SheetContent>
      </Sheet>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <StudentTopBar onOpenMobileNav={() => setMobileNavOpen(true)} />
        {!isProfileComplete && !onProfilePage ? (
          <Navigate to="/dashboard/student/profile" replace />
        ) : (
          <Outlet />
        )}
      </div>
    </div>
  );
}
