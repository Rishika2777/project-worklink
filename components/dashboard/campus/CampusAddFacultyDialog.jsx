import * as React from "react";
import { Plus, Pencil, Trash2, ImagePlus } from "lucide-react";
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

const DESIGNATION_OPTIONS = [
  { value: "professor", label: "Professor" },
  { value: "associate", label: "Associate Professor" },
  { value: "assistant", label: "Assistant Professor" },
  { value: "lecturer", label: "Lecturer" },
  { value: "visiting", label: "Visiting Faculty" },
];

const DEPARTMENT_OPTIONS = [
  { value: "cse", label: "CSE" },
  { value: "ece", label: "ECE" },
  { value: "me", label: "Mechanical" },
  { value: "it", label: "IT" },
  { value: "civil", label: "Civil" },
  { value: "mba", label: "MBA" },
  { value: "humanities", label: "Humanities" },
];

const SPECIALIZATION_OPTIONS = [
  { value: "dsa", label: "Data Structures & Algorithms" },
  { value: "ml", label: "Machine Learning" },
  { value: "networks", label: "Computer Networks" },
  { value: "dbms", label: "DBMS" },
  { value: "aptitude", label: "Aptitude & soft skills" },
  { value: "placement", label: "Placement training" },
];

const EXPERIENCE_OPTIONS = [
  { value: "0-2", label: "0 – 2 years" },
  { value: "3-5", label: "3 – 5 years" },
  { value: "6-10", label: "6 – 10 years" },
  { value: "10+", label: "10+ years" },
];

const fieldShell =
  "h-10 w-full rounded-lg border border-white/10 bg-black/35 text-foreground shadow-none placeholder:text-muted-foreground focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20";

function Req() {
  return <span className="text-destructive">*</span>;
}

function SectionTitle({ children }) {
  return (
    <h3 className="border-b border-purple-500/20 pb-2 text-xs font-bold uppercase tracking-[0.14em] text-purple-400">
      {children}
    </h3>
  );
}

function createProfBlock() {
  return {
    id: `prof-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    designation: "",
    department: "",
    specialization: "",
    yearsExperience: "",
    qualifications: "",
    certificatePreview: null,
    certificateFileName: "",
  };
}

function revokeProfBlocks(blocks) {
  blocks.forEach((b) => {
    if (b.certificatePreview?.startsWith("blob:")) URL.revokeObjectURL(b.certificatePreview);
  });
}

function FieldWrap({ label, htmlFor, required, children, className }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={htmlFor} className="text-xs font-medium text-zinc-300">
        {label}
        {required ? (
          <>
            {" "}
            <Req />
          </>
        ) : null}
      </Label>
      {children}
    </div>
  );
}

/**
 * @param {{ open: boolean; onOpenChange: (open: boolean) => void }} props
 */
export function CampusAddFacultyDialog({ open, onOpenChange }) {
  const fileInputRef = React.useRef(null);
  const [photoPreview, setPhotoPreview] = React.useState(null);
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [dob, setDob] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [staffId, setStaffId] = React.useState("");
  const [profBlocks, setProfBlocks] = React.useState(() => [createProfBlock()]);
  const [submitError, setSubmitError] = React.useState("");

  const updateProfBlock = React.useCallback((id, patch) => {
    setProfBlocks((blocks) => blocks.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  }, []);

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
    setEmail("");
    setDob("");
    setMobile("");
    setStaffId("");
    setProfBlocks((prev) => {
      revokeProfBlocks(prev);
      return [createProfBlock()];
    });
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
    const invalid = profBlocks.some(
      (b) => !b.designation || !b.department || !b.specialization || !b.yearsExperience
    );
    if (invalid) {
      setSubmitError(
        "Each professional block needs designation, department, specialization, and years of experience."
      );
      return;
    }
    setSubmitError("");
    const payload = {
      fullName,
      email,
      dob,
      mobile,
      staffId,
      professionalBlocks: profBlocks.map((b) => ({
        designation: b.designation,
        department: b.department,
        specialization: b.specialization,
        yearsExperience: b.yearsExperience,
        qualifications: b.qualifications,
        certificateFileName: b.certificateFileName,
      })),
      hasPhoto: Boolean(fileInputRef.current?.files?.[0]),
    };
    console.info("[Campus] Add faculty", payload);
    onOpenChange(false);
  };

  const onCertificateImage = (blockId, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setSubmitError("Certificate must be an image (JPG or PNG).");
      e.target.value = "";
      return;
    }
    const max = 5 * 1024 * 1024;
    if (file.size > max) {
      setSubmitError("Certificate image must be 5MB or smaller.");
      e.target.value = "";
      return;
    }
    setSubmitError("");
    const block = profBlocks.find((b) => b.id === blockId);
    if (block?.certificatePreview?.startsWith("blob:")) URL.revokeObjectURL(block.certificatePreview);
    updateProfBlock(blockId, {
      certificatePreview: URL.createObjectURL(file),
      certificateFileName: file.name,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        overlayClassName="bg-black/80 backdrop-blur-sm"
        className="max-h-[min(92vh,920px)] w-full max-w-[calc(100%-1.25rem)] gap-0 overflow-hidden overflow-y-auto border border-white/10 bg-zinc-950 p-0 text-foreground shadow-[0_0_60px_-12px_rgba(56,189,248,0.25)] sm:max-w-4xl sm:rounded-xl"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500"
          aria-hidden
        />

        <form onSubmit={handleSubmit} className="relative flex flex-col pt-1">
          <DialogHeader className="border-b border-white/10 bg-gradient-to-b from-chart-2/10 to-transparent px-6 pb-4 pt-6">
            <DialogTitle className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl">
              Add Faculty Form
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-8 px-5 py-6 sm:px-8">
            <section className="space-y-5">
              <SectionTitle>Basic information</SectionTitle>

              <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                <div className="flex shrink-0 flex-col items-center gap-3 sm:flex-row lg:w-[11rem] lg:flex-col lg:items-center">
                  <div className="relative">
                    <div className="flex size-24 items-center justify-center overflow-hidden rounded-xl border-2 border-purple-500/50 bg-black/50 ring-1 ring-white/10 sm:size-28">
                      {photoPreview ? (
                        <img src={photoPreview} alt="" className="size-full object-cover" />
                      ) : (
                        <span className="text-sm font-bold text-muted-foreground">YOU</span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute -bottom-1 -right-1 flex size-8 items-center justify-center rounded-full border border-purple-500/40 bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg hover:bg-purple-500/90"
                      aria-label="Upload photo"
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
                  <div className="flex flex-col items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-9 border-white/15 bg-black/40 text-foreground hover:border-purple-500/40 hover:bg-purple-500/10"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Choose file
                    </Button>
                    <span className="text-center text-[11px] leading-snug text-muted-foreground">
                      JPG, PNG up to 5MB
                    </span>
                  </div>
                </div>

                <div className="grid min-w-0 flex-1 gap-4 sm:grid-cols-2">
                  <FieldWrap label="Full Name" htmlFor="faculty-name" required className="sm:col-span-2">
                    <Input
                      id="faculty-name"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter full name"
                      className={fieldShell}
                    />
                  </FieldWrap>
                  <FieldWrap label="Email" htmlFor="faculty-email" required>
                    <Input
                      id="faculty-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@campus.edu"
                      className={fieldShell}
                    />
                  </FieldWrap>
                  <FieldWrap label="Date of Birth" htmlFor="faculty-dob" required>
                    <Input
                      id="faculty-dob"
                      type="date"
                      required
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className={cn(fieldShell, "[color-scheme:dark]")}
                    />
                  </FieldWrap>
                  <FieldWrap label="Mobile number" htmlFor="faculty-mobile">
                    <Input
                      id="faculty-mobile"
                      type="tel"
                      inputMode="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="98765 43210"
                      className={fieldShell}
                    />
                  </FieldWrap>
                  <FieldWrap label="Staff / employee ID" htmlFor="faculty-staff-id">
                    <Input
                      id="faculty-staff-id"
                      value={staffId}
                      onChange={(e) => setStaffId(e.target.value)}
                      placeholder="e.g. EMP-1024"
                      className={fieldShell}
                    />
                  </FieldWrap>
                </div>
              </div>
            </section>

            <section className="space-y-5 border-t border-white/10 pt-8">
              <SectionTitle>Professional information</SectionTitle>

              <div className="space-y-4">
                {profBlocks.map((block, blockIndex) => {
                  const blockSel = (field) => ({
                    value: block[field] || UNSET,
                    onValueChange: (v) => {
                      setSubmitError("");
                      updateProfBlock(block.id, { [field]: v === UNSET ? "" : v });
                    },
                  });

                  return (
                    <div
                      key={block.id}
                      className="space-y-4 rounded-xl border border-white/10 bg-black/25 p-4 sm:p-5"
                    >
                      {profBlocks.length > 1 ? (
                        <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-3">
                          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            Block {blockIndex + 1}
                          </span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-8 text-destructive hover:bg-destructive/15 hover:text-destructive"
                            onClick={() => {
                              setProfBlocks((prev) => {
                                const target = prev.find((b) => b.id === block.id);
                                if (target?.certificatePreview?.startsWith("blob:")) {
                                  URL.revokeObjectURL(target.certificatePreview);
                                }
                                return prev.filter((b) => b.id !== block.id);
                              });
                            }}
                          >
                            <Trash2 className="mr-1 size-3.5" />
                            Remove
                          </Button>
                        </div>
                      ) : null}

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <FieldWrap label="Designation">
                          <Select {...blockSel("designation")}>
                    <SelectTrigger className={fieldShell}>
                      <SelectValue placeholder="Select designation" />
                    </SelectTrigger>
                    <SelectContent className="border-border bg-popover">
                      <SelectItem value={UNSET} className="text-muted-foreground">
                        Select designation
                      </SelectItem>
                      {DESIGNATION_OPTIONS.map((o) => (
                        <SelectItem key={o.value} value={o.value}>
                          {o.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FieldWrap>
                        <FieldWrap label="Department">
                          <Select {...blockSel("department")}>
                    <SelectTrigger className={fieldShell}>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent className="border-border bg-popover">
                      <SelectItem value={UNSET} className="text-muted-foreground">
                        Select department
                      </SelectItem>
                      {DEPARTMENT_OPTIONS.map((o) => (
                        <SelectItem key={o.value} value={o.value}>
                          {o.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FieldWrap>
                        <FieldWrap label="Specialization" className="sm:col-span-2 lg:col-span-1">
                          <Select {...blockSel("specialization")}>
                    <SelectTrigger className={fieldShell}>
                      <SelectValue placeholder="Select specialization" />
                    </SelectTrigger>
                    <SelectContent className="border-border bg-popover">
                      <SelectItem value={UNSET} className="text-muted-foreground">
                        Select specialization
                      </SelectItem>
                      {SPECIALIZATION_OPTIONS.map((o) => (
                        <SelectItem key={o.value} value={o.value}>
                          {o.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FieldWrap>
                        <FieldWrap label="Years of experience">
                          <Select {...blockSel("yearsExperience")}>
                    <SelectTrigger className={fieldShell}>
                      <SelectValue placeholder="Select years" />
                    </SelectTrigger>
                    <SelectContent className="border-border bg-popover">
                      <SelectItem value={UNSET} className="text-muted-foreground">
                        Select years
                      </SelectItem>
                      {EXPERIENCE_OPTIONS.map((o) => (
                        <SelectItem key={o.value} value={o.value}>
                          {o.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FieldWrap>
                <FieldWrap label="Qualifications" className="sm:col-span-2 lg:col-span-2">
                  <Input
                    value={block.qualifications}
                    onChange={(e) =>
                      updateProfBlock(block.id, { qualifications: e.target.value })
                    }
                    placeholder="e.g. Ph.D. Computer Science, M.Tech"
                    className={fieldShell}
                  />
                </FieldWrap>
              </div>

                      <FieldWrap label="Certificate (image upload)">
                        <div className="flex flex-col gap-3 rounded-lg border border-dashed border-purple-500/30 bg-black/30 p-4 sm:flex-row sm:items-center">
                          <div className="relative mx-auto flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-purple-500/40 bg-black/50 sm:mx-0">
                            {block.certificatePreview ? (
                              <img src={block.certificatePreview} alt="" className="size-full object-cover" />
                            ) : (
                              <ImagePlus className="size-8 text-purple-400/50" />
                            )}
                          </div>
                          <div className="flex min-w-0 flex-1 flex-col gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="w-fit border-white/15 bg-black/40 hover:border-purple-500/40 hover:bg-purple-500/10"
                              onClick={() => document.getElementById(`cert-${block.id}`)?.click()}
                            >
                              Upload certificate image
                            </Button>
                            <span className="text-[11px] text-muted-foreground">JPG or PNG, up to 5MB</span>
                            {block.certificateFileName ? (
                              <span className="truncate text-xs text-purple-400" title={block.certificateFileName}>
                                {block.certificateFileName}
                              </span>
                            ) : null}
                            <input
                              id={`cert-${block.id}`}
                              type="file"
                              accept="image/jpeg,image/png,image/jpg"
                              className="sr-only"
                              onChange={(e) => onCertificateImage(block.id, e)}
                            />
                          </div>
                        </div>
                      </FieldWrap>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setProfBlocks((prev) => [...prev, createProfBlock()])}
                  className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm font-semibold text-purple-400 transition hover:border-purple-500/50 hover:bg-purple-500/20"
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-sm shadow-purple-500/30">
                    <Plus className="size-3.5" strokeWidth={2.5} />
                  </span>
                  Add
                </button>
              </div>
            </section>
          </div>

          {submitError ? (
            <p className="px-6 pb-1 text-sm text-destructive" role="alert">
              {submitError}
            </p>
          ) : null}

          <DialogFooter className="gap-3 border-t border-white/10 bg-black/30 px-5 py-4 sm:justify-between sm:px-8">
            <Button
              type="button"
              variant="outline"
              className="h-10 min-w-[7rem] rounded-full border-white/15 bg-zinc-900 text-foreground hover:bg-zinc-800"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="h-10 min-w-[9rem] rounded-full bg-chart-2 px-8 font-semibold text-white shadow-md shadow-purple-500/25 hover:bg-purple-500/90"
            >
              Save changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
