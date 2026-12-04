export interface DemoPrize {
  rank: string
  tier: string
  amount: string
  numericValue: number
  description: string
  featured?: boolean
}

export interface AboutPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface PrizeOffice {
  id: string;
  officeLabel: string;
  city: string;
  name: string;
  address: string;
  hours: string;
  email: string;
  accessibility: string;
  summary: string;
  handoverDetails: string[];
  imageSrc: string;
  imageAlt: string;
}

export interface CommunityEvent {
  id: string
  title: string
  date: string
  time: string
  location: string
  category: string
  summary: string
  fullDescription: string
  accessibilityNote: string
  capacityNote: string
  imageSrc: string
  imageAlt: string
}

export interface HowToEnterStep {
  step: string
  title: string
  description: string
}

export interface TimelineMilestone {
  date: string
  title: string
  phase: string
  description: string
}

export interface PolicyItem {
  id: string
  title: string
  summary: string
  points: string[]
}

export const DEMO_ORG = {
  name: "Helping Hands Community — UK",
  demoBanner:
    "🎄✨🎁 The season of gifts, glamour & exciting surprises is here! Entries open 1st December, close 23rd December, with the grand draw on 24th December. Let the magic begin! ❤️🥂",
  theme: "Sharing Love, Hope and Happiness This Christmas",
  campaignTitle: "Christmas Giveaway 2026",
  year: "2026",
  email: "info@helpinghand.site",
  location: "United Kingdom",
  heroImage: "/assets/images/christmas_hero_banner_1795684559790.jpg",
  heroImageAlt:
    "Community members gathered inside a sunlit British town hall decorated with evergreen garlands, golden lights, and seasonal hampers",
    aboutStoryImage: '/src/assets/images/about_foundation_story_1796376896252.jpg',
  aboutStoryImageAlt:
    'Diverse UK foundation coordinators seated around an oak table in a bright Georgian civic hall reviewing seasonal community plans',
}

export const DEMO_NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Prizes", href: "#prizes" },
  { label: "Events", href: "#events" },
  { label: "Timeline", href: "#timeline" },
  { label: "Rules & Privacy", href: "#governance" },
  { label: "Contact", href: "#contact" },
]

export const DEMO_PRIZES: DemoPrize[] = [
  {
    rank: "01",
    tier: "First Prize",
    amount: "£30,000",
    numericValue: 30000,
    description:
      "The grand prize, awarded to the first-place winner in recognition of their successful selection.",
    featured: true,
  },
  {
    rank: "02",
    tier: "Second Prize",
    amount: "£20,000",
    numericValue: 20000,
    description:
      "The second-place award, recognising another outstanding winner in the seasonal prize selection.",
  },
  {
    rank: "03",
    tier: "Third Prize",
    amount: "£10,000",
    numericValue: 10000,
    description:
      "A substantial third-place award presented to the selected recipient.",
  },
  {
    rank: "04",
    tier: "Additional Prize",
    amount: "£3,000",
    numericValue: 3000,
    description:
      "An additional community award providing further opportunities for selected participants to receive recognition.",
  },
  {
    rank: "05",
    tier: "Additional Prize",
    amount: "£2,000",
    numericValue: 2000,
    description:
      "An additional award completing the prize allocation and extending the opportunity to more selected recipients.",
  },
]


export const PRIZES: DemoPrize[] = [
  {
    rank: "01",
    tier: "First Prize",
    amount: "£30,000",
    numericValue: 30000,
    description:
      "The grand award of £30,000, recognising the first-place recipient selected through the campaign's prize selection process.",
    featured: true,
  },
  {
    rank: "02",
    tier: "Second Prize",
    amount: "£20,000",
    numericValue: 20000,
    description:
      "A £20,000 award presented to the second-place recipient in recognition of their successful selection.",
  },
  {
    rank: "03",
    tier: "Third Prize",
    amount: "£10,000",
    numericValue: 10000,
    description:
      "A £10,000 award recognising the third-place recipient in the campaign.",
  },
  {
    rank: "04",
    tier: "Additional Prize",
    amount: "£3,000",
    numericValue: 3000,
    description:
      "An additional £3,000 award extending the campaign's recognition to another eligible recipient.",
  },
  {
    rank: "05",
    tier: "Additional Prize",
    amount: "£2,000",
    numericValue: 2000,
    description:
      "A further £2,000 award providing another eligible recipient with an opportunity to benefit from the campaign.",
  },
];

export const COMMUNITY_EVENTS: CommunityEvent[] = [
  // {
  //   id: "winter-hamper-drive",
  //   title: "Winter Community Hamper Packing Day",
  //   date: "28 November 2026",
  //   time: "10:00 – 15:30 GMT",
  //   location: "St. Jude Civic Hall, Manchester",
  //   category: "Community Support",
  //   summary:
  //     "Bringing volunteers and community members together to prepare seasonal food hampers, winter essentials and thoughtful gifts for households in need.",
  //   fullDescription:
  //     "A community support initiative bringing together volunteers to organise and prepare seasonal food hampers and essential winter supplies. Activities include sorting non-perishable food items, preparing household packages and coordinating the distribution of donated essentials to beneficiaries.",
  //   accessibilityNote:
  //     "Step-free hall entrance, seated packing tables and accessible washrooms.",
  //   capacityNote: "Community volunteering initiative",
  //   imageSrc:
  //     "/assets/images/event_winter_hamper_drive_1795684559784.jpg",
  //   imageAlt:
  //     "Community volunteers preparing Christmas food hampers and winter essentials in a community hall",
  // },
  
  {
    id: "candlelight-carols",
    title: "Lantern & Carols Courtyard Evening",
    date: "5 December 2026",
    time: "17:30 – 19:30 GMT",
    location: "Abbey Green Courtyard, Bath",
    category: "Seasonal Gathering",
    summary:
      "An evening of traditional Christmas carols, warm refreshments and meaningful connections among families and neighbours.",
    fullDescription:
      "A seasonal community gathering celebrating togetherness through traditional Christmas carols and shared experiences. Residents, families and community members are invited to enjoy an evening of acoustic performances, festive refreshments and opportunities to connect with neighbours.",
    accessibilityNote:
      "Paved level courtyard access, large-print lyric sheets and priority seating.",
    capacityNote: "Family-friendly community gathering",
    imageSrc:
      "/assets/images/event_candlelight_carols_1795684560510.jpg",
    imageAlt:
      "Community members enjoying a candlelit Christmas carol gathering in a historic courtyard",
  },
  {
    id: "senior-festive-tea",
    title: "Silver Years Festive Afternoon Tea",
    date: "12 December 2026",
    time: "14:00 – 16:30 GMT",
    location: "Meadowside Conservatory, Edinburgh",
    category: "Companionship",
    summary:
      "Creating meaningful moments for older residents through afternoon tea, festive activities, music and friendly conversation.",
    fullDescription:
      "A dedicated community companionship gathering designed to celebrate and appreciate older members of the community. Guests can enjoy afternoon tea, seasonal refreshments, gentle music and relaxed conversation in a welcoming environment.",
    accessibilityNote:
      "Hearing loop available, dietary options prepared and ground-floor conservatory.",
    capacityNote: "Community companionship gathering",
    imageSrc:
      "/assets/images/event_senior_festive_tea_1795684561404.jpg",
    imageAlt:
      "Older community members sharing afternoon tea and festive refreshments in a welcoming room",
  },
  {
    id: "family-toy-workshop",
    title: "Neighbourhood Gift-Wrapping Workshop",
    date: "16 December 2026",
    time: "16:00 – 19:30 GMT",
    location: "Oakwood Barn Community Centre, Birmingham",
    category: "Family Initiative",
    summary:
      "Bringing families and volunteers together to prepare beautifully wrapped children's books, games and seasonal gifts.",
    fullDescription:
      "A family-focused community initiative where volunteers and residents come together to prepare donated children's storybooks, board games and winter gifts. The activity promotes generosity, participation and shared responsibility in supporting families during the festive season.",
    accessibilityNote:
      "Wide table aisles, adjustable chairs and warm non-alcoholic refreshments.",
    capacityNote: "Family and volunteer activity",
    imageSrc:
      "/assets/images/event_family_toy_workshop_1795684562014.jpg",
    imageAlt:
      "Volunteers preparing children's gifts using kraft paper, decorative sprigs and gold ribbons",
  },
  {
    id: "new-year-hope-supper",
    title: "Community Table: Warm Winter Supper",
    date: "20 December 2026",
    time: "18:00 – 21:00 GMT",
    location: "Foundry Hall, Southwark, London",
    category: "Shared Meal",
    summary:
      "An evening of shared food, meaningful conversations and community appreciation, bringing neighbours and volunteers together.",
    fullDescription:
      "A seasonal community supper celebrating generosity, friendship and the spirit of togetherness. Community members, volunteers and local partners are invited to share a meal, exchange experiences and recognise the contributions of those working to strengthen their neighbourhoods.",
    accessibilityNote:
      "Vegetarian, vegan and allergen-labelled menu; step-free main hall.",
    capacityNote: "Community dining gathering",
    imageSrc:
      "/assets/images/event_new_year_hope_supper_1795684561681.jpg",
    imageAlt:
      "Neighbours sharing a festive winter supper around a beautifully decorated communal table",
  },
  {
  id: "christmas-giveaway",
  title: "Helping Hands Christmas Giveaway",
  date: "24 December 2026",
  time: "12:00 – 15:00 GMT",
  location: "Helping Hands Community Centre, UK",
  category: "Christmas Giveaway",
  summary:
    "Celebrating the season of giving with a special Christmas Giveaway, bringing joy, appreciation and festive surprises to members of our community.",
  fullDescription:
    "The Helping Hands Christmas Giveaway is a special seasonal initiative created to spread kindness, generosity and festive cheer. Following the entry period, selected participants will be announced during our Christmas Giveaway celebration on Christmas Eve. Join us as we celebrate community spirit and make the festive season a little brighter.",
  accessibilityNote:
    "Further accessibility and participation information will be provided to selected participants.",
  capacityNote: "Christmas Giveaway celebration",
  imageSrc:
    "/assets/images/event_christmas_giveaway.jpg",
  imageAlt:
    "Festive Christmas giveaway presentation featuring beautifully wrapped gifts, gold ribbons and seasonal decorations",
},
];

export const HOW_TO_ENTER_STEPS: HowToEnterStep[] = [
  {
    step: "01",
    title: "Review the Campaign Guidelines",
    description:
      "Read the official campaign announcement, eligibility requirements, prize information and Terms & Conditions before submitting your entry.",
  },
  {
    step: "02",
    title: "Check Your Eligibility",
    description:
      "Ensure that you meet the minimum age, residency and participation requirements outlined in the official campaign rules.",
  },
  {
    step: "03",
    title: "Complete Your Entry",
    description:
      "Provide the required information through the official campaign entry form. Ensure that all submitted details are accurate and complete.",
  },
  {
    step: "04",
    title: "Receive Your Confirmation",
    description:
      "After successfully submitting your entry, retain your confirmation reference for future correspondence and entry verification.",
  },
  {
    step: "05",
    title: "Follow Campaign Announcements",
    description:
      "Follow the published campaign schedule for entry closure, recipient selection, notifications and official winner announcements.",
  },
];

export const ELIGIBILITY_RULES = [
  "Participants must be at least 18 years old at the time of entry.",
  "Participants must be legal residents of the United Kingdom or another region expressly identified as eligible in the official campaign terms.",
  "Only one valid entry is permitted per person during the campaign period of 1 December – 23 December 2026.",
  "Participants must provide accurate contact information and agree to the published Terms & Conditions and Privacy Notice.",
];

export const INELIGIBLE_PARTICIPANTS = [
  "Organisers, employees and volunteers directly responsible for administering the campaign or its prize selection process.",
  "Individuals directly involved in winner selection, verification or prize distribution.",
  "Immediate household members of campaign administrators where a conflict of interest exists.",
  "Duplicate, fraudulent, automated or manipulated entries intended to bypass the campaign participation requirements.",
];

export const CAMPAIGN_TIMELINE: TimelineMilestone[] = [
  {
    date: "27 November 2026",
    title: "Campaign Announcement",
    phase: "Stage 01",
    description:
      "The official campaign announcement is published, providing participants with access to the campaign guidelines, eligibility requirements, prize information and participation terms.",
  },
  {
    date: "1 December 2026",
    title: "Entries Open",
    phase: "Stage 02",
    description:
      "The official participation period opens at 00:00 GMT. Eligible participants can submit their entries through the campaign website.",
  },
  {
    date: "23 December 2026",
    title: "Entries Close",
    phase: "Stage 03",
    description:
      "The participation period closes at 23:59 GMT. Submitted entries are reviewed against the published eligibility and participation requirements.",
  },
  {
    date: "24 December 2026",
    title: "Winner Selection",
    phase: "Stage 04",
    description:
      "The scheduled prize selection takes place in accordance with the published campaign rules and documented selection procedure.",
  },
  {
    date: "25 December 2026",
    title: "Winner Notification",
    phase: "Stage 05",
    description:
      "Selected recipients are contacted privately using their submitted contact information and guided through the official verification process.",
  },
  {
    date: "26 December 2026",
    title: "Official Winner Announcement",
    phase: "Stage 06",
    description:
      "Confirmed campaign winners are announced through the official communication channels, subject to verification and applicable privacy requirements.",
  },
];

export const GOVERNANCE_POLICIES: PolicyItem[] = [
  {
    id: "terms",
    title: "Official Terms & Conditions",
    summary:
      "The rules, participation requirements and responsibilities governing the Helping Hands Company community campaign.",
    points: [
      "Campaign Administration: The campaign is organised by Helping Hands Company — UK Branch and administered in accordance with its published campaign rules.",
      "Participation: All participants must satisfy the stated eligibility requirements and submit accurate information through the official entry process.",
      "Entry Period: The campaign opens on 1 December 2026 and closes on 23 December 2026, following its announcement on 27 November 2026.",
      "Prize Allocation: The campaign features five prize categories with a combined stated value of £65,000. Prize allocation and recipient verification are subject to the published campaign terms.",
      "Winner Selection: Recipient selection must follow the documented selection procedure and eligibility requirements published by the campaign organiser.",
      "Winner Verification: Selected recipients must complete the official verification process before any award is confirmed or distributed.",
      "Changes and Updates: Any material changes to the campaign arrangements must be communicated through the official campaign channels, subject to applicable law.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy Notice & Data Protection",
    summary:
      "Information about how participant details are collected, used, protected and retained throughout the campaign.",
    points: [
      "Information Collection: Personal information is collected only where necessary to administer participation, verify eligibility and communicate with participants.",
      "Purpose of Processing: Submitted information is used for campaign administration, entry management, recipient verification and relevant campaign communications.",
      "Data Protection: Personal information must be handled securely and in accordance with applicable UK data protection legislation.",
      "Data Minimisation: Participants should only be asked to provide information reasonably necessary for campaign administration and verification.",
      "Information Security: Banking passwords, one-time security codes and cryptocurrency wallet credentials must never be requested as part of campaign verification.",
      "Data Retention: Personal information is retained only for the period necessary to fulfil legitimate campaign administration and legal obligations.",
      "Privacy Enquiries: Participants may contact the campaign team through the official contact details published on this website for privacy-related enquiries.",
    ],
  },
  {
    id: "social",
    title: "Social Media & Anti-Fraud Policy",
    summary:
      "Guidance for identifying official campaign communications and protecting participants against impersonation and fraudulent activity.",
    points: [
      "Official Communications: Campaign announcements and updates should be verified through the official campaign website and authorised communication channels.",
      "Platform Independence: Social media platforms are communication channels and do not administer or guarantee the campaign or its prizes.",
      "No Impersonation: Participants should disregard messages from unauthorised accounts claiming to represent the campaign organiser.",
      "Payment Security: Participants must never disclose banking passwords, one-time security codes or sensitive financial credentials to anyone claiming to represent the campaign.",
      "Official Verification: Winner notifications and verification instructions must be confirmed through the organiser's authorised communication channels.",
      "Fraud Reporting: Suspicious messages, impersonation attempts and requests for unauthorised payments should be reported to the campaign organiser.",
    ],
  },
];

export const ABOUT_DEMO_STORY = {
  kicker: 'About Us · Educational Demo',
  headline: 'Rooted in neighbourly kindness,',
  headlineAccent: 'guided by transparent stewardship.',
  paragraphs: [
    'Community Giving Foundation — UK is an illustrative charitable-style demonstration brand created to showcase clear, human-centred digital design for seasonal community initiatives. Guided by our 2026 theme — "Sharing Love, Hope and Happiness This Christmas" — our work models how community organisations can present programmes with warmth, clarity, and accountability.',
    'From winter food hamper drives and afternoon teas for older residents to family gift-wrapping workshops, our illustrative calendar focuses on bringing neighbours together across British towns and cities. Every interaction is designed to be welcoming, accessible, and free from confusing jargon.',
    'Equally important is participant trust. Throughout this educational demonstration, we highlight best-practice safeguards: transparent prize schedules, clear eligibility rules, zero entry or prize-claiming fees, and two dedicated regional UK demonstration offices where verified recipients can receive awards in person without hassle.',
  ],
  directorNote: 'Fictional Educational Demo · Mock Data Only · Zero Fees Required',
};

export const ABOUT_PRINCIPLES: AboutPrinciple[] = [
  {
    number: '01',
    title: 'People-First Hospitality',
    description:
      'Every community gathering, online form, and reception desk experience is structured around warmth, patience, and dignity.',
  },
  {
    number: '02',
    title: 'Open & Honest Governance',
    description:
      'All prize tiers, entry dates, selection methods, and collection steps are stated upfront in plain English before entries open.',
  },
  {
    number: '03',
    title: 'Zero-Fee Protection',
    description:
      'Participants are never charged entry, claim, verification, delivery, or administrative release fees at any point.',
  },
  {
    number: '04',
    title: 'Accessible Regional Presence',
    description:
      'Confirmed recipients can choose between secure fee-free bank transfer or attended in-person reception at two UK demo offices.',
  },
];

export const PRIZE_COLLECTION_OFFICES: PrizeOffice[] = [
  {
    id: 'london-office',
    officeLabel: 'Office 01 · Southern & Midlands Hub',
    city: 'London',
    name: 'London Central Reception Office',
    address: '24 Bloomsbury Civic Row (Demo Address), London, WC1A 2RL',
    hours: 'Monday – Friday, 09:30 – 16:30 GMT (By Appointment)',
    email: 'london.office@communitygiving.example',
    accessibility: 'Step-free ground-floor entrance, quiet private verification room, and nearby Underground access.',
    summary:
      'Our illustrative London reception office serves confirmed recipients across London, the South East, and the Midlands who prefer in-person prize confirmation and handover.',
    handoverDetails: [
      'Present your written confirmation reference issued after the 24 December 2026 draw alongside standard photo ID.',
      'Meet with a reception coordinator in a calm, private ground-floor room to confirm your preferred fee-free payout method or ceremonial award presentation.',
      'Zero collection, handling, or administrative fees are charged; banking passwords and security codes are never requested.',
    ],
    imageSrc: '/src/assets/images/office_london_lobby_1796376914529.jpg',
    imageAlt:
      'Warm London Georgian townhouse reception lobby with oak desk, evergreen garland above the doorway, and staff welcoming a visitor',
  },
  {
    id: 'manchester-office',
    officeLabel: 'Office 02 · Northern & Scotland Hub',
    city: 'Manchester',
    name: 'Manchester Northern Regional Office',
    address: '14 St. Peter’s Heritage Walk (Demo Address), Manchester, M2 3AB',
    hours: 'Monday – Friday, 09:30 – 16:30 GMT (By Appointment)',
    email: 'manchester.office@communitygiving.example',
    accessibility: 'Level civic courtyard entry, lift access, hearing loop at reception, and accessible parking bay.',
    summary:
      'Our illustrative Manchester regional office supports confirmed recipients across Northern England, Wales, and Scotland with convenient local prize reception.',
    handoverDetails: [
      'Bring your official written winner confirmation and standard photo identification for straightforward identity matching.',
      'Receive formal prize documentation and fee-free disbursement confirmation from our regional coordination team.',
      'All attendance appointments are optional—confirmed winners may alternatively choose fee-free direct transfer without travelling.',
    ],
    imageSrc: '/src/assets/images/office_manchester_collection_1796376897429.jpg',
    imageAlt:
      'Bright Manchester red-brick heritage reception hall with sunlit arched windows, oak-and-brass desk, and friendly staff greeting visitors',
  },
];