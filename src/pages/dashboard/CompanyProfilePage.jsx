import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Pencil } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  mergeInitialCompanyProfileForm,
  writeCompanyProfileForm,
  writeCompanyProfileComplete,
} from "@/lib/companyProfileGate";
import { useCompanyProfileGate } from "@/hooks/useCompanyProfileGate";
import {
  UNSET,
  COMPANY_TYPE_OPTIONS,
  INDUSTRY_OPTIONS,
  BRANCH_OPTIONS,
  EMPLOYEE_OPTIONS,
} from "@/lib/companyProfileOptions";

function Req() {
  return <span className="text-destructive">*</span>;
}

export function CompanyProfilePage() {
  const navigate = useNavigate();
  const { isProfileComplete } = useCompanyProfileGate();
  const fileInputRef = useRef(null);
  const photoInputId = useId();
  const initial = useMemo(() => mergeInitialCompanyProfileForm(), []);

  const [companyName, setCompanyName] = useState(initial.companyName);
  const [email, setEmail] = useState(initial.email);
  const [cin, setCin] = useState(initial.cin);
  const [contactName, setContactName] = useState(initial.contactName);
  const [contactDesignation, setContactDesignation] = useState(initial.contactDesignation);
  const [mobile, setMobile] = useState(initial.mobile);
  const [altMobile, setAltMobile] = useState(initial.altMobile);
  const [companyType, setCompanyType] = useState(initial.companyType);
  const [industryType, setIndustryType] = useState(initial.industryType);
  const [establishmentDate, setEstablishmentDate] = useState(initial.establishmentDate);
  const [branch, setBranch] = useState(initial.branch);
  const [totalOffices, setTotalOffices] = useState(initial.totalOffices);
  const [totalLocation, setTotalLocation] = useState(initial.totalLocation);
  const [reportingBranch, setReportingBranch] = useState(initial.reportingBranch);
  const [totalEmployees, setTotalEmployees] = useState(initial.totalEmployees);
  const [turnover, setTurnover] = useState(initial.turnover);
  const [linkedinUrl, setLinkedinUrl] = useState(initial.linkedinUrl);
  const [photoPreview, setPhotoPreview] = useState("");
  const [submitError, setSubmitError] = useState("");

  const initials =
    companyName
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "CO";

  function onPhotoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhotoPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
  }

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  const sel = (value, onChange) => ({
    value: value || UNSET,
    onValueChange: (v) => {
      setSubmitError("");
      onChange(v === UNSET ? "" : v);
    },
  });

  return (
    <main className="flex-1 overflow-x-hidden overflow-y-auto bg-secondary/15 p-3 sm:p-4 md:p-6">
      <div className="mx-auto max-w-4xl rounded-xl border border-border/80 bg-card p-4 shadow-lg sm:p-6 md:p-8">
        <div className="mb-6 border-b border-border/60 pb-4">
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">Company profile</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isProfileComplete
              ? "Keep your details up to date — used across placements and assessments."
              : "Review the details below, then save to unlock the rest of your company dashboard."}
          </p>
        </div>

        {!isProfileComplete ? (
          <div
            role="status"
            className="mb-6 rounded-lg border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-sm text-foreground"
          >
            <span className="font-medium">Dashboard locked.</span>{" "}
            <span className="text-muted-foreground">
              Other sections stay disabled until you save this profile once (sample data is filled in — edit as
              needed).
            </span>
          </div>
        ) : null}

        <form
          className="space-y-8"
          onSubmit={(e) => {
            e.preventDefault();
            if (!companyType || !industryType || !totalEmployees || !establishmentDate) {
              setSubmitError(
                "Please select company type, industry, establishment date, and total employees."
              );
              return;
            }
            setSubmitError("");
            writeCompanyProfileForm({
              companyName: companyName.trim(),
              email: email.trim(),
              cin: cin.trim(),
              contactName: contactName.trim(),
              contactDesignation: contactDesignation.trim(),
              mobile: mobile.trim(),
              altMobile: altMobile.trim(),
              companyType,
              industryType,
              establishmentDate,
              branch,
              totalOffices: totalOffices.trim(),
              totalLocation: totalLocation.trim(),
              reportingBranch: reportingBranch.trim(),
              totalEmployees,
              turnover: turnover.trim(),
              linkedinUrl: linkedinUrl.trim(),
            });
            const wasIncomplete = !isProfileComplete;
            writeCompanyProfileComplete(true);
            if (wasIncomplete) navigate("/dashboard/company", { replace: true });
          }}
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="relative shrink-0">
              <div
                className="rounded-xl p-[3px] shadow-md"
                style={{ background: "linear-gradient(135deg, #a78bfa, #60a5fa, #22d3ee)" }}
              >
                <div className="relative flex size-24 items-center justify-center overflow-hidden rounded-[10px] bg-card sm:size-28">
                  {photoPreview ? (
                    <img src={photoPreview} alt="" className="size-full object-cover" />
                  ) : (
                    <span className="text-lg font-semibold text-muted-foreground sm:text-xl">{initials}</span>
                  )}
                  <button
                    type="button"
                    className="absolute bottom-1 right-1 flex size-7 items-center justify-center rounded-md bg-chart-2 text-white shadow-md ring-2 ring-card transition hover:bg-chart-2/90"
                    aria-label="Upload photo"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Pencil className="size-3.5" strokeWidth={2} />
                  </button>
                </div>
              </div>
              <input
                ref={fileInputRef}
                id={photoInputId}
                type="file"
                accept="image/jpeg,image/png,image/jpg"
                className="sr-only"
                onChange={onPhotoChange}
              />
            </div>

            <div className="min-w-0 flex-1 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="companyName" className="text-xs font-medium text-muted-foreground">
                  Company name <Req />
                </Label>
                <Input
                  id="companyName"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Enter your company name"
                  className="rounded-lg"
                />
              </div>
              <Button
                type="button"
                variant="outline"
                className="rounded-lg border-chart-2/30"
                onClick={() => fileInputRef.current?.click()}
              >
                Choose photo
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Email id" htmlFor="email" required>
              <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-lg" />
            </Field>
            <Field label="CIN number" htmlFor="cin">
              <Input id="cin" value={cin} onChange={(e) => setCin(e.target.value)} className="rounded-lg" />
            </Field>
            <Field label="Contact person name" htmlFor="contactName" required>
              <Input id="contactName" required value={contactName} onChange={(e) => setContactName(e.target.value)} className="rounded-lg" />
            </Field>
            <Field label="Contact designation" htmlFor="contactDesignation">
              <Input id="contactDesignation" value={contactDesignation} onChange={(e) => setContactDesignation(e.target.value)} className="rounded-lg" />
            </Field>
            <Field label="Mobile number" htmlFor="mobile" required>
              <Input id="mobile" type="tel" required value={mobile} onChange={(e) => setMobile(e.target.value)} className="rounded-lg" />
            </Field>
            <Field label="Alternate mobile" htmlFor="altMobile" required>
              <Input id="altMobile" type="tel" required value={altMobile} onChange={(e) => setAltMobile(e.target.value)} className="rounded-lg" />
            </Field>

            <SelectField label="Company type" required>
              <Select {...sel(companyType, setCompanyType)}>
                <SelectTrigger className="h-10 w-full rounded-lg">
                  <SelectValue placeholder="Select company type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={UNSET}>Select company type</SelectItem>
                  {COMPANY_TYPE_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </SelectField>

            <SelectField label="Industry type" required>
              <Select {...sel(industryType, setIndustryType)}>
                <SelectTrigger className="h-10 w-full rounded-lg">
                  <SelectValue placeholder="Select industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={UNSET}>Select industry</SelectItem>
                  {INDUSTRY_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </SelectField>

            <Field label="Establishment year" htmlFor="establishmentDate" required>
              <Input id="establishmentDate" type="date" required value={establishmentDate} onChange={(e) => setEstablishmentDate(e.target.value)} className="rounded-lg" />
            </Field>

            <SelectField label="Branch">
              <Select {...sel(branch, setBranch)}>
                <SelectTrigger className="h-10 w-full rounded-lg">
                  <SelectValue placeholder="Select branch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={UNSET}>Select branch</SelectItem>
                  {BRANCH_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </SelectField>

            <Field label="Total offices/plant" htmlFor="totalOffices">
              <Input id="totalOffices" value={totalOffices} onChange={(e) => setTotalOffices(e.target.value)} className="rounded-lg" />
            </Field>
            <Field label="Total location" htmlFor="totalLocation">
              <Input id="totalLocation" value={totalLocation} onChange={(e) => setTotalLocation(e.target.value)} className="rounded-lg" />
            </Field>
            <Field label="Reporting branch" htmlFor="reportingBranch">
              <Input id="reportingBranch" value={reportingBranch} onChange={(e) => setReportingBranch(e.target.value)} className="rounded-lg" />
            </Field>

            <SelectField label="Total employees" required>
              <Select {...sel(totalEmployees, setTotalEmployees)}>
                <SelectTrigger className="h-10 w-full rounded-lg">
                  <SelectValue placeholder="Select employees" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={UNSET}>Select employees</SelectItem>
                  {EMPLOYEE_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </SelectField>

            <Field label="Turnover (crores)" htmlFor="turnover">
              <Input id="turnover" value={turnover} onChange={(e) => setTurnover(e.target.value)} className="rounded-lg" />
            </Field>
            <Field label="LinkedIn URL" htmlFor="linkedinUrl">
              <Input id="linkedinUrl" type="url" value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} className="rounded-lg" />
            </Field>
          </div>

          {submitError ? <p className="text-sm text-destructive">{submitError}</p> : null}

          <div className="flex flex-wrap justify-end gap-3 border-t border-border/60 pt-6">
            <Button type="button" variant="outline" className="rounded-lg" onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="h-11 rounded-md bg-gradient-to-r from-chart-2 to-sky-600 font-medium text-white shadow-md hover:opacity-95 sm:min-w-[8rem]"
            >
              {isProfileComplete ? "Save changes" : "Save profile & unlock"}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}

function Field({ label, htmlFor, required, children }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={htmlFor} className="text-xs font-medium text-muted-foreground">
        {label} {required ? <Req /> : null}
      </Label>
      {children}
    </div>
  );
}

function SelectField({ label, required, children }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">
        {label} {required ? <Req /> : null}
      </Label>
      {children}
    </div>
  );
}
