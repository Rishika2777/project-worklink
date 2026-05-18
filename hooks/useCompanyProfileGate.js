import { useSyncExternalStore } from "react";
import {
  readCompanyProfileComplete,
  subscribeCompanyProfileGate,
} from "@/lib/companyProfileGate";

export function useCompanyProfileGate() {
  const isProfileComplete = useSyncExternalStore(
    subscribeCompanyProfileGate,
    readCompanyProfileComplete,
    () => false
  );
  return { isProfileComplete };
}
