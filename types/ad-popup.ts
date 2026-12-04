export type CampaignFrequency = "session" | "always";
export type CampaignPlacement = "center" | "bottom";
export type CampaignTheme = "light" | "dark";
export type CampaignAccent = "gold" | "navy" | "forest";

export interface CampaignDetailItem {
  label: string;
  value: string;
}

export interface CampaignEntryWindow {
  entriesOpenAt: string;
  entriesCloseAt: string;
  preOpenStatusText: string;
  openStatusText: string;
  closedStatusText: string;
  preOpenCtaText?: string;
  closedCtaText?: string;
}

export interface AdvertisementCampaign {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  badge?: string;
  eyebrow?: string;
  ctaText: string;
  ctaLink: string;
  secondaryText?: string;
  secondaryLink?: string;
  delayBeforeShow?: number;
  priority?: number;
  isActive: boolean;
  startsAt?: string;
  expiresAt?: string;
  frequency?: CampaignFrequency;
  placement?: CampaignPlacement;
  theme?: CampaignTheme;
  accent?: CampaignAccent;
  supportingDetails?: CampaignDetailItem[];
  entryWindow?: CampaignEntryWindow;
}

export interface ResolvedCampaignContent {
  ctaText: string;
  statusNotice?: string;
  entriesAreOpen?: boolean;
}

export interface AdPopupSessionState {
  dismissedIds: string[];
  completedIds: string[];
  sequenceCompleted: boolean;
}

export interface AdPopupStoreState {
  campaigns: AdvertisementCampaign[];
  activeCampaign: AdvertisementCampaign | null;
  currentIndex: number;
  isOpen: boolean;
  hasStarted: boolean;
  isSequenceCompleted: boolean;
  dismissedIds: string[];
  completedIds: string[];
  hydrated: boolean;
  initializeQueue: (
    campaigns: AdvertisementCampaign[],
    persisted?: Partial<AdPopupSessionState>
  ) => void;
  openCampaign: (campaign: AdvertisementCampaign, index: number) => void;
  closePopup: () => void;
  dismissActiveCampaign: () => string | null;
  completeActiveCampaignAction: () => string | null;
  advanceToIndex: (nextIndex: number) => void;
  markSequenceCompleted: () => void;
  resetSequence: (campaigns: AdvertisementCampaign[]) => void;
}
