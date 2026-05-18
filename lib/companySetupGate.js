/** Tracks mandatory company onboarding steps (client-side demo). */

export const COMPANY_SETUP_KEY = "networkally_company_setup";
export const COMPANY_SETUP_EVENT = "networkally-company-setup";

export const SETUP_STEP_IDS = ["hiringNeeds", "campuses", "firstDrive"];

const EMPTY_SNAPSHOT = "0:0:0";

/** Stable string for useSyncExternalStore (must not return new object refs each call). */
export function readCompanySetupSnapshot() {
  if (typeof window === "undefined") return EMPTY_SNAPSHOT;
  try {
    const raw = localStorage.getItem(COMPANY_SETUP_KEY);
    if (!raw) return EMPTY_SNAPSHOT;
    const p = JSON.parse(raw);
    return `${p.hiringNeeds ? 1 : 0}:${p.campuses ? 1 : 0}:${p.firstDrive ? 1 : 0}`;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

export function parseCompanySetupSnapshot(snapshot) {
  const [h, c, d] = String(snapshot).split(":");
  return {
    hiringNeeds: h === "1",
    campuses: c === "1",
    firstDrive: d === "1",
  };
}

export function readCompanySetup() {
  return parseCompanySetupSnapshot(readCompanySetupSnapshot());
}

export function writeCompanySetupStep(stepId, value) {
  if (typeof window === "undefined" || !SETUP_STEP_IDS.includes(stepId)) return;
  const current = readCompanySetup();
  const next = { ...current, [stepId]: Boolean(value) };
  localStorage.setItem(COMPANY_SETUP_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(COMPANY_SETUP_EVENT));
}

export function subscribeCompanySetup(callback) {
  if (typeof window === "undefined") return () => {};
  const w = () => callback();
  window.addEventListener(COMPANY_SETUP_EVENT, w);
  window.addEventListener("storage", w);
  return () => {
    window.removeEventListener(COMPANY_SETUP_EVENT, w);
    window.removeEventListener("storage", w);
  };
}

export function isCompanySetupComplete(profileComplete) {
  const s = readCompanySetup();
  return profileComplete && s.hiringNeeds && s.campuses && s.firstDrive;
}
