import { useSyncExternalStore } from "react";
import { readCampusProfileComplete, subscribeCampusProfileGate } from "@/lib/campusProfileGate";

export function useCampusProfileGate() {
  const isProfileComplete = useSyncExternalStore(
    subscribeCampusProfileGate,
    readCampusProfileComplete,
    () => false
  );
  return { isProfileComplete };
}
