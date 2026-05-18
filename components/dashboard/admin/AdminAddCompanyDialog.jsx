import * as React from "react";
import { Building2, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const UNSET = "__unset__";

function Req() {
  return <span className="text-red-500">*</span>;
}

const fieldShell =
  "rounded-lg border border-white/10 bg-black/40 text-white placeholder:text-zinc-500 focus-visible:border-purple-400/40 focus-visible:ring-purple-500/25";

const COMPANY_TYPE_OPTIONS = [
  { value: "private_limited", label: "Private Limited" },
  { value: "public_limited", label: "Public Limited" },
  { value: "llp", label: "LLP" },
  { value: "partnership", label: "Partnership" },
  { value: "proprietorship", label: "Proprietorship" },
  { value: "mnc", label: "MNC" },
  { value: "govt", label: "Government" },
  { value: "ngo", label: "NGO" },
];

const INDUSTRY_OPTIONS = [
  { value: "it", label: "IT & Software" },
  { value: "finance", label: "Finance" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "consulting", label: "Consulting" },
  { value: "healthcare", label: "Healthcare" },
  { value: "education", label: "Education" },
  { value: "retail", label: "Retail" },
  { value: "other", label: "Other" },
];

const BRANCH_OPTIONS = [
  { value: "hq", label: "Head Office" },
  { value: "north", label: "North Zone" },
  { value: "south", label: "South Zone" },
  { value: "east", label: "East Zone" },
  { value: "west", label: "West Zone" },
  { value: "remote", label: "Remote / PAN India" },
];

const EMPLOYEE_OPTIONS = [
  { value: "1-50", label: "1 – 50" },
  { value: "51-200", label: "51 – 200" },
  { value: "201-500", label: "201 – 500" },
  { value: "501-1000", label: "501 – 1,000" },
  { value: "1000+", label: "1,000+" },
];

/**
 * @param {{ open: boolean; onOpenChange: (open: boolean) => void }} props
 */
export function AdminAddCompanyDialog({ open, onOpenChange }) {
  const fileInputRef = React.useRef(null);
  const [photoPreview, setPhotoPreview] = React.useState(null);
  const [companyName, setCompanyName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [cin, setCin] = React.useState("");
  const [contactName, setContactName] = React.useState("");
  const [contactDesignation, setContactDesignation] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [altMobile, setAltMobile] = React.useState("");
  const [companyType, setCompanyType] = React.useState("");
  const [industryType, setIndustryType] = React.useState("");
  const [establishmentDate, setEstablishmentDate] = React.useState("");
  const [branch, setBranch] = React.useState("");
  const [totalOffices, setTotalOffices] = React.useState("");
  const [totalLocation, setTotalLocation] = React.useState("");
  const [reportingBranch, setReportingBranch] = React.useState("");
  const [totalEmployees, setTotalEmployees] = React.useState("");
  const [turnover, setTurnover] = React.useState("");
  const [linkedinUrl, setLinkedinUrl] = React.useState("");
  const [submitError, setSubmitError] = React.useState("");

  React.useEffect(() => {
    if (!open) return;
    setSubmitError("");
  }, [open]);

  React.useEffect(() => {
    if (open) return;
    setPhotoPreview((prev) => {
      if (prev?.startsWith("blob:")) URL.revokeObjectURL(prev);
      return null;
    });
    setCompanyName("");
    setEmail("");
    setCin("");
    setContactName("");
    setContactDesignation("");
    setMobile("");
    setAltMobile("");
    setCompanyType("");
    setIndustryType("");
    setEstablishmentDate("");
    setBranch("");
    setTotalOffices("");
    setTotalLocation("");
    setReportingBranch("");
    setTotalEmployees("");
    setTurnover("");
    setLinkedinUrl("");
    setSubmitError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [open]);

  React.useEffect(() => {
    return () => {
      if (photoPreview?.startsWith("blob:")) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  const onPhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const max = 5 * 1024 * 1024;
    if (file.size > max) {
      setSubmitError("Photo must be 5MB or smaller (JPG or PNG).");
      e.target.value = "";
      return;
    }
    setSubmitError("");
    if (photoPreview?.startsWith("blob:")) URL.revokeObjectURL(photoPreview);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !companyType ||
      !industryType ||
      !totalEmployees ||
      !establishmentDate
    ) {
      setSubmitError(
        "Please select company type, industry, establishment date, and total employees."
      );
      return;
    }
    setSubmitError("");
    const payload = {
      companyName,
      email,
      cin,
      contactName,
      contactDesignation,
      mobile,
      altMobile,
      companyType,
      industryType,
      establishmentDate,
      branch,
      totalOffices,
      totalLocation,
      reportingBranch,
      totalEmployees,
      turnover,
      linkedinUrl,
      hasPhoto: Boolean(fileInputRef.current?.files?.[0]),
    };
    console.info("[Admin] Add company", payload);
    onOpenChange(false);
  };

  const sel = (value, onChange) => ({
    value: value || UNSET,
    onValueChange: (v) => {
      setSubmitError("");
      onChange(v === UNSET ? "" : v);
    },
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        overlayClassName="bg-black/80 backdrop-blur-sm"
        className="max-h-[min(92vh,980px)] w-full max-w-[calc(100%-1.25rem)] gap-0 overflow-hidden overflow-y-auto border border-white/10 bg-zinc-950 p-0 text-white shadow-[0_0_0_1px_rgba(168,85,247,0.25),0_0_60px_-8px_rgba(99,102,241,0.35),0_25px_80px_-20px_rgba(0,0,0,0.85)] sm:max-w-4xl sm:rounded-xl ring-2 ring-purple-500/40"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-purple-500 via-violet-500 to-blue-500"
          aria-hidden
        />
        <form onSubmit={handleSubmit} className="relative flex flex-col pt-1">
          <DialogHeader className="border-b border-white/10 bg-gradient-to-b from-purple-950/40 to-transparent px-6 pb-5 pt-6 text-left">
            <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-purple-200 shadow-sm shadow-purple-900/20">
              <Building2 className="size-3.5 text-purple-300" aria-hidden />
              Add company
            </div>
            <DialogTitle className="text-2xl font-bold tracking-tight text-white">
              Company Profile
            </DialogTitle>
            <p className="text-sm text-zinc-400">
              Keep Your Details Up To Date - Used Across Placements And Assessments.
            </p>
          </DialogHeader>

          <div className="space-y-6 px-6 py-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
              <div className="relative shrink-0">
                <div className="relative flex size-28 items-center justify-center overflow-hidden rounded-xl border-2 border-purple-500/55 bg-gradient-to-br from-purple-950/80 to-blue-950/80 text-lg font-bold text-zinc-400 ring-1 ring-inset ring-white/10">
                  {photoPreview ? (
                    <img src={photoPreview} alt="" className="size-full object-cover" />
                  ) : (
                    "YOU"
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute -bottom-1 -right-1 flex size-8 items-center justify-center rounded-full border border-purple-400/40 bg-purple-600 text-white shadow-lg hover:bg-purple-500"
                  aria-label="Change logo"
                >
                  <Pencil className="size-3.5" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/jpg"
                  className="sr-only"
                  onChange={onPhotoChange}
                />
              </div>

              <div className="grid min-w-0 flex-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-1">
                  <Label htmlFor="co-name" className="text-zinc-200">
                    Company Name <Req />
                  </Label>
                  <Input
                    id="co-name"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Enter your company name"
                    className={cn("h-10", fieldShell)}
                  />
                </div>
                <div className="space-y-2 sm:col-span-1">
                  <Label className="text-zinc-200">Upload Photo</Label>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="border-white/15 bg-black/35 text-white hover:bg-black/50"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Choose file
                    </Button>
                    <span className="text-xs text-zinc-500">JPG, PNG up to 5MB</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="co-email" className="text-zinc-200">
                  Email id <Req />
                </Label>
                <Input
                  id="co-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className={cn("h-10", fieldShell)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="co-cin" className="text-zinc-200">
                  CIN Number
                </Label>
                <Input
                  id="co-cin"
                  value={cin}
                  onChange={(e) => setCin(e.target.value)}
                  placeholder="Enter CIN number"
                  className={cn("h-10", fieldShell)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="co-contact" className="text-zinc-200">
                  Contact Person Name <Req />
                </Label>
                <Input
                  id="co-contact"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Enter person name"
                  className={cn("h-10", fieldShell)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="co-designation" className="text-zinc-200">
                  Contact Person Designation
                </Label>
                <Input
                  id="co-designation"
                  value={contactDesignation}
                  onChange={(e) => setContactDesignation(e.target.value)}
                  placeholder="Enter designation"
                  className={cn("h-10", fieldShell)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="co-mobile" className="text-zinc-200">
                  Mobile Number <Req />
                </Label>
                <Input
                  id="co-mobile"
                  type="tel"
                  required
                  inputMode="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="98765 43210"
                  className={cn("h-10", fieldShell)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="co-alt" className="text-zinc-200">
                  Alternate Mobile Number <Req />
                </Label>
                <Input
                  id="co-alt"
                  type="tel"
                  required
                  inputMode="tel"
                  value={altMobile}
                  onChange={(e) => setAltMobile(e.target.value)}
                  placeholder="Alternate contact number"
                  className={cn("h-10", fieldShell)}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-zinc-200">
                  Company Type <Req />
                </Label>
                <Select {...sel(companyType, setCompanyType)}>
                  <SelectTrigger className={cn("h-10 w-full", fieldShell)}>
                    <SelectValue placeholder="Select company type" />
                  </SelectTrigger>
                  <SelectContent className="border-zinc-800 bg-zinc-950 text-white">
                    <SelectItem value={UNSET} className="text-zinc-500">
                      Select company type
                    </SelectItem>
                    {COMPANY_TYPE_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-200">
                  Industry Type <Req />
                </Label>
                <Select {...sel(industryType, setIndustryType)}>
                  <SelectTrigger className={cn("h-10 w-full", fieldShell)}>
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent className="border-zinc-800 bg-zinc-950 text-white">
                    <SelectItem value={UNSET} className="text-zinc-500">
                      Select industry
                    </SelectItem>
                    {INDUSTRY_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="co-established" className="text-zinc-200">
                  Establishment Year <Req />
                </Label>
                <Input
                  id="co-established"
                  type="date"
                  required
                  value={establishmentDate}
                  onChange={(e) => setEstablishmentDate(e.target.value)}
                  className={cn("h-10 [color-scheme:dark]", fieldShell)}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-200">Branch</Label>
                <Select {...sel(branch, setBranch)}>
                  <SelectTrigger className={cn("h-10 w-full", fieldShell)}>
                    <SelectValue placeholder="Select your Branch" />
                  </SelectTrigger>
                  <SelectContent className="border-zinc-800 bg-zinc-950 text-white">
                    <SelectItem value={UNSET} className="text-zinc-500">
                      Select your Branch
                    </SelectItem>
                    {BRANCH_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="co-offices" className="text-zinc-200">
                  Total Offices/Plant
                </Label>
                <Input
                  id="co-offices"
                  inputMode="numeric"
                  value={totalOffices}
                  onChange={(e) => setTotalOffices(e.target.value)}
                  placeholder="Enter your offices"
                  className={cn("h-10", fieldShell)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="co-loc" className="text-zinc-200">
                  Total Location
                </Label>
                <Input
                  id="co-loc"
                  value={totalLocation}
                  onChange={(e) => setTotalLocation(e.target.value)}
                  placeholder="e.g. 12 cities or PAN India"
                  className={cn("h-10", fieldShell)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="co-reporting" className="text-zinc-200">
                  Reporting Branch
                </Label>
                <Input
                  id="co-reporting"
                  value={reportingBranch}
                  onChange={(e) => setReportingBranch(e.target.value)}
                  placeholder="Enter your reporting branch"
                  className={cn("h-10", fieldShell)}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-200">
                  Total Employees <Req />
                </Label>
                <Select {...sel(totalEmployees, setTotalEmployees)}>
                  <SelectTrigger className={cn("h-10 w-full", fieldShell)}>
                    <SelectValue placeholder="Select number of employees" />
                  </SelectTrigger>
                  <SelectContent className="border-zinc-800 bg-zinc-950 text-white">
                    <SelectItem value={UNSET} className="text-zinc-500">
                      Select number of employees
                    </SelectItem>
                    {EMPLOYEE_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="co-turnover" className="text-zinc-200">
                  Turnover (Crores)
                </Label>
                <Input
                  id="co-turnover"
                  inputMode="decimal"
                  value={turnover}
                  onChange={(e) => setTurnover(e.target.value)}
                  placeholder="Enter turnover"
                  className={cn("h-10", fieldShell)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="co-li" className="text-zinc-200">
                  Linkedin Url
                </Label>
                <Input
                  id="co-li"
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="https://linkedin.com/company/…"
                  className={cn("h-10", fieldShell)}
                />
              </div>
            </div>
          </div>

          {submitError ? (
            <p className="px-6 pb-2 text-sm text-red-400" role="alert">
              {submitError}
            </p>
          ) : null}

          <DialogFooter className="border-t border-white/10 bg-black/25 px-6 py-4 sm:justify-end">
            <Button
              type="button"
              variant="secondary"
              className="bg-zinc-800 text-white hover:bg-zinc-700"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-blue-600 font-semibold text-white shadow-lg shadow-purple-900/30 hover:from-purple-500 hover:to-blue-500"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
