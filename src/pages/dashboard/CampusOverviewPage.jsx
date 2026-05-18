import { CampusOverviewBottom } from "@/components/dashboard/campus/overview/CampusOverviewBottom";
import { CampusOverviewHeader } from "@/components/dashboard/campus/overview/CampusOverviewHeader";
import { CampusOverviewKpiCards } from "@/components/dashboard/campus/overview/CampusOverviewKpiCards";
import { CampusPlacementWorkspace } from "@/components/dashboard/campus/overview/CampusPlacementWorkspace";
import { CampusSetupBanner } from "@/components/dashboard/campus/overview/CampusSetupBanner";
import { CampusTpoSidePanel } from "@/components/dashboard/campus/overview/CampusTpoSidePanel";

export function CampusOverviewPage() {
  return (
    <main className="flex-1 space-y-6 overflow-auto bg-secondary/20 p-6">
      <CampusOverviewHeader />
      <CampusSetupBanner />
      <CampusOverviewKpiCards />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1.2fr)_340px]">
        <CampusPlacementWorkspace />
        <CampusTpoSidePanel />
      </div>
      <CampusOverviewBottom />
    </main>
  );
}
