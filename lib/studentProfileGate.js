/** Client-side gate: other student dashboard areas unlock after profile is saved once. */

export const STUDENT_PROFILE_COMPLETE_KEY = "networkally_student_profile_complete";
export const STUDENT_PROFILE_DATA_KEY = "networkally_student_profile_data";
export const STUDENT_PROFILE_GATE_EVENT = "networkally-student-profile-gate";

/** Default form values shipped from the frontend (demo / first-time fill). */
export const DEFAULT_STUDENT_PROFILE = {
  fullName: "Riya Sharma",
  dob: "2001-05-22",
  mobile: "9876543210",
  gender: "female",
  address:
    "Flat 402, Green Valley Apartments, Andheri West, Mumbai, Maharashtra - 400058",
  profileSummary:
    "B.Tech CSE student focused on full-stack development and cloud. Preparing for campus placements and SDE internships in product-led companies.",
  batch: "2025",
  degree: "btech",
  skills: "Data Analyst, Python",
};

export function readStudentProfileComplete() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STUDENT_PROFILE_COMPLETE_KEY) === "1";
}

export function writeStudentProfileComplete(value) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STUDENT_PROFILE_COMPLETE_KEY, value ? "1" : "0");
  window.dispatchEvent(new Event(STUDENT_PROFILE_GATE_EVENT));
}

export function readStudentProfileForm() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STUDENT_PROFILE_DATA_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    return p && typeof p === "object" ? p : null;
  } catch {
    return null;
  }
}

export function writeStudentProfileForm(payload) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STUDENT_PROFILE_DATA_KEY, JSON.stringify(payload));
}

export function mergeInitialProfileForm() {
  const saved = readStudentProfileForm();
  const merged = { ...DEFAULT_STUDENT_PROFILE, ...(saved || {}) };
  if (saved?.about != null && saved.profileSummary == null) {
    merged.profileSummary = saved.about;
  }
  return merged;
}

export function subscribeStudentProfileGate(callback) {
  if (typeof window === "undefined") return () => {};
  const w = () => callback();
  window.addEventListener(STUDENT_PROFILE_GATE_EVENT, w);
  window.addEventListener("storage", w);
  return () => {
    window.removeEventListener(STUDENT_PROFILE_GATE_EVENT, w);
    window.removeEventListener("storage", w);
  };
}
