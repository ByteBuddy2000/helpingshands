"use client";

import { ReactNode, useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { AD_CAMPAIGNS } from "../../lib/ad-campaigns";
import {
  findNextEligibleCampaign,
  isExternalHref,
  isCampaignEligible,
  readAdPopupSession,
} from "../../lib/ad-popup-utils";
import { AdvertisementCampaign } from "../../types/ad-popup";
import { AdPopup } from "./AdPopup";
import { useAdPopupStore } from "@/store/useAdPopupStore";

interface AdPopupProviderProps {
  children: ReactNode;
  campaigns?: AdvertisementCampaign[];
  /** Optional delay scale for testing (default 1 = real 6s/20s/30s timings). */
  delayScale?: number;
  /** Optional runtime clock override for testing campaign validity dates. */
  getNow?: () => Date;
}

export function AdPopupProvider({
  children,
  campaigns = AD_CAMPAIGNS,
  delayScale = 1,
  getNow,
}: AdPopupProviderProps) {
  const router = useRouter();
  const activeCampaign = useAdPopupStore((s) => s.activeCampaign);
  const currentIndex = useAdPopupStore((s) => s.currentIndex);
  const isOpen = useAdPopupStore((s) => s.isOpen);
  const isSequenceCompleted = useAdPopupStore((s) => s.isSequenceCompleted);
  const dismissedIds = useAdPopupStore((s) => s.dismissedIds);
  const completedIds = useAdPopupStore((s) => s.completedIds);
  const hydrated = useAdPopupStore((s) => s.hydrated);
  const initializeQueue = useAdPopupStore((s) => s.initializeQueue);
  const dismissActiveCampaign = useAdPopupStore((s) => s.dismissActiveCampaign);
  const completeActiveCampaignAction = useAdPopupStore(
    (s) => s.completeActiveCampaignAction
  );
  const markSequenceCompleted = useAdPopupStore((s) => s.markSequenceCompleted);

  const timerRef = useRef<number | null>(null);
  const scheduledKeyRef = useRef<string | null>(null);

  const resolveNow = useCallback(
    () => (getNow ? getNow() : new Date()),
    [getNow]
  );

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    scheduledKeyRef.current = null;
  }, []);

  // Hydrate persisted browser tab session state strictly on the client
  useEffect(() => {
    const persisted = readAdPopupSession();
    initializeQueue(campaigns, persisted);

    return () => {
      clearPendingTimer();
    };
  }, [campaigns, initializeQueue, clearPendingTimer]);

  // Single sequential scheduler: runs only when no popup is currently open
  useEffect(() => {
    if (!hydrated) return;

    if (isOpen || activeCampaign !== null) {
      clearPendingTimer();
      return;
    }

    if (isSequenceCompleted) {
      clearPendingTimer();
      return;
    }

    const now = resolveNow();
    const nextMatch = findNextEligibleCampaign(
      campaigns,
      currentIndex,
      dismissedIds,
      completedIds,
      now
    );

    if (!nextMatch) {
      clearPendingTimer();
      markSequenceCompleted();
      return;
    }

    const { campaign: nextCampaign, index: targetIndex } = nextMatch;
    const rawDelay = Math.max(0, nextCampaign.delayBeforeShow ?? 0);
    const effectiveDelay = Math.round(rawDelay * delayScale);
    const scheduleKey = `${nextCampaign.id}:${targetIndex}:${effectiveDelay}`;

    if (scheduledKeyRef.current === scheduleKey && timerRef.current !== null) {
      return;
    }

    clearPendingTimer();
    scheduledKeyRef.current = scheduleKey;

    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      scheduledKeyRef.current = null;

      const latest = useAdPopupStore.getState();
      if (latest.isOpen || latest.activeCampaign || latest.isSequenceCompleted) {
        return;
      }

      const checkTime = resolveNow();
      if (
        !isCampaignEligible(
          nextCampaign,
          latest.dismissedIds,
          latest.completedIds,
          checkTime
        )
      ) {
        latest.advanceToIndex(targetIndex + 1);
        return;
      }

      latest.openCampaign(nextCampaign, targetIndex);
    }, effectiveDelay);

    return () => {
      clearPendingTimer();
    };
  }, [
    hydrated,
    isOpen,
    activeCampaign,
    isSequenceCompleted,
    currentIndex,
    campaigns,
    dismissedIds,
    completedIds,
    delayScale,
    resolveNow,
    clearPendingTimer,
    markSequenceCompleted,
  ]);

  const handleDismiss = useCallback(() => {
    dismissActiveCampaign();
  }, [dismissActiveCampaign]);

  const handleCompleteAction = useCallback(
    (href: string) => {
      completeActiveCampaignAction();
      if (!isExternalHref(href)) {
        router.push(href);
      }
    },
    [completeActiveCampaignAction, router]
  );

  return (
    <>
      {children}
      <AdPopup
        campaign={activeCampaign}
        isOpen={isOpen}
        onDismiss={handleDismiss}
        onCompleteAction={handleCompleteAction}
        now={resolveNow()}
      />
    </>
  );
}
