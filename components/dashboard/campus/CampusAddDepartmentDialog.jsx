import * as React from "react";
import { Paperclip } from "lucide-react";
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
import { cn } from "@/lib/utils";

const fieldShell =
  "h-11 w-full rounded-full border border-purple-500/35 bg-black/35 text-foreground shadow-none placeholder:text-muted-foreground focus-visible:border-purple-500/60 focus-visible:ring-purple-500/20";

function Req() {
  return <span className="text-destructive">*</span>;
}

function FieldWrap({ label, htmlFor, required, children, className }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={htmlFor} className="text-sm font-medium text-zinc-300">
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
 * @param {{ open: boolean; onOpenChange: (open: boolean) => void; onAdded?: (dept: { name: string; email: string; phone: string; about: string }) => void }} props
 */
export function CampusAddDepartmentDialog({ open, onOpenChange, onAdded }) {
  const photoInputRef = React.useRef(null);
  const [departmentName, setDepartmentName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [photoFileName, setPhotoFileName] = React.useState("");
  const [about, setAbout] = React.useState("");
  const [submitError, setSubmitError] = React.useState("");

  React.useEffect(() => {
    if (!open) return;
    setSubmitError("");
  }, [open]);

  React.useEffect(() => {
    if (open) return;
    setDepartmentName("");
    setEmail("");
    setPhone("");
    setPhotoFileName("");
    setAbout("");
    setSubmitError("");
    if (photoInputRef.current) photoInputRef.current.value = "";
  }, [open]);

  const onPhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const max = 5 * 1024 * 1024;
    if (file.size > max) {
      setSubmitError("Photo must be 5MB or smaller (JPG or PNG).");
      e.target.value = "";
      return;
    }
    if (!file.type.startsWith("image/")) {
      setSubmitError("Please select an image file (JPG or PNG).");
      e.target.value = "";
      return;
    }
    setSubmitError("");
    setPhotoFileName(file.name);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError("");
    const payload = {
      name: departmentName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      about: about.trim(),
    };
    onAdded?.(payload);
    console.info("[Campus] Add department", { ...payload, photoFileName });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        overlayClassName="bg-black/80 backdrop-blur-sm"
        className="max-h-[min(90vh,640px)] w-full max-w-[calc(100%-1.5rem)] gap-0 overflow-hidden overflow-y-auto border border-white/10 bg-zinc-950 p-0 text-foreground shadow-[0_0_50px_-10px_rgba(56,189,248,0.3)] sm:max-w-xl sm:rounded-2xl"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500"
          aria-hidden
        />

        <form onSubmit={handleSubmit} className="relative flex flex-col pt-1">
          <DialogHeader className="border-b border-white/10 px-6 pb-5 pt-7 text-left">
            <DialogTitle className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              Add Department
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-5 px-6 py-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <FieldWrap label="Department Name" htmlFor="dept-name" required>
                <Input
                  id="dept-name"
                  required
                  value={departmentName}
                  onChange={(e) => setDepartmentName(e.target.value)}
                  placeholder="Enter department name"
                  className={fieldShell}
                />
              </FieldWrap>
              <FieldWrap label="Email" htmlFor="dept-email" required>
                <Input
                  id="dept-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className={fieldShell}
                />
              </FieldWrap>
              <FieldWrap label="Phone" htmlFor="dept-phone" required>
                <Input
                  id="dept-phone"
                  type="tel"
                  required
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 9876543210"
                  className={fieldShell}
                />
              </FieldWrap>
              <FieldWrap label="Upload Photo" htmlFor="dept-photo">
                <div className="relative">
                  <Input
                    id="dept-photo"
                    readOnly
                    value={photoFileName}
                    placeholder="Select photo file"
                    className={cn(fieldShell, "cursor-pointer pr-12")}
                    onClick={() => photoInputRef.current?.click()}
                  />
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className="absolute right-1.5 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-purple-400/80 transition hover:bg-purple-500/15 hover:text-purple-400"
                    aria-label="Attach photo"
                  >
                    <Paperclip className="size-4" />
                  </button>
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/jpg"
                    className="sr-only"
                    onChange={onPhotoChange}
                  />
                </div>
              </FieldWrap>
            </div>

            <FieldWrap label="About the Department" htmlFor="dept-about">
              <Textarea
                id="dept-about"
                rows={4}
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                placeholder="Enter department description"
                className={cn(
                  "min-h-[120px] resize-y rounded-2xl border border-purple-500/35 bg-black/35 shadow-none placeholder:text-muted-foreground focus-visible:border-purple-500/60 focus-visible:ring-purple-500/20"
                )}
              />
            </FieldWrap>
          </div>

          {submitError ? (
            <p className="px-6 pb-1 text-sm text-destructive" role="alert">
              {submitError}
            </p>
          ) : null}

          <DialogFooter className="gap-3 border-t border-white/10 bg-black/25 px-6 py-5 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-full border-white/15 bg-zinc-900 px-6 text-foreground hover:bg-zinc-800"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="h-11 rounded-full bg-chart-2 px-8 font-semibold text-white shadow-md shadow-purple-500/25 hover:bg-purple-500/90"
            >
              Add Department
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
