import { AdvertisementCampaign } from "../types/ad-popup";

/**
 * Explicitly ordered campaign sequence:
 * 1. Christmas Giveaway (6s after initial load)
 * 2. Community Support (20s after Campaign 1 is dismissed or completed)
 * 3. Volunteer Recruitment (30s after Campaign 2 is dismissed or completed)
 */
export const AD_CAMPAIGNS: AdvertisementCampaign[] = [
  {
    id: "christmas-giveaway",
    eyebrow: "Season of Giving · Helping Hands",
    badge: "Christmas Giveaway",
    title: "A little more joy this Christmas.",
    description:
      "Celebrate the season of giving with Helping Hands. Enter our Christmas Giveaway for an opportunity to enjoy a little extra festive joy while we celebrate kindness, generosity and community spirit.",
    supportingDetails: [
      { label: "Entries open", value: "1 December 2026" },
      { label: "Entries close", value: "23 December 2026" },
      { label: "Draw date", value: "24 December 2026" },
    ],
    entryWindow: {
      entriesOpenAt: "2026-12-01T00:00:00+00:00",
      entriesCloseAt: "2026-12-23T23:59:59+00:00",
      preOpenStatusText:
        "Announcement live — entries officially open on 1 December 2026.",
      openStatusText:
        "Entries are open until 23 December 2026. Draw takes place 24 December 2026.",
      closedStatusText:
        "Entries closed on 23 December 2026. Giveaway draw takes place today, 24 December 2026.",
      preOpenCtaText: "Preview the Giveaway",
      closedCtaText: "View Draw Details",
    },
    ctaText: "Enter the Giveaway",
    ctaLink: "/christmas-giveaway",
    secondaryText: "Learn More",
    secondaryLink: "/christmas",
    image: "/src/assets/images/christmas_giveaway_1796377935568.jpg",
    imageAlt:
      "Festive Christmas gifts beautifully wrapped with elegant gold ribbons and seasonal decorations.",
    delayBeforeShow: 6000,
    priority: 100,
    isActive: true,
    startsAt: "2026-11-27T00:00:00+00:00",
    expiresAt: "2026-12-24T23:59:59+00:00",
    frequency: "session",
    placement: "center",
    theme: "dark",
    accent: "gold",
  },
  {
    id: "community-support",
    eyebrow: "Stronger Communities · Brighter Futures",
    badge: "Community Support",
    title: "Together, we can make a difference.",
    description:
      "Every act of kindness creates an opportunity for positive change. Discover how Helping Hands supports individuals, families and communities through meaningful initiatives, seasonal assistance and local outreach.",
    ctaText: "Explore Our Initiatives",
    ctaLink: "/about",
    secondaryText: "Discover Our Events",
    secondaryLink: "/events",
    image: "/src/assets/images/community_support_1796377934775.jpg",
    imageAlt:
      "Community volunteers working together to prepare food hampers and essential supplies for local families.",
    delayBeforeShow: 20000,
    priority: 80,
    isActive: true,
    frequency: "session",
    placement: "center",
    theme: "light",
    accent: "navy",
  },
  {
    id: "volunteer-recruitment",
    eyebrow: "Make a Difference · Get Involved",
    badge: "Volunteer With Us",
    title: "Your time can change someone's life.",
    description:
      "Be part of something meaningful. Join a growing community of volunteers helping create positive experiences, strengthen neighbourhood connections and support people who need a helping hand.",
    ctaText: "Become a Volunteer",
    ctaLink: "/volunteer",
    secondaryText: "Contact Our Team",
    secondaryLink: "/contact",
    image: "/src/assets/images/volunteer_recruitment_1796377934699.jpg",
    imageAlt:
      "Friendly community volunteers collaborating on a local support initiative.",
    delayBeforeShow: 30000,
    priority: 60,
    isActive: true,
    frequency: "session",
    placement: "center",
    theme: "light",
    accent: "forest",
  },
];
