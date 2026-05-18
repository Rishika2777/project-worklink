import { Link } from "react-router-dom";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCampusProfileGate } from "@/hooks/useCampusProfileGate";

const setupSteps = [
  {
    id: "profile",
    label: "Complete campus profile",
    hint: "TPO contact, address, and institution details",
    to: "/dashboard/campus/profile",
    required: true,
  },
  {
    id: "departments",
    label: "Add departments",
    hint: "Programme codes, HOD mapping, and intake",
    to: "/dashboard/campus/departments",
    required: true,
  },
  {
    id: "vault",
    label: "Upload prospectus",
    hint: "Published brochures for recruiters",
    to: "/dashboard/campus/vault",
    required: true,
  },
  {
    id: "drives",
    label: "Schedule first drive",
    hint: "Eligibility, assessments, and interview slots",
    to: "/dashboard/campus/drives",
    required: true,
  },
  {
    id: "faculty",
    label: "Onboard faculty mentors",
    hint: "Workshops, mentorship load, and expertise tags",
    to: "/dashboard/campus/faculty",
    required: false,
  },
];

export function CampusSetupBanner() {
  const { isProfileComplete } = useCampusProfileGate();

  if (isProfileComplete) return null;

  const steps = setupSteps.map((step) => ({
    ...step,
    done: step.id === "profile" && isProfileComplete,
  }));

  const doneCount = steps.filter((s) => s.done).length;

  return (
    <section
      className="rounded-xl border border-amber-500/35 bg-gradient-to-br from-amber-500/10 via-card to-card p-5 shadow-md"
      aria-label="Campus setup checklist"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/20">
            <AlertCircle className="size-5 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground">Complete mandatory setup</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {doneCount} of {steps.length} steps done — finish required items to unlock full
              placement operations.
            </p>
          </div>
        </div>
        <Button asChild size="sm" className="shrink-0 bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:bg-purple-500/90">
          <Link to="/dashboard/campus/profile">
            Continue setup
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step) => (
          <li key={step.id}>
            <Link
              to={step.to}
              className={cn(
                "flex items-start gap-3 rounded-lg border px-3 py-3 transition-colors",
                step.done
                  ? "border-emerald-500/30 bg-emerald-500/5"
                  : "border-border/70 bg-background/40 hover:border-purple-500/35 hover:bg-purple-500/5"
              )}
            >
              {step.done ? (
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <span
                  className={cn(
                    "mt-1 size-2 shrink-0 rounded-full",
                    step.required ? "bg-amber-500" : "bg-muted-foreground/40"
                  )}
                />
              )}
              <span className="min-w-0">
                <span className="block text-sm font-medium text-foreground">
                  {step.label}
                  {step.required ? (
                    <span className="ml-1 text-[10px] font-bold uppercase text-amber-600 dark:text-amber-400">
                      Required
                    </span>
                  ) : null}
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{step.hint}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
