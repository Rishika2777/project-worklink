import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Pencil, Mars, Venus, UserRound } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
  mergeInitialProfileForm,
  writeStudentProfileForm,
  writeStudentProfileComplete,
} from "@/lib/studentProfileGate";
import { useStudentProfileGate } from "@/hooks/useStudentProfileGate";

const UNSET = "__unset__";

const BATCH_OPTIONS = [
  { value: "2022", label: "2022" },
  { value: "2023", label: "2023" },
  { value: "2024", label: "2024" },
  { value: "2025", label: "2025" },
  { value: "2026", label: "2026" },
];

const DEGREE_OPTIONS = [
  { value: "btech", label: "B.Tech" },
  { value: "mtech", label: "M.Tech" },
  { value: "bsc", label: "B.Sc" },
  { value: "msc", label: "M.Sc" },
  { value: "mca", label: "MCA" },
  { value: "mba", label: "MBA" },
];

const genderOptions = [
  { value: "male", label: "Male", icon: Mars, borderClass: "border-primary/50 text-primary" },
  { value: "female", label: "Female", icon: Venus, borderClass: "border-purple-500/50 text-purple-400" },
  { value: "other", label: "Others", icon: UserRound, borderClass: "border-chart-4/60 text-chart-4" },
];

export function StudentProfilePage() {
  const navigate = useNavigate();
  const { isProfileComplete } = useStudentProfileGate();
  const fileInputRef = useRef(null);
  const photoInputId = useId();

  const initial = useMemo(() => mergeInitialProfileForm(), []);
  const [fullName, setFullName] = useState(initial.fullName);
  const [photoPreview, setPhotoPreview] = useState("");
  const [dob, setDob] = useState(initial.dob);
  const [mobile, setMobile] = useState(initial.mobile);
  const [gender, setGender] = useState(initial.gender);
  const [address, setAddress] = useState(initial.address);
  const [profileSummary, setProfileSummary] = useState(initial.profileSummary);
  const [batch, setBatch] = useState(initial.batch);
  const [degree, setDegree] = useState(initial.degree);
  const [skills, setSkills] = useState(initial.skills);
  const [submitError, setSubmitError] = useState("");

  function onPhotoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const max = 5 * 1024 * 1024;
    if (file.size > max) {
      setSubmitError("Photo must be 5MB or smaller (JPG or PNG).");
      e.target.value = "";
      return;
    }
    setSubmitError("");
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
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">My Profile</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isProfileComplete ? (
              <>Keep Your Details Up To Date - Used Across Placements And Assessments.</>
            ) : (
              <>
                Review the details below, then save to unlock Overview, Assessments, and the rest of your dashboard.
              </>
            )}
          </p>
        </div>

        {!isProfileComplete ? (
          <div
            role="status"
            className="mb-6 rounded-lg border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-sm text-foreground"
          >
            <span className="font-medium">Dashboard locked.</span>{" "}
            <span className="text-muted-foreground">
              Other sections stay disabled until you save this profile once (sample data is filled in for you - edit
              as needed).
            </span>
          </div>
        ) : null}

        <form
          className="space-y-8"
          onSubmit={(e) => {
            e.preventDefault();
            if (!batch || !degree) {
              setSubmitError("Please select batch and degree.");
              return;
            }
            setSubmitError("");
            const payload = {
              fullName: fullName.trim(),
              dob,
              mobile,
              gender,
              address: address.trim(),
              profileSummary: profileSummary.trim(),
              batch,
              degree,
              skills: skills.trim(),
            };
            const wasIncomplete = !isProfileComplete;
            writeStudentProfileForm(payload);
            writeStudentProfileComplete(true);
            if (wasIncomplete) navigate("/dashboard/student", { replace: true });
          }}
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="relative shrink-0">
              <div
                className="rounded-xl p-[3px] shadow-md"
                style={{
                  background:
                    "linear-gradient(135deg, #fbbf24, #fb923c, #f472b6, #a78bfa, #60a5fa)",
                }}
              >
                <div className="relative flex size-24 items-center justify-center overflow-hidden rounded-[10px] bg-card sm:size-28">
                  {photoPreview ? (
                    <img src={photoPreview} alt="" className="size-full object-cover" />
                  ) : (
                    <span className="text-lg font-bold tracking-wide text-muted-foreground sm:text-xl">YOU</span>
                  )}
                  <button
                    type="button"
                    className="absolute bottom-1 right-1 flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-md ring-2 ring-card transition hover:opacity-90"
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
                <Label htmlFor="fullName" className="text-xs font-medium text-muted-foreground">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="fullName"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="h-11 rounded-md border-border bg-background text-sm shadow-none"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor={photoInputId} className="text-xs font-medium text-muted-foreground">
                  Upload Photo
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
                  <span className="text-xs text-muted-foreground">JPG, PNG up to 5MB</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="dob" className="text-xs font-medium text-muted-foreground">
                Date of Birth <span className="text-destructive">*</span>
              </Label>
              <Input
                id="dob"
                type="date"
                required
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="h-11 rounded-md border-border bg-background text-sm shadow-none [color-scheme:light] dark:[color-scheme:dark]"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="mobile" className="text-xs font-medium text-muted-foreground">
                Mobile Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="mobile"
                type="tel"
                required
                inputMode="tel"
                autoComplete="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="98765 43212"
                className="h-11 rounded-md border-border bg-background text-sm shadow-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-medium text-muted-foreground">
              Gender <span className="text-destructive">*</span>
            </Label>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {genderOptions.map(({ value, label, icon: Icon, borderClass }) => {
                const selected = gender === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setGender(value)}
                    className={cn(
                      "flex min-h-11 min-w-[5.5rem] flex-1 items-center justify-center gap-2 rounded-md border-2 px-4 py-2.5 text-sm font-medium transition-all sm:min-w-0 sm:flex-initial sm:px-6",
                      selected
                        ? "border-transparent bg-gradient-to-r from-primary to-pink-500 text-white shadow-md"
                        : cn("border bg-card text-foreground hover:bg-secondary/50", borderClass)
                    )}
                  >
                    <Icon className={cn("size-4 shrink-0", selected && "text-white")} strokeWidth={2} />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="address" className="text-xs font-medium text-muted-foreground">
              Address <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="address"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House no., street, city, state, PIN"
              rows={3}
              className="min-h-[88px] rounded-md border-border bg-background text-sm shadow-none"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profileSummary" className="text-xs font-medium text-muted-foreground">
              Profile Summary
            </Label>
            <Textarea
              id="profileSummary"
              value={profileSummary}
              onChange={(e) => setProfileSummary(e.target.value)}
              placeholder="Brief summary - skills, interest, career goals"
              rows={4}
              className="min-h-[112px] rounded-md border-border bg-background text-sm shadow-none"
            />
          </div>

          <div className="border-t border-border/60 pt-8">
            <h2 className="mb-5 text-base font-bold text-foreground">Educational Info</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-muted-foreground">
                  Batch <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={batch || UNSET}
                  onValueChange={(v) => {
                    setSubmitError("");
                    setBatch(v === UNSET ? "" : v);
                  }}
                >
                  <SelectTrigger className="h-11 w-full rounded-md border-border bg-background text-sm shadow-none">
                    <SelectValue placeholder="Select your Batch" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={UNSET} className="text-muted-foreground">
                      Select your Batch
                    </SelectItem>
                    {BATCH_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-muted-foreground">
                  Degree <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={degree || UNSET}
                  onValueChange={(v) => {
                    setSubmitError("");
                    setDegree(v === UNSET ? "" : v);
                  }}
                >
                  <SelectTrigger className="h-11 w-full rounded-md border-border bg-background text-sm shadow-none">
                    <SelectValue placeholder="Select your Degree" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={UNSET} className="text-muted-foreground">
                      Select your Degree
                    </SelectItem>
                    {DEGREE_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-5 space-y-1.5">
              <Label htmlFor="skills" className="text-xs font-medium text-muted-foreground">
                Add Skills
              </Label>
              <Input
                id="skills"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="Skill (ex. Data Analyst)"
                className="h-11 rounded-md border-border bg-background text-sm shadow-none"
              />
            </div>
          </div>

          {submitError ? (
            <p className="text-sm text-destructive" role="alert">
              {submitError}
            </p>
          ) : null}

          <div className="flex flex-col-reverse gap-2 border-t border-border/60 pt-6 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-md sm:w-auto"
              onClick={() => {
                const next = mergeInitialProfileForm();
                setFullName(next.fullName);
                setDob(next.dob);
                setMobile(next.mobile);
                setGender(next.gender);
                setAddress(next.address);
                setProfileSummary(next.profileSummary);
                setBatch(next.batch);
                setDegree(next.degree);
                setSkills(next.skills);
                setSubmitError("");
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
              className="h-11 rounded-md bg-gradient-to-r from-primary to-pink-500 font-medium text-white shadow-md hover:opacity-95 sm:w-auto sm:min-w-[8rem]"
            >
              {isProfileComplete ? "Save changes" : "Save profile & unlock"}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}
