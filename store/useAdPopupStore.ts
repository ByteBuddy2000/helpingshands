import { create } from "zustand";
import {
  clearAdPopupSession,
  writeAdPopupSession,
} from "../lib/ad-popup-utils";
import {
  AdPopupSessionState,
  AdPopupStoreState,
  AdvertisementCampaign,
} from "../types/ad-popup";

export const useAdPopupStore = create<AdPopupStoreState>((set, get) => ({
  campaigns: [],
  activeCampaign: null,
  currentIndex: 0,
  isOpen: false,
  hasStarted: false,
  isSequenceCompleted: false,
  dismissedIds: [],
  completedIds: [],
  hydrated: false,

  initializeQueue: (
    campaigns: AdvertisementCampaign[],
    persisted?: Partial<AdPopupSessionState>
  ) => {
    const dismissedIds = Array.from(new Set(persisted?.dismissedIds ?? []));
    const completedIds = Array.from(new Set(persisted?.completedIds ?? []));
    const sequenceCompleted = Boolean(persisted?.sequenceCompleted);

    set({
      campaigns,
      activeCampaign: null,
      currentIndex: 0,
      isOpen: false,
      hasStarted: false,
      isSequenceCompleted: sequenceCompleted,
      dismissedIds,
      completedIds,
      hydrated: true,
    });
  },

  openCampaign: (campaign: AdvertisementCampaign, index: number) => {
    const state = get();
    // Enforce invariant: only one advertisement can ever be open at a time.
    if (state.isOpen || state.activeCampaign !== null) {
      return;
    }

    set({
      activeCampaign: campaign,
      currentIndex: index,
      isOpen: true,
      hasStarted: true,
    });
  },

  closePopup: () => {
    set({
      activeCampaign: null,
      isOpen: false,
    });
  },

  dismissActiveCampaign: () => {
    const state = get();
    if (!state.activeCampaign) return null;

    const dismissedId = state.activeCampaign.id;
    const nextDismissedIds = state.dismissedIds.includes(dismissedId)
      ? state.dismissedIds
      : [...state.dismissedIds, dismissedId];

    const nextIndex = state.currentIndex + 1;
    const finished = nextIndex >= state.campaigns.length;

    set({
      activeCampaign: null,
      isOpen: false,
      dismissedIds: nextDismissedIds,
      currentIndex: nextIndex,
      isSequenceCompleted: finished,
    });

    writeAdPopupSession({
      dismissedIds: nextDismissedIds,
      completedIds: state.completedIds,
      sequenceCompleted: finished,
    });

    return dismissedId;
  },

  completeActiveCampaignAction: () => {
    const state = get();
    if (!state.activeCampaign) return null;

    const completedId = state.activeCampaign.id;
    // Record CTA completion separately; never conflate CTA navigation with dismissal.
    const nextCompletedIds = state.completedIds.includes(completedId)
      ? state.completedIds
      : [...state.completedIds, completedId];

    const nextIndex = state.currentIndex + 1;
    const finished = nextIndex >= state.campaigns.length;

    set({
      activeCampaign: null,
      isOpen: false,
      completedIds: nextCompletedIds,
      currentIndex: nextIndex,
      isSequenceCompleted: finished,
    });

    writeAdPopupSession({
      dismissedIds: state.dismissedIds,
      completedIds: nextCompletedIds,
      sequenceCompleted: finished,
    });

    return completedId;
  },

  advanceToIndex: (nextIndex: number) => {
    set((state) => ({
      currentIndex: Math.max(0, Math.min(nextIndex, state.campaigns.length)),
    }));
  },

  markSequenceCompleted: () => {
    const state = get();
    if (state.isSequenceCompleted) return;

    set({
      isSequenceCompleted: true,
      activeCampaign: null,
      isOpen: false,
    });

    writeAdPopupSession({
      dismissedIds: state.dismissedIds,
      completedIds: state.completedIds,
      sequenceCompleted: true,
    });
  },

  resetSequence: (campaigns: AdvertisementCampaign[]) => {
    clearAdPopupSession();
    set({
      campaigns,
      activeCampaign: null,
      currentIndex: 0,
      isOpen: false,
      hasStarted: false,
      isSequenceCompleted: false,
      dismissedIds: [],
      completedIds: [],
      hydrated: true,
    });
  },
}));
