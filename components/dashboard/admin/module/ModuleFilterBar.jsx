import * as React from "react";
import { ListFilter, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

/**
 * @typedef {{ id: string; label: string; defaultValue: string; options: { value: string; label: string }[] }} FilterField
 */

/** @type {Record<'student' | 'campus' | 'company', { addLabel: string; filters: FilterField[] }>} */
const FILTER_PRESETS = {
  student: {
    addLabel: "Add Student",
    filters: [
      {
        id: "department",
        label: "Department",
        defaultValue: "all",
        options: [
          { value: "all", label: "All" },
          { value: "cse", label: "CSE" },
          { value: "ece", label: "ECE" },
          { value: "me", label: "Mechanical" },
          { value: "it", label: "IT" },
        ],
      },
      {
        id: "skills",
        label: "Skills",
        defaultValue: "any",
        options: [
          { value: "any", label: "Any" },
          { value: "fullstack", label: "Full-stack" },
          { value: "data", label: "Data & ML" },
          { value: "cloud", label: "Cloud" },
        ],
      },
      {
        id: "placementScore",
        label: "Placement Score",
        defaultValue: "700",
        options: [
          { value: "any", label: "Any" },
          { value: "600", label: "600+" },
          { value: "650", label: "650+" },
          { value: "700", label: "700+" },
        ],
      },
      {
        id: "aiReadiness",
        label: "AI Readiness",
        defaultValue: "high",
        options: [
          { value: "any", label: "Any" },
          { value: "low", label: "Low" },
          { value: "medium", label: "Medium" },
          { value: "high", label: "High" },
        ],
      },
    ],
  },
  campus: {
    addLabel: "Add Campus",
    filters: [
      {
        id: "region",
        label: "Region",
        defaultValue: "all",
        options: [
          { value: "all", label: "All" },
          { value: "south", label: "South" },
          { value: "north", label: "North" },
          { value: "west", label: "West" },
          { value: "east", label: "East" },
        ],
      },
      {
        id: "tier",
        label: "Institution tier",
        defaultValue: "any",
        options: [
          { value: "any", label: "Any" },
          { value: "tier1", label: "Tier 1" },
          { value: "tier2", label: "Tier 2" },
          { value: "tier3", label: "Tier 3" },
        ],
      },
      {
        id: "drives",
        label: "Active drives",
        defaultValue: "all",
        options: [
          { value: "all", label: "All" },
          { value: "0", label: "0" },
          { value: "1-5", label: "1–5" },
          { value: "5+", label: "5+" },
        ],
      },
      {
        id: "partnership",
        label: "Partnership",
        defaultValue: "active",
        options: [
          { value: "all", label: "All" },
          { value: "pilot", label: "Pilot" },
          { value: "active", label: "Active" },
          { value: "paused", label: "Paused" },
        ],
      },
    ],
  },
  company: {
    addLabel: "Add Company",
    filters: [
      {
        id: "industry",
        label: "Industry",
        defaultValue: "all",
        options: [
          { value: "all", label: "All" },
          { value: "it", label: "IT & software" },
          { value: "finance", label: "Finance" },
          { value: "manufacturing", label: "Manufacturing" },
          { value: "consulting", label: "Consulting" },
        ],
      },
      {
        id: "size",
        label: "Company size",
        defaultValue: "any",
        options: [
          { value: "any", label: "Any" },
          { value: "startup", label: "Startup" },
          { value: "mid", label: "Mid-market" },
          { value: "enterprise", label: "Enterprise" },
        ],
      },
      {
        id: "engagement",
        label: "Engagement",
        defaultValue: "high",
        options: [
          { value: "any", label: "Any" },
          { value: "low", label: "Low" },
          { value: "medium", label: "Medium" },
          { value: "high", label: "High" },
        ],
      },
      {
        id: "verification",
        label: "Verification",
        defaultValue: "verified",
        options: [
          { value: "all", label: "All" },
          { value: "pending", label: "Pending" },
          { value: "verified", label: "Verified" },
        ],
      },
    ],
  },
};

function buildDefaults(preset) {
  return preset.filters.reduce((acc, f) => {
    acc[f.id] = f.defaultValue;
    return acc;
  }, {});
}

/**
 * Dark horizontal filter toolbar + primary add action (student / campus / company modules).
 * @param {{ variant: 'student' | 'campus' | 'company'; onAdd?: () => void; className?: string }} props
 */
export function ModuleFilterBar({ variant, onAdd, className }) {
  const preset = FILTER_PRESETS[variant];

  const [values, setValues] = React.useState(() => buildDefaults(preset));

  React.useEffect(() => {
    setValues(buildDefaults(FILTER_PRESETS[variant]));
  }, [variant]);

  const clearFilters = React.useCallback(() => {
    setValues(buildDefaults(FILTER_PRESETS[variant]));
  }, [variant]);

  return (
    <div
      className={cn(
        "flex w-full flex-wrap items-center gap-x-3 gap-y-3 rounded-xl border border-zinc-700/90 bg-zinc-950 px-3 py-3 shadow-inner shadow-black/40 sm:gap-x-4 sm:px-4",
        className
      )}
    >
      <div
        className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-black/40 text-white/90"
        aria-hidden
      >
        <ListFilter className="size-[18px]" strokeWidth={2} />
      </div>

      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 sm:gap-3">
        {preset.filters.map((field) => (
          <Select
            key={field.id}
            value={values[field.id]}
            onValueChange={(v) => setValues((prev) => ({ ...prev, [field.id]: v }))}
          >
            <SelectTrigger
              aria-label={`${field.label} filter`}
              className={cn(
                "h-9 min-h-9 w-full border-white/15 bg-black/35 text-white shadow-none sm:w-auto sm:min-w-[10.75rem]",
                "hover:bg-black/50 focus-visible:border-white/25 focus-visible:ring-white/20",
                "[&_svg]:text-white/60 data-[size=default]:h-9"
              )}
            >
              <span className="flex min-w-0 flex-1 items-center gap-1.5 text-left text-sm">
                <span className="shrink-0 whitespace-nowrap text-white/55">{field.label}:</span>
                <SelectValue className="truncate font-medium text-white" />
              </span>
            </SelectTrigger>
            <SelectContent align="start" className="border-border bg-popover">
              {field.options.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ))}
      </div>

      <div className="flex w-full shrink-0 flex-wrap items-center justify-end gap-2 sm:ml-auto sm:w-auto sm:justify-end sm:gap-3">
        <button
          type="button"
          onClick={clearFilters}
          className="px-2 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          CLEAR FILTERS
        </button>
        <Button
          type="button"
          size="sm"
          onClick={() => onAdd?.()}
          className="h-9 shrink-0 gap-1.5 rounded-lg px-4 font-semibold shadow-md shadow-primary/25"
        >
          <Plus className="size-4" aria-hidden />
          {preset.addLabel}
        </Button>
      </div>
    </div>
  );
}
