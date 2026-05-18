import * as React from "react";
import { Pencil, UserPlus } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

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

function Req() {
  return <span className="text-red-500">*</span>;
}

const fieldShell =
  "rounded-lg border border-white/10 bg-black/40 text-white placeholder:text-zinc-500 focus-visible:border-purple-400/40 focus-visible:ring-purple-500/25";

/**
 * @param {{ open: boolean; onOpenChange: (open: boolean) => void }} props
 */
export function AdminAddStudentDialog({ open, onOpenChange }) {
  const fileInputRef = React.useRef(null);
  const [photoPreview, setPhotoPreview] = React.useState(null);
  const [fullName, setFullName] = React.useState("");
  const [dob, setDob] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [gender, setGender] = React.useState("female");
  const [address, setAddress] = React.useState("");
  const [profileSummary, setProfileSummary] = React.useState("");
  const [batch, setBatch] = React.useState("");
  const [degree, setDegree] = React.useState("");
  const [skills, setSkills] = React.useState("");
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
    setFullName("");
    setDob("");
    setMobile("");
    setGender("female");
    setAddress("");
    setProfileSummary("");
    setBatch("");
    setDegree("");
    setSkills("");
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
    const url = URL.createObjectURL(file);
    setPhotoPreview(url);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!batch || !degree) {
      setSubmitError("Please select batch and degree.");
      return;
    }
    setSubmitError("");
    const payload = {
      fullName,
      dob,
      mobile,
      gender,
      address,
      profileSummary,
      batch,
      degree,
      skills,
      hasPhoto: Boolean(fileInputRef.current?.files?.[0]),
    };
    // Wire to API when backend exists
    console.info("[Admin] Add student", payload);
    onOpenChange(false);
  };

  const genderBtn = (value, label) => (
    <button
      key={value}
      type="button"
      onClick={() => setGender(value)}
      className={cn(
        "flex-1 rounded-lg border px-3 py-2 text-sm font-semibold transition-all",
        gender === value
          ? "border-transparent bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md shadow-purple-900/40"
          : "border-white/15 bg-black/35 text-zinc-300 hover:border-white/25 hover:bg-black/50"
      )}
    >
      {label}
    </button>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        overlayClassName="bg-black/80 backdrop-blur-sm"
        className="max-h-[min(92vh,960px)] w-full max-w-[calc(100%-1.25rem)] gap-0 overflow-hidden overflow-y-auto border border-white/10 bg-zinc-950 p-0 text-white shadow-[0_0_0_1px_rgba(168,85,247,0.25),0_0_60px_-8px_rgba(99,102,241,0.35),0_25px_80px_-20px_rgba(0,0,0,0.85)] sm:max-w-3xl sm:rounded-xl ring-2 ring-purple-500/40"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-purple-500 via-violet-500 to-blue-500"
          aria-hidden
        />
        <form onSubmit={handleSave} className="relative flex flex-col pt-1">
          <DialogHeader className="border-b border-white/10 bg-gradient-to-b from-purple-950/40 to-transparent px-6 pb-5 pt-6 text-left">
            <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-purple-200 shadow-sm shadow-purple-900/20">
              <UserPlus className="size-3.5 text-purple-300" aria-hidden />
              Add student
            </div>
            <DialogTitle className="text-2xl font-bold tracking-tight text-white">My Profile</DialogTitle>
            <p className="text-sm text-zinc-400">
              Keep Your Details Up To Date - Used Across Placements And Assessments.
            </p>
          </DialogHeader>

          <div className="space-y-8 px-6 py-6">
            <section className="space-y-5">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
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
                    className="absolute -bottom-1 -right-1 flex size-8 items-center justify-center rounded-full border border-white/15 bg-zinc-900 text-white shadow-lg hover:bg-zinc-800"
                    aria-label="Change photo"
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

                <div className="min-w-0 flex-1 space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="add-student-name" className="text-zinc-200">
                      Full Name <Req />
                    </Label>
                    <Input
                      id="add-student-name"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className={cn("h-10", fieldShell)}
                    />
                  </div>

                  <div className="space-y-2">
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
                  <Label htmlFor="add-student-dob" className="text-zinc-200">
                    Date of Birth <Req />
                  </Label>
                  <Input
                    id="add-student-dob"
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className={cn("h-10 [color-scheme:dark]", fieldShell)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-student-mobile" className="text-zinc-200">
                    Mobile Number <Req />
                  </Label>
                  <Input
                    id="add-student-mobile"
                    type="tel"
                    required
                    inputMode="numeric"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="98765 43212"
                    className={cn("h-10", fieldShell)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-sm font-medium text-zinc-200">
                  Gender <Req />
                </span>
                <div className="flex gap-2">
                  {genderBtn("male", "Male")}
                  {genderBtn("female", "Female")}
                  {genderBtn("other", "Others")}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="add-student-address" className="text-zinc-200">
                  Address <Req />
                </Label>
                <Textarea
                  id="add-student-address"
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House no., street, city, state, PIN"
                  className={cn("min-h-[88px] resize-y", fieldShell)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="add-student-summary" className="text-zinc-200">
                  Profile Summary
                </Label>
                <Textarea
                  id="add-student-summary"
                  rows={3}
                  value={profileSummary}
                  onChange={(e) => setProfileSummary(e.target.value)}
                  placeholder="Brief summary - skills, interest, career, goals"
                  className={cn("min-h-[88px] resize-y", fieldShell)}
                />
              </div>
            </section>

            <section className="space-y-5 border-t border-white/10 pt-6">
              <h3 className="text-lg font-bold text-white">Educational Info</h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-zinc-200">
                    Batch <Req />
                  </Label>
                  <Select
                    value={batch || UNSET}
                    onValueChange={(v) => {
                      setSubmitError("");
                      setBatch(v === UNSET ? "" : v);
                    }}
                  >
                    <SelectTrigger className={cn("h-10 w-full", fieldShell)}>
                      <SelectValue placeholder="Select your Batch" />
                    </SelectTrigger>
                    <SelectContent className="border-zinc-800 bg-zinc-950 text-white">
                      <SelectItem value={UNSET} className="text-zinc-500">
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
                <div className="space-y-2">
                  <Label className="text-zinc-200">
                    Degree <Req />
                  </Label>
                  <Select
                    value={degree || UNSET}
                    onValueChange={(v) => {
                      setSubmitError("");
                      setDegree(v === UNSET ? "" : v);
                    }}
                  >
                    <SelectTrigger className={cn("h-10 w-full", fieldShell)}>
                      <SelectValue placeholder="Select your Degree" />
                    </SelectTrigger>
                    <SelectContent className="border-zinc-800 bg-zinc-950 text-white">
                      <SelectItem value={UNSET} className="text-zinc-500">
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

              <div className="space-y-2">
                <Label htmlFor="add-student-skills" className="text-zinc-200">
                  Add Skills
                </Label>
                <Input
                  id="add-student-skills"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="Skill (ex. Data Analyst)"
                  className={cn("h-10", fieldShell)}
                />
              </div>
            </section>
          </div>

          {submitError ? (
            <p className="px-6 pb-2 text-sm text-red-400" role="alert">
              {submitError}
            </p>
          ) : null}

          <DialogFooter className="border-t border-white/10 bg-black/20 px-6 py-4 sm:justify-end">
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
