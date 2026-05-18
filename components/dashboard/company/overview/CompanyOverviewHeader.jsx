import { Link } from "react-router-dom";
import { CalendarRange, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mergeInitialCompanyProfileForm } from "@/lib/companyProfileGate";

export function CompanyOverviewHeader() {
  const profile = mergeInitialCompanyProfileForm();

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0 space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-chart-2">
          Company Talent Hub
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Hiring command center
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Recruiter view for{" "}
          <span className="font-medium text-foreground">{profile.companyName}</span> — drives,
          shortlists, and campus pipelines in one place.
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <Button
          asChild
          variant="outline"
          size="sm"
          className="gap-2 border-chart-2/30 bg-chart-2/5 hover:bg-chart-2/10"
        >
          <Link to="/dashboard/company/ai">
            <Sparkles className="size-4" />
            AI matching
          </Link>
        </Button>
        <Button
          asChild
          size="sm"
          className="gap-2 bg-gradient-to-r from-chart-2 to-sky-600 text-white hover:opacity-95"
        >
          <Link to="/dashboard/company/drives">
            <CalendarRange className="size-4" />
            Manage drives
          </Link>
        </Button>
      </div>
    </div>
  );
}
