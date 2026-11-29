"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { apiFetch, readToken } from "@/lib/auth/client";
import type { PublicCatalog } from "@/lib/content/types";
import { readIntakeRole } from "@/lib/plan/intake-role";
import { buildRoleCurriculum } from "@/lib/plan/role-curriculum";
import { defaultLearnerGoalId, rolesUnlockedByCertificate, type RoleGoalSource } from "@/lib/plan/role-goals";

/** The learner's intake target role id, defaulting the same way the Plan Goal list does. */
export function useIntakeGoalId(): string {
  return useSyncExternalStore(
    () => () => undefined,
    () => defaultLearnerGoalId(readIntakeRole()),
    () => "pega-bsa",
  );
}

/** Role ids whose month 2 plan the learner has unlocked with a month 1 certificate. */
export function useUnlockedRoleIds(): string[] {
  const [unlocked, setUnlocked] = useState<string[]>([]);
  useEffect(() => {
    if (!readToken()) return;
    let cancelled = false;
    apiFetch("/v1/me/dashboard")
      .then(async (response) => {
        if (!response.ok || cancelled) return;
        const body = (await response.json()) as { certificate?: { title?: string } | null };
        if (!cancelled) setUnlocked(rolesUnlockedByCertificate(body.certificate?.title));
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);
  return unlocked;
}

export function useRoleCurriculum(catalog: PublicCatalog, roleSources: RoleGoalSource[]) {
  const learnerRoleId = useIntakeGoalId();
  const unlockedRoleIds = useUnlockedRoleIds();
  const curriculum = useMemo(
    () => buildRoleCurriculum({ catalog, roleSources, unlockedRoleIds, learnerRoleId }),
    [catalog, roleSources, unlockedRoleIds, learnerRoleId],
  );
  return { curriculum, learnerRoleId };
}
