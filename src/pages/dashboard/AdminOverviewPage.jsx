import { AdminOverviewKpiCards } from "@/components/dashboard/admin/AdminOverviewKpiCards";
import { AdminCoursesAndNews } from "@/components/dashboard/admin/AdminCoursesAndNews";
import { CampusInsightsPanel } from "@/components/dashboard/admin/CampusInsightsPanel";
import { AdminOverviewBottom } from "@/components/dashboard/admin/AdminOverviewBottom";

export function AdminOverviewPage() {
  return (
    <main className="flex-1 space-y-6 overflow-auto p-6">
      <AdminOverviewKpiCards />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(300px,420px)] xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,440px)]">
        <AdminCoursesAndNews />
        <CampusInsightsPanel />
      </div>
      <AdminOverviewBottom />
    </main>
  );
}
