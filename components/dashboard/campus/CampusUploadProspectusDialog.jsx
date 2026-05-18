import * as React from "react";
import { ChevronDown, Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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

const CAMPUS_OPTIONS = [
  { value: "main", label: "Main campus" },
  { value: "north", label: "North campus" },
  { value: "south", label: "South campus" },
  { value: "city", label: "City center campus" },
];

const COURSE_OPTIONS = [
  { value: "btech-cse", label: "B.Tech — CSE" },
  { value: "btech-ece", label: "B.Tech — ECE" },
  { value: "btech-me", label: "B.Tech — Mechanical" },
  { value: "mba", label: "MBA" },
  { value: "mtech", label: "M.Tech" },
  { value: "bsc", label: "B.Sc" },
];

const fieldShell =
  "h-11 w-full rounded-full border border-purple-500/35 bg-black/35 text-foreground shadow-none focus-visible:border-purple-500/60 focus-visible:ring-purple-500/20";

/**
 * @param {{ open: boolean; onOpenChange: (open: boolean) => void }} props
 */
export function CampusUploadProspectusDialog({ open, onOpenChange }) {
  const campusFileRef = React.useRef(null);
  const courseFileRef = React.useRef(null);
  const [campus, setCampus] = React.useState("");
  const [course, setCourse] = React.useState("");
  const [campusFileName, setCampusFileName] = React.useState("");
  const [courseFileName, setCourseFileName] = React.useState("");
  const [submitError, setSubmitError] = React.useState("");

  React.useEffect(() => {
    if (!open) return;
    setSubmitError("");
  }, [open]);

  React.useEffect(() => {
    if (open) return;
    setCampus("");
    setCourse("");
    setCampusFileName("");
    setCourseFileName("");
    setSubmitError("");
    if (campusFileRef.current) campusFileRef.current.value = "";
    if (courseFileRef.current) courseFileRef.current.value = "";
  }, [open]);

  const onFilePick = (e, setName) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const max = 25 * 1024 * 1024;
    if (file.size > max) {
      setSubmitError("Each file must be 25MB or smaller.");
      e.target.value = "";
      return;
    }
    setSubmitError("");
    setName(file.name);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!campus || !course) {
      setSubmitError("Please select campus and course.");
      return;
    }
    if (!campusFileName && !courseFileName) {
      setSubmitError("Attach at least one prospectus file (campus or course).");
      return;
    }
    setSubmitError("");
    console.info("[Campus] Upload prospectus", {
      campus,
      course,
      campusFile: campusFileName,
      courseFile: courseFileName,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        overlayClassName="bg-black/80 backdrop-blur-sm"
        className="max-h-[min(90vh,560px)] w-full max-w-[calc(100%-1.5rem)] gap-0 overflow-hidden border border-white/10 bg-zinc-950 p-0 text-foreground shadow-[0_0_50px_-10px_rgba(56,189,248,0.3)] sm:max-w-lg sm:rounded-2xl"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500"
          aria-hidden
        />

        <form onSubmit={handleSubmit} className="relative flex flex-col pt-1">
          <DialogHeader className="border-b border-white/10 px-6 pb-5 pt-7 text-center">
            <DialogTitle className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              Upload Prospectus
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 px-6 py-8">
            <AttachSelectField
              label="Campus"
              value={campus}
              onValueChange={(v) => {
                setSubmitError("");
                setCampus(v === UNSET ? "" : v);
              }}
              options={CAMPUS_OPTIONS}
              placeholder="Select campus"
              fileName={campusFileName}
              fileRef={campusFileRef}
              onFileChange={(e) => onFilePick(e, setCampusFileName)}
              accept=".pdf,.doc,.docx,image/*"
            />
            <AttachSelectField
              label="Course"
              value={course}
              onValueChange={(v) => {
                setSubmitError("");
                setCourse(v === UNSET ? "" : v);
              }}
              options={COURSE_OPTIONS}
              placeholder="Select course"
              fileName={courseFileName}
              fileRef={courseFileRef}
              onFileChange={(e) => onFilePick(e, setCourseFileName)}
              accept=".pdf,.doc,.docx,image/*"
              showExternalClip
            />
          </div>

          {submitError ? (
            <p className="px-6 pb-2 text-center text-sm text-destructive" role="alert">
              {submitError}
            </p>
          ) : null}

          <DialogFooter className="flex-col gap-0 border-t border-white/10 bg-black/25 px-6 py-6 sm:justify-center">
            <Button
              type="submit"
              className="mx-auto h-11 min-w-[10rem] rounded-full bg-chart-2 px-10 font-semibold text-white shadow-md shadow-purple-500/30 hover:bg-purple-500/90"
            >
              Submit
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function AttachSelectField({
  label,
  value,
  onValueChange,
  options,
  placeholder,
  fileName,
  fileRef,
  onFileChange,
  accept,
  showExternalClip,
}) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-bold text-foreground">{label}</Label>
      <div className="flex items-center gap-2">
        <div className="relative min-w-0 flex-1">
          <Select value={value || UNSET} onValueChange={onValueChange}>
            <SelectTrigger
              className={cn(
                fieldShell,
                "pr-12 [&>svg]:hidden"
              )}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent className="border-border bg-popover">
              <SelectItem value={UNSET} className="text-muted-foreground">
                {placeholder}
              </SelectItem>
              {options.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <ChevronDown
            className="pointer-events-none absolute right-10 top-1/2 size-4 -translate-y-1/2 text-purple-400/70"
            aria-hidden
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-purple-400/80 transition hover:bg-purple-500/15 hover:text-purple-400"
            aria-label={`Attach file for ${label}`}
            title={fileName || "Attach file"}
          >
            <Paperclip className="size-4" />
          </button>
          <input ref={fileRef} type="file" accept={accept} className="sr-only" onChange={onFileChange} />
        </div>
        {showExternalClip ? (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex size-10 shrink-0 items-center justify-center rounded-full text-purple-400/80 transition hover:bg-purple-500/10 hover:text-purple-400"
            aria-label={`Attach file for ${label}`}
          >
            <Paperclip className="size-5" />
          </button>
        ) : null}
      </div>
      {fileName ? (
        <p className="truncate pl-1 text-xs text-purple-400/90" title={fileName}>
          Attached: {fileName}
        </p>
      ) : null}
    </div>
  );
}

