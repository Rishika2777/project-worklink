import { Link } from "react-router-dom";
import { CalendarRange, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mergeInitialCampusProfileForm } from "@/lib/campusProfileGate";

export function CampusOverviewHeader() {
  const profile = mergeInitialCampusProfileForm();

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0 space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-purple-400">
          Institution Operating System
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Campus Command Center
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          TPO command view for{" "}
          <span className="font-medium text-foreground">{profile.campusName}</span> — track drives,
          student eligibility, department readiness, and recruiter follow-ups in one place.
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <Button
          asChild
          variant="outline"
          size="sm"
          className="gap-2 border-purple-500/30 bg-purple-500/5 hover:bg-purple-500/10"
        >
          <Link to="/dashboard/campus/reports">
            <Sparkles className="size-4" />
            AI report
          </Link>
        </Button>
        <Button asChild size="sm" className="gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:bg-purple-500/90">
          <Link to="/dashboard/campus/drives">
            <CalendarRange className="size-4" />
            Manage drives
          </Link>
        </Button>
      </div>
    </div>
  );
}
