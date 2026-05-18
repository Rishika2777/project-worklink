import { useSyncExternalStore } from "react";
import { readStudentProfileComplete, subscribeStudentProfileGate } from "@/lib/studentProfileGate";

export function useStudentProfileGate() {
  const isProfileComplete = useSyncExternalStore(
    subscribeStudentProfileGate,
    readStudentProfileComplete,
    () => false
  );
  return { isProfileComplete };
}
