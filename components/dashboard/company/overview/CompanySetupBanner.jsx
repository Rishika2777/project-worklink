import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { useCompanySetupGate } from "@/hooks/useCompanySetupGate";

const requiredSteps = [
  { id: "profile", label: "Profile", to: "/dashboard/company/profile", doneKey: "profile" },
  { id: "hiringNeeds", label: "Hiring needs", to: "/dashboard/company/hiring-needs", doneKey: "hiringNeeds" },
  { id: "campuses", label: "Campuses", to: "/dashboard/company/campuses", doneKey: "campuses" },
  { id: "firstDrive", label: "First drive", to: "/dashboard/company/drives", doneKey: "firstDrive" },
];

export function CompanySetupBanner() {
  const { setup, isProfileComplete, mandatoryDone, mandatoryTotal, isFullySetup } = useCompanySetupGate();

  if (isFullySetup) return null;

  const steps = requiredSteps.map((step) => ({
    ...step,
    done: step.doneKey === "profile" ? isProfileComplete : setup[step.doneKey],
  }));
  const next = steps.find((s) => !s.done);
  const progress = Math.round((mandatoryDone / mandatoryTotal) * 100);

  return (
    <section className="rounded-xl border border-border/80 bg-card p-4 shadow-sm" aria-label="Setup progress">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground">
            Setup {mandatoryDone}/{mandatoryTotal} complete
          </p>
          <Progress value={progress} className="mt-2 h-1.5 bg-secondary [&>div]:bg-chart-2" />
        </div>
        {next ? (
          <Button asChild size="sm" className="shrink-0 bg-chart-2 text-white hover:bg-chart-2/90">
            <Link to={next.to}>
              Continue: {next.label}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        ) : null}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {steps.map((step) => (
          <Link
            key={step.id}
            to={step.to}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              step.done
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                : "border-border bg-secondary/40 text-muted-foreground hover:border-chart-2/40 hover:text-foreground"
            )}
          >
            {step.done ? <CheckCircle2 className="size-3.5" /> : <span className="size-1.5 rounded-full bg-amber-500" />}
            {step.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
