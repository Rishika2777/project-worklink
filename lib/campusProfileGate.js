/** Client-side gate: other campus dashboard areas unlock after profile is saved once. */

export const CAMPUS_PROFILE_COMPLETE_KEY = "networkally_campus_profile_complete";
export const CAMPUS_PROFILE_DATA_KEY = "networkally_campus_profile_data";
export const CAMPUS_PROFILE_GATE_EVENT = "networkally-campus-profile-gate";

/** Default form values (demo / first-time fill). */
export const DEFAULT_CAMPUS_PROFILE = {
  campusName: "Networkally Institute of Technology",
  campusRank: "NAAC A+",
  adminName: "Ananya Rao",
  adminEmail: "tpo@nit.networkally.edu",
  adminPhone: "9876543210",
  adminDept: "Training & Placement",
  adminDesignation: "Training & Placement Officer",
  websiteUrl: "https://www.nit.networkally.edu",
  campusAddress: "Tech Park Road, Bengaluru, Karnataka - 560001",
  aboutCampus:
    "Premier engineering campus focused on placements, industry partnerships, and AI-assisted student readiness.",
};

export function readCampusProfileComplete() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(CAMPUS_PROFILE_COMPLETE_KEY) === "1";
}

export function writeCampusProfileComplete(value) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CAMPUS_PROFILE_COMPLETE_KEY, value ? "1" : "0");
  window.dispatchEvent(new Event(CAMPUS_PROFILE_GATE_EVENT));
}

export function readCampusProfileForm() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CAMPUS_PROFILE_DATA_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    return p && typeof p === "object" ? p : null;
  } catch {
    return null;
  }
}

export function writeCampusProfileForm(payload) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CAMPUS_PROFILE_DATA_KEY, JSON.stringify(payload));
}

export function mergeInitialCampusProfileForm() {
  const saved = readCampusProfileForm();
  return { ...DEFAULT_CAMPUS_PROFILE, ...(saved || {}) };
}

export function subscribeCampusProfileGate(callback) {
  if (typeof window === "undefined") return () => {};
  const w = () => callback();
  window.addEventListener(CAMPUS_PROFILE_GATE_EVENT, w);
  window.addEventListener("storage", w);
  return () => {
    window.removeEventListener(CAMPUS_PROFILE_GATE_EVENT, w);
    window.removeEventListener("storage", w);
  };
}
