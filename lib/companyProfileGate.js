/** Client-side gate: company dashboard unlocks after profile is saved once. */

export const COMPANY_PROFILE_COMPLETE_KEY = "networkally_company_profile_complete";
export const COMPANY_PROFILE_DATA_KEY = "networkally_company_profile_data";
export const COMPANY_PROFILE_GATE_EVENT = "networkally-company-profile-gate";

export const DEFAULT_COMPANY_PROFILE = {
  companyName: "TechNova Systems Pvt. Ltd.",
  email: "hiring@technova.com",
  cin: "U72900KA2015PTC082341",
  contactName: "Priya Sharma",
  contactDesignation: "Head of Talent Acquisition",
  mobile: "9876543210",
  altMobile: "9123456789",
  companyType: "private_limited",
  industryType: "it",
  establishmentDate: "2015-06-15",
  branch: "south",
  totalOffices: "8",
  totalLocation: "Bengaluru, Hyderabad, Pune",
  reportingBranch: "South Zone — Bengaluru HQ",
  totalEmployees: "501-1000",
  turnover: "450",
  linkedinUrl: "https://linkedin.com/company/technova-systems",
};

export function readCompanyProfileComplete() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(COMPANY_PROFILE_COMPLETE_KEY) === "1";
}

export function writeCompanyProfileComplete(value) {
  if (typeof window === "undefined") return;
  localStorage.setItem(COMPANY_PROFILE_COMPLETE_KEY, value ? "1" : "0");
  window.dispatchEvent(new Event(COMPANY_PROFILE_GATE_EVENT));
}

export function readCompanyProfileForm() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(COMPANY_PROFILE_DATA_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    return p && typeof p === "object" ? p : null;
  } catch {
    return null;
  }
}

export function writeCompanyProfileForm(payload) {
  if (typeof window === "undefined") return;
  localStorage.setItem(COMPANY_PROFILE_DATA_KEY, JSON.stringify(payload));
}

export function mergeInitialCompanyProfileForm() {
  const saved = readCompanyProfileForm();
  return { ...DEFAULT_COMPANY_PROFILE, ...(saved || {}) };
}

export function subscribeCompanyProfileGate(callback) {
  if (typeof window === "undefined") return () => {};
  const w = () => callback();
  window.addEventListener(COMPANY_PROFILE_GATE_EVENT, w);
  window.addEventListener("storage", w);
  return () => {
    window.removeEventListener(COMPANY_PROFILE_GATE_EVENT, w);
    window.removeEventListener("storage", w);
  };
}
