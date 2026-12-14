export interface ModelProfile {
  id: string;
  handle: string;
  displayName: string;
  category: string;
  zone: string;
  tagline: string;
  monthlyPrice: string;
  postCount: number;
  isLive: boolean;
  topRank: number | null;
  quote: string;
  initials: string;
  gradient: string;
}

export interface LocationZone {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  modelCount: number;
  featuredOnHome: boolean;
}

export interface LiveShowItem {
  id: string;
  modelHandle: string;
  modelName: string;
  title: string;
  zone: string;
  status: "LIVE_NOW" | "UPCOMING";
  scheduledTime: string;
  viewersOrRsvp: string;
  ticketType: string;
}

export const CONTENT_CATEGORIES = [
  "All Categories",
  "Editorial & Glamour",
  "Boudoir & Fine Art",
  "Cosplay & Fantasy",
  "Lifestyle & Travel",
  "Fitness & Wellness",
];

export const MODELS_CATALOG: ModelProfile[] = [
  {
    id: "m1",
    handle: "elena_vance",
    displayName: "Elena Vance",
    category: "Editorial & Glamour",
    zone: "Westlands, Nairobi",
    tagline: "35mm film diaries, private studio sets, and unfiltered weekly dispatches.",
    monthlyPrice: "KSH 1,800/mo",
    postCount: 342,
    isLive: true,
    topRank: 1,
    quote: "Direct patronage without algorithm penalties.",
    initials: "EV",
    gradient: "from-[#2C241E] via-[#1C1917] to-[#0B0B0E]",
  },
  {
    id: "m2",
    handle: "sora_noir",
    displayName: "Sora Noir",
    category: "Boudoir & Fine Art",
    zone: "Kilimani",
    tagline: "Low-light portraiture, bespoke audio notes, and collector-only releases.",
    monthlyPrice: "KSH 2,500/mo",
    postCount: 218,
    isLive: false,
    topRank: 2,
    quote: "My subscribers connect directly with my art in complete privacy.",
    initials: "SN",
    gradient: "from-[#251E29] via-[#17141C] to-[#0B0B0E]",
  },
  {
    id: "m3",
    handle: "valkyrie_k",
    displayName: "Kira Lin",
    category: "Cosplay & Fantasy",
    zone: "Nairobi Central",
    tagline: "Custom character builds, backstage fitting rooms, and full-length private shoots.",
    monthlyPrice: "KSH 1,500/mo",
    postCount: 489,
    isLive: true,
    topRank: 3,
    quote: "Instant KSH payouts and full creative ownership every single week.",
    initials: "KL",
    gradient: "from-[#1E2629] via-[#14191C] to-[#0B0B0E]",
  },
  {
    id: "m4",
    handle: "camille_laurent",
    displayName: "Camille Laurent",
    category: "Lifestyle & Travel",
    zone: "Nairobi West",
    tagline: "Nairobi & Coast travel journals, intimate Q&As, and direct member messaging.",
    monthlyPrice: "KSH 2,000/mo",
    postCount: 275,
    isLive: false,
    topRank: 4,
    quote: "An elevated space tailored for creators who take their brand seriously.",
    initials: "CL",
    gradient: "from-[#2B2219] via-[#1A1612] to-[#0B0B0E]",
  },
  {
    id: "m5",
    handle: "aria_montgomery",
    displayName: "Aria Montgomery",
    category: "Editorial & Glamour",
    zone: "Kilimani",
    tagline: "Runway after-hours, analog polaroid drops, and private studio sessions.",
    monthlyPrice: "KSH 2,200/mo",
    postCount: 194,
    isLive: false,
    topRank: null,
    quote: "",
    initials: "AM",
    gradient: "from-[#2A201D] via-[#181414] to-[#0B0B0E]",
  },
  {
    id: "m6",
    handle: "nova_reid",
    displayName: "Nova Reid",
    category: "Boudoir & Fine Art",
    zone: "Westlands, Nairobi",
    tagline: "Monochrome shadow studies, voice notes, and custom collector requests.",
    monthlyPrice: "KSH 1,900/mo",
    postCount: 310,
    isLive: true,
    topRank: null,
    quote: "",
    initials: "NR",
    gradient: "from-[#20232B] via-[#14161C] to-[#0B0B0E]",
  },
  {
    id: "m7",
    handle: "zara_k",
    displayName: "Zara Kamau",
    category: "Fitness & Wellness",
    zone: "Nairobi Central",
    tagline: "Private studio sculpting sessions, wellness diaries, and VIP live check-ins.",
    monthlyPrice: "KSH 1,400/mo",
    postCount: 164,
    isLive: false,
    topRank: null,
    quote: "",
    initials: "ZK",
    gradient: "from-[#222923] via-[#141A15] to-[#0B0B0E]",
  },
  {
    id: "m8",
    handle: "amara_d",
    displayName: "Amara D.",
    category: "Lifestyle & Travel",
    zone: "Nyali, Mombasa",
    tagline: "Coastal villa dispatches, sunset sessions, and private subscriber chats.",
    monthlyPrice: "KSH 2,100/mo",
    postCount: 229,
    isLive: true,
    topRank: null,
    quote: "",
    initials: "AD",
    gradient: "from-[#29241B] via-[#191611] to-[#0B0B0E]",
  },
];

export const INITIAL_ZONES: LocationZone[] = [
  {
    slug: "nairobi-central",
    title: "Nairobi Central",
    tagline: "CBD Flagship Hub & City Center Studios",
    description:
      "Verified creators based in central Nairobi offering studio shoots, live Q&As, and exclusive city diaries.",
    modelCount: 42,
    featuredOnHome: true,
  },
  {
    slug: "nairobi-west",
    title: "Nairobi West",
    tagline: "South-Central Lounge & Late-Night Creators",
    description:
      "Active creator community in Nairobi West featuring lifestyle vlogs, private sessions, and direct fan access.",
    modelCount: 28,
    featuredOnHome: true,
  },
  {
    slug: "kilimani",
    title: "Kilimani",
    tagline: "Boutique Apartment Studios & Editorial Talent",
    description:
      "High-fashion glamour, boudoir portraiture, and intimate collector releases from Kilimani's premier creators.",
    modelCount: 54,
    featuredOnHome: true,
  },
  {
    slug: "westlands-nairobi",
    title: "Westlands, Nairobi",
    tagline: "Upscale Nightlife, Glamour & VIP Broadcasts",
    description:
      "Top-ranked models streaming live shows, behind-the-scenes fashion sets, and VIP memberships from Westlands.",
    modelCount: 61,
    featuredOnHome: false,
  },
  {
    slug: "karen-nairobi",
    title: "Karen, Nairobi",
    tagline: "Private Villa Retreats & Fine Art Series",
    description:
      "Exclusive serene-location photography, wellness journals, and collector-grade visual series.",
    modelCount: 19,
    featuredOnHome: false,
  },
  {
    slug: "nyali-mombasa",
    title: "Nyali, Mombasa",
    tagline: "Coastal Luxury & Beachfront Dispatches",
    description:
      "Verified coastal creators sharing oceanfront shoots, travel diaries, and interactive live streams.",
    modelCount: 24,
    featuredOnHome: false,
  },
];

export const LIVESHOWS_CATALOG: LiveShowItem[] = [
  {
    id: "ls1",
    modelHandle: "elena_vance",
    modelName: "Elena Vance",
    title: "Midnight Studio Q&A + Live Polaroid Signing",
    zone: "Westlands, Nairobi",
    status: "LIVE_NOW",
    scheduledTime: "Streaming Now",
    viewersOrRsvp: "412 watching",
    ticketType: "Free for Subscribers",
  },
  {
    id: "ls2",
    modelHandle: "valkyrie_k",
    modelName: "Kira Lin",
    title: "VIP Backstage Costume Fitting & Interactive Request Hour",
    zone: "Nairobi Central",
    status: "LIVE_NOW",
    scheduledTime: "Streaming Now",
    viewersOrRsvp: "289 watching",
    ticketType: "KSH 500 PPV Entry",
  },
  {
    id: "ls3",
    modelHandle: "sora_noir",
    modelName: "Sora Noir",
    title: "Candlelit Acoustic & Vinyl Listening Lounge",
    zone: "Kilimani",
    status: "UPCOMING",
    scheduledTime: "Tonight • 11:00 PM EAT",
    viewersOrRsvp: "195 RSVPs",
    ticketType: "Free for Subscribers",
  },
  {
    id: "ls4",
    modelHandle: "camille_laurent",
    modelName: "Camille Laurent",
    title: "Nairobi West Late-Night Dispatch",
    zone: "Nairobi West",
    status: "UPCOMING",
    scheduledTime: "Tomorrow • 9:30 PM EAT",
    viewersOrRsvp: "340 RSVPs",
    ticketType: "VIP Tier",
  },
];