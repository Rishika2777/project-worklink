import { CompanyOverviewBottom } from "@/components/dashboard/company/overview/CompanyOverviewBottom";
import { CompanyOverviewHeader } from "@/components/dashboard/company/overview/CompanyOverviewHeader";
import { CompanyOverviewKpiCards } from "@/components/dashboard/company/overview/CompanyOverviewKpiCards";
import { CompanyHiringWorkspace } from "@/components/dashboard/company/overview/CompanyHiringWorkspace";
import { CompanyRecruiterSidePanel } from "@/components/dashboard/company/overview/CompanyRecruiterSidePanel";
import { CompanySetupBanner } from "@/components/dashboard/company/overview/CompanySetupBanner";

export function CompanyOverviewPage() {
  return (
    <main className="flex-1 space-y-6 overflow-auto bg-secondary/20 p-6">
      <CompanyOverviewHeader />
      <CompanySetupBanner />
      <CompanyOverviewKpiCards />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1.2fr)_340px]">
        <CompanyHiringWorkspace />
        <CompanyRecruiterSidePanel />
      </div>
      <CompanyOverviewBottom />
    </main>
  );
}
