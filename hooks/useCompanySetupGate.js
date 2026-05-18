import { useMemo, useSyncExternalStore } from "react";
import {
  parseCompanySetupSnapshot,
  readCompanySetupSnapshot,
  subscribeCompanySetup,
} from "@/lib/companySetupGate";
import { useCompanyProfileGate } from "@/hooks/useCompanyProfileGate";

export function useCompanySetupGate() {
  const { isProfileComplete } = useCompanyProfileGate();
  const setupSnapshot = useSyncExternalStore(
    subscribeCompanySetup,
    readCompanySetupSnapshot,
    () => "0:0:0"
  );
  const setup = useMemo(() => parseCompanySetupSnapshot(setupSnapshot), [setupSnapshot]);

  const mandatoryDone = [
    isProfileComplete,
    setup.hiringNeeds,
    setup.campuses,
    setup.firstDrive,
  ].filter(Boolean).length;

  return {
    setup,
    isProfileComplete,
    mandatoryDone,
    mandatoryTotal: 4,
    isFullySetup: isProfileComplete && setup.hiringNeeds && setup.campuses && setup.firstDrive,
  };
}
