import * as React from "react";
import { Pencil, School } from "lucide-react";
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

function Req() {
  return <span className="text-red-500">*</span>;
}

const fieldShell =
  "rounded-lg border border-white/10 bg-black/40 text-white placeholder:text-zinc-500 focus-visible:border-purple-400/40 focus-visible:ring-purple-500/25";

/**
 * @param {{ open: boolean; onOpenChange: (open: boolean) => void }} props
 */
export function AdminAddCampusDialog({ open, onOpenChange }) {
  const fileInputRef = React.useRef(null);
  const [photoPreview, setPhotoPreview] = React.useState(null);
  const [campusName, setCampusName] = React.useState("");
  const [campusRank, setCampusRank] = React.useState("");
  const [adminName, setAdminName] = React.useState("");
  const [adminEmail, setAdminEmail] = React.useState("");
  const [adminPhone, setAdminPhone] = React.useState("");
  const [adminDept, setAdminDept] = React.useState("");
  const [adminDesignation, setAdminDesignation] = React.useState("");
  const [websiteUrl, setWebsiteUrl] = React.useState("");
  const [campusAddress, setCampusAddress] = React.useState("");
  const [aboutCampus, setAboutCampus] = React.useState("");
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
    setCampusName("");
    setCampusRank("");
    setAdminName("");
    setAdminEmail("");
    setAdminPhone("");
    setAdminDept("");
    setAdminDesignation("");
    setWebsiteUrl("");
    setCampusAddress("");
    setAboutCampus("");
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
    setSubmitError("");
    const payload = {
      campusName,
      campusRank,
      adminName,
      adminEmail,
      adminPhone,
      adminDept,
      adminDesignation,
      websiteUrl,
      campusAddress,
      aboutCampus,
      hasPhoto: Boolean(fileInputRef.current?.files?.[0]),
    };
    console.info("[Admin] Add campus", payload);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        overlayClassName="bg-black/80 backdrop-blur-sm"
        className="max-h-[min(92vh,920px)] w-full max-w-[calc(100%-1.25rem)] gap-0 overflow-hidden overflow-y-auto border border-white/10 bg-zinc-950 p-0 text-white shadow-[0_0_0_1px_rgba(168,85,247,0.25),0_0_60px_-8px_rgba(99,102,241,0.35),0_25px_80px_-20px_rgba(0,0,0,0.85)] sm:max-w-3xl sm:rounded-xl ring-2 ring-purple-500/40"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-purple-500 via-violet-500 to-blue-500"
          aria-hidden
        />
        <form onSubmit={handleSubmit} className="relative flex flex-col pt-1">
          <DialogHeader className="border-b border-white/10 bg-gradient-to-b from-purple-950/40 to-transparent px-6 pb-5 pt-6 text-left">
            <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-purple-200 shadow-sm shadow-purple-900/20">
              <School className="size-3.5 text-purple-300" aria-hidden />
              Add campus
            </div>
            <DialogTitle className="text-2xl font-bold tracking-tight text-white">
              Campus Profile
            </DialogTitle>
            <p className="text-sm text-zinc-400">
              Keep Your Details Up To Date - Used Across Placements And Assessments.
            </p>
          </DialogHeader>

          <div className="space-y-6 px-6 py-6">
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
                  className="absolute -bottom-1 -right-1 flex size-8 items-center justify-center rounded-full border border-blue-400/40 bg-blue-600 text-white shadow-lg hover:bg-blue-500"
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

              <div className="grid min-w-0 flex-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="campus-name" className="text-zinc-200">
                    Campus Name <Req />
                  </Label>
                  <Input
                    id="campus-name"
                    required
                    value={campusName}
                    onChange={(e) => setCampusName(e.target.value)}
                    placeholder="Enter campus name"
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
                <Label htmlFor="campus-rank" className="text-zinc-200">
                  Campus Rank <Req />
                </Label>
                <Input
                  id="campus-rank"
                  required
                  value={campusRank}
                  onChange={(e) => setCampusRank(e.target.value)}
                  placeholder="e.g. NAAC A+ or NIRF rank"
                  className={cn("h-10", fieldShell)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="campus-admin-name" className="text-zinc-200">
                  Admin Name <Req />
                </Label>
                <Input
                  id="campus-admin-name"
                  required
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  placeholder="Enter admin full name"
                  className={cn("h-10", fieldShell)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="campus-admin-email" className="text-zinc-200">
                  Admin Email <Req />
                </Label>
                <Input
                  id="campus-admin-email"
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="admin@campus.edu"
                  className={cn("h-10", fieldShell)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="campus-admin-phone" className="text-zinc-200">
                  Admin Phone Number <Req />
                </Label>
                <Input
                  id="campus-admin-phone"
                  type="tel"
                  required
                  inputMode="tel"
                  value={adminPhone}
                  onChange={(e) => setAdminPhone(e.target.value)}
                  placeholder="98765 43212"
                  className={cn("h-10", fieldShell)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="campus-admin-dept" className="text-zinc-200">
                  Admin Dept <Req />
                </Label>
                <Input
                  id="campus-admin-dept"
                  required
                  value={adminDept}
                  onChange={(e) => setAdminDept(e.target.value)}
                  placeholder="e.g. Training & Placement"
                  className={cn("h-10", fieldShell)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="campus-admin-desig" className="text-zinc-200">
                  Admin Designation <Req />
                </Label>
                <Input
                  id="campus-admin-desig"
                  required
                  value={adminDesignation}
                  onChange={(e) => setAdminDesignation(e.target.value)}
                  placeholder="e.g. TPO / HOD"
                  className={cn("h-10", fieldShell)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="campus-website" className="text-zinc-200">
                  Website Url <Req />
                </Label>
                <Input
                  id="campus-website"
                  type="url"
                  required
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  placeholder="https://www.campus.edu"
                  className={cn("h-10", fieldShell)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="campus-address" className="text-zinc-200">
                  Campus Address <Req />
                </Label>
                <Input
                  id="campus-address"
                  required
                  value={campusAddress}
                  onChange={(e) => setCampusAddress(e.target.value)}
                  placeholder="Street, city, state, PIN"
                  className={cn("h-10", fieldShell)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="campus-about" className="text-zinc-200">
                About Campus <Req />
              </Label>
              <Textarea
                id="campus-about"
                required
                rows={4}
                value={aboutCampus}
                onChange={(e) => setAboutCampus(e.target.value)}
                placeholder="Brief summary - programs, placements, campus highlights"
                className={cn("min-h-[120px] resize-y", fieldShell)}
              />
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
