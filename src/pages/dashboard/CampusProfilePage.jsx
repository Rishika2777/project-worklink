import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Pencil } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  mergeInitialCampusProfileForm,
  writeCampusProfileForm,
  writeCampusProfileComplete,
} from "@/lib/campusProfileGate";
import { useCampusProfileGate } from "@/hooks/useCampusProfileGate";

export function CampusProfilePage() {
  const navigate = useNavigate();
  const { isProfileComplete } = useCampusProfileGate();
  const fileInputRef = useRef(null);
  const photoInputId = useId();

  const initial = useMemo(() => mergeInitialCampusProfileForm(), []);
  const [campusName, setCampusName] = useState(initial.campusName);
  const [photoPreview, setPhotoPreview] = useState("");
  const [campusRank, setCampusRank] = useState(initial.campusRank);
  const [adminName, setAdminName] = useState(initial.adminName);
  const [adminEmail, setAdminEmail] = useState(initial.adminEmail);
  const [adminPhone, setAdminPhone] = useState(initial.adminPhone);
  const [adminDept, setAdminDept] = useState(initial.adminDept);
  const [adminDesignation, setAdminDesignation] = useState(initial.adminDesignation);
  const [websiteUrl, setWebsiteUrl] = useState(initial.websiteUrl);
  const [campusAddress, setCampusAddress] = useState(initial.campusAddress);
  const [aboutCampus, setAboutCampus] = useState(initial.aboutCampus);

  const initials =
    campusName
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "YOU";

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

  return (
    <main className="flex-1 overflow-x-hidden overflow-y-auto bg-secondary/15 p-3 sm:p-4 md:p-6">
      <div className="mx-auto max-w-4xl rounded-xl border border-border/80 bg-card p-4 shadow-lg sm:p-6 md:p-8">
        <div className="mb-6 border-b border-border/60 pb-4">
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">Campus profile</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isProfileComplete
              ? "Keep your details up to date — used across placements and assessments."
              : "Review the details below, then save to unlock the rest of your campus dashboard."}
          </p>
        </div>

        {!isProfileComplete ? (
          <div
            role="status"
            className="mb-6 rounded-lg border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-sm text-foreground"
          >
            <span className="font-medium">Dashboard locked.</span>{" "}
            <span className="text-muted-foreground">
              Other sections stay disabled until you save this profile once (sample data is filled in for you — edit
              as needed).
            </span>
          </div>
        ) : null}

        <form
          className="space-y-8"
          onSubmit={(e) => {
            e.preventDefault();
            const payload = {
              campusName: campusName.trim(),
              campusRank: campusRank.trim(),
              adminName: adminName.trim(),
              adminEmail: adminEmail.trim(),
              adminPhone: adminPhone.trim(),
              adminDept: adminDept.trim(),
              adminDesignation: adminDesignation.trim(),
              websiteUrl: websiteUrl.trim(),
              campusAddress: campusAddress.trim(),
              aboutCampus: aboutCampus.trim(),
            };
            const wasIncomplete = !isProfileComplete;
            writeCampusProfileForm(payload);
            writeCampusProfileComplete(true);
            if (wasIncomplete) navigate("/dashboard/campus", { replace: true });
          }}
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="relative shrink-0">
              <div
                className="rounded-xl p-[3px] shadow-md"
                style={{
                  background: "linear-gradient(135deg, #a78bfa, #60a5fa, #22d3ee)",
                }}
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
                <Label htmlFor="campusName" className="text-xs font-medium text-muted-foreground">
                  Campus name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="campusName"
                  required
                  value={campusName}
                  onChange={(e) => setCampusName(e.target.value)}
                  placeholder="Enter campus name"
                  className="h-11 rounded-md border-border bg-background text-sm shadow-none"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor={photoInputId} className="text-xs font-medium text-muted-foreground">
                  Upload photo
                </Label>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-10 rounded-md border-border text-sm font-normal"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Choose file
                  </Button>
                  <span className="text-xs text-muted-foreground">JPG, PNG up to 5 MB</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="campusRank" className="text-xs font-medium text-muted-foreground">
                Campus rank <span className="text-destructive">*</span>
              </Label>
              <Input
                id="campusRank"
                required
                value={campusRank}
                onChange={(e) => setCampusRank(e.target.value)}
                placeholder="e.g. NAAC A+ or NIRF rank"
                className="h-11 rounded-md border-border bg-background text-sm shadow-none"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="adminName" className="text-xs font-medium text-muted-foreground">
                Admin name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="adminName"
                required
                value={adminName}
                onChange={(e) => setAdminName(e.target.value)}
                placeholder="Enter admin full name"
                className="h-11 rounded-md border-border bg-background text-sm shadow-none"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="adminEmail" className="text-xs font-medium text-muted-foreground">
                Admin email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="adminEmail"
                type="email"
                required
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="admin@campus.edu"
                className="h-11 rounded-md border-border bg-background text-sm shadow-none"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="adminPhone" className="text-xs font-medium text-muted-foreground">
                Admin phone number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="adminPhone"
                type="tel"
                required
                inputMode="tel"
                value={adminPhone}
                onChange={(e) => setAdminPhone(e.target.value)}
                placeholder="98765 43212"
                className="h-11 rounded-md border-border bg-background text-sm shadow-none"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="adminDept" className="text-xs font-medium text-muted-foreground">
                Admin dept <span className="text-destructive">*</span>
              </Label>
              <Input
                id="adminDept"
                required
                value={adminDept}
                onChange={(e) => setAdminDept(e.target.value)}
                placeholder="e.g. Training & Placement"
                className="h-11 rounded-md border-border bg-background text-sm shadow-none"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="adminDesignation" className="text-xs font-medium text-muted-foreground">
                Admin designation <span className="text-destructive">*</span>
              </Label>
              <Input
                id="adminDesignation"
                required
                value={adminDesignation}
                onChange={(e) => setAdminDesignation(e.target.value)}
                placeholder="e.g. TPO / HOD"
                className="h-11 rounded-md border-border bg-background text-sm shadow-none"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="websiteUrl" className="text-xs font-medium text-muted-foreground">
                Website URL <span className="text-destructive">*</span>
              </Label>
              <Input
                id="websiteUrl"
                type="url"
                required
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://www.campus.edu"
                className="h-11 rounded-md border-border bg-background text-sm shadow-none"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="campusAddress" className="text-xs font-medium text-muted-foreground">
                Campus address <span className="text-destructive">*</span>
              </Label>
              <Input
                id="campusAddress"
                required
                value={campusAddress}
                onChange={(e) => setCampusAddress(e.target.value)}
                placeholder="Street, city, state, PIN"
                className="h-11 rounded-md border-border bg-background text-sm shadow-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="aboutCampus" className="text-xs font-medium text-muted-foreground">
              About campus <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="aboutCampus"
              required
              value={aboutCampus}
              onChange={(e) => setAboutCampus(e.target.value)}
              placeholder="Brief summary - skills, interest, career goals"
              rows={4}
              className="min-h-[112px] rounded-md border-border bg-background text-sm shadow-none"
            />
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-border/60 pt-6 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-md sm:w-auto"
              onClick={() => {
                const next = mergeInitialCampusProfileForm();
                setCampusName(next.campusName);
                setCampusRank(next.campusRank);
                setAdminName(next.adminName);
                setAdminEmail(next.adminEmail);
                setAdminPhone(next.adminPhone);
                setAdminDept(next.adminDept);
                setAdminDesignation(next.adminDesignation);
                setWebsiteUrl(next.websiteUrl);
                setCampusAddress(next.campusAddress);
                setAboutCampus(next.aboutCampus);
                setPhotoPreview((prev) => {
                  if (prev) URL.revokeObjectURL(prev);
                  return "";
                });
                if (fileInputRef.current) fileInputRef.current.value = "";
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="h-11 rounded-md bg-gradient-to-r from-chart-2 to-sky-600 font-medium text-white shadow-md hover:opacity-95 sm:w-auto sm:min-w-[8rem]"
            >
              {isProfileComplete ? "Save changes" : "Save profile & unlock"}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}
