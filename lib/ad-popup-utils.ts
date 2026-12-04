import {
  AdPopupSessionState,
  AdvertisementCampaign,
  ResolvedCampaignContent,
} from "../types/ad-popup";

export const AD_POPUP_STORAGE_KEY = "helping-hands-ad-popup-session";

const DEFAULT_SESSION_STATE: AdPopupSessionState = {
  dismissedIds: [],
  completedIds: [],
  sequenceCompleted: false,
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function getSafeSessionStorage(): Storage | null {
  if (!isBrowser()) return null;
  try {
    const storage = window.sessionStorage;
    const probeKey = `${AD_POPUP_STORAGE_KEY}__probe`;
    storage.setItem(probeKey, "1");
    storage.removeItem(probeKey);
    return storage;
  } catch {
    return null;
  }
}

export function readAdPopupSession(): AdPopupSessionState {
  const storage = getSafeSessionStorage();
  if (!storage) return { ...DEFAULT_SESSION_STATE };

  try {
    const raw = storage.getItem(AD_POPUP_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SESSION_STATE };

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      return { ...DEFAULT_SESSION_STATE };
    }

    const record = parsed as Record<string, unknown>;
    const dismissedIds = Array.isArray(record.dismissedIds)
      ? record.dismissedIds.filter((id): id is string => typeof id === "string")
      : [];
    const completedIds = Array.isArray(record.completedIds)
      ? record.completedIds.filter((id): id is string => typeof id === "string")
      : [];
    const sequenceCompleted = record.sequenceCompleted === true;

    return {
      dismissedIds: Array.from(new Set(dismissedIds)),
      completedIds: Array.from(new Set(completedIds)),
      sequenceCompleted,
    };
  } catch {
    return { ...DEFAULT_SESSION_STATE };
  }
}

export function writeAdPopupSession(state: AdPopupSessionState): void {
  const storage = getSafeSessionStorage();
  if (!storage) return;

  try {
    storage.setItem(
      AD_POPUP_STORAGE_KEY,
      JSON.stringify({
        dismissedIds: Array.from(new Set(state.dismissedIds)),
        completedIds: Array.from(new Set(state.completedIds)),
        sequenceCompleted: Boolean(state.sequenceCompleted),
      })
    );
  } catch {
    // Gracefully ignore quota or privacy-mode storage errors
  }
}

export function clearAdPopupSession(): void {
  const storage = getSafeSessionStorage();
  if (!storage) return;
  try {
    storage.removeItem(AD_POPUP_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}

export function isCampaignWithinSchedule(
  campaign: AdvertisementCampaign,
  now: Date = new Date()
): boolean {
  if (!campaign.isActive) return false;

  const currentMs = now.getTime();

  if (campaign.startsAt) {
    const startMs = Date.parse(campaign.startsAt);
    if (!Number.isNaN(startMs) && currentMs < startMs) {
      return false;
    }
  }

  if (campaign.expiresAt) {
    const expiryMs = Date.parse(campaign.expiresAt);
    if (!Number.isNaN(expiryMs) && currentMs > expiryMs) {
      return false;
    }
  }

  return true;
}

export function isCampaignEligible(
  campaign: AdvertisementCampaign,
  dismissedIds: string[],
  completedIds: string[],
  now: Date = new Date()
): boolean {
  if (!isCampaignWithinSchedule(campaign, now)) {
    return false;
  }

  const frequency = campaign.frequency ?? "session";
  if (frequency === "session") {
    if (dismissedIds.includes(campaign.id) || completedIds.includes(campaign.id)) {
      return false;
    }
  }

  return true;
}

/**
 * Finds the next eligible campaign starting from `startIndex` while strictly
 * preserving the explicitly configured campaign sequence order.
 */
export function findNextEligibleCampaign(
  campaigns: AdvertisementCampaign[],
  startIndex: number,
  dismissedIds: string[],
  completedIds: string[],
  now: Date = new Date()
): { campaign: AdvertisementCampaign; index: number } | null {
  for (let i = Math.max(0, startIndex); i < campaigns.length; i += 1) {
    const candidate = campaigns[i];
    if (isCampaignEligible(candidate, dismissedIds, completedIds, now)) {
      return { campaign: candidate, index: i };
    }
  }
  return null;
}

/**
 * Resolves runtime-accurate messaging for campaigns that separate display
 * expiry from entry open/close windows (e.g. Christmas Giveaway).
 */
export function resolveCampaignContent(
  campaign: AdvertisementCampaign,
  now: Date = new Date()
): ResolvedCampaignContent {
  if (!campaign.entryWindow) {
    return { ctaText: campaign.ctaText };
  }

  const nowMs = now.getTime();
  const openMs = Date.parse(campaign.entryWindow.entriesOpenAt);
  const closeMs = Date.parse(campaign.entryWindow.entriesCloseAt);

  if (!Number.isNaN(openMs) && nowMs < openMs) {
    return {
      ctaText: campaign.entryWindow.preOpenCtaText ?? campaign.ctaText,
      statusNotice: campaign.entryWindow.preOpenStatusText,
      entriesAreOpen: false,
    };
  }

  if (!Number.isNaN(closeMs) && nowMs > closeMs) {
    return {
      ctaText: campaign.entryWindow.closedCtaText ?? campaign.ctaText,
      statusNotice: campaign.entryWindow.closedStatusText,
      entriesAreOpen: false,
    };
  }

  return {
    ctaText: campaign.ctaText,
    statusNotice: campaign.entryWindow.openStatusText,
    entriesAreOpen: true,
  };
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href) || /^mailto:/i.test(href) || /^tel:/i.test(href);
}
