import markAsset from "@/assets/nexora-mark-clear.webp.asset.json";
import markSmallAsset from "@/assets/nexora-mark-96.webp.asset.json";
import releaseVideo from "@/assets/announce-release.mp4.asset.json";
import releasePoster from "@/assets/announce-release-poster.webp.asset.json";
import demoVideo from "@/assets/announce-demo.mp4.asset.json";
import demoPoster from "@/assets/announce-demo-poster.webp.asset.json";
import teaserImage from "@/assets/teaser-launch.webp.asset.json";

/** Single source of truth for brand facts. Only confirmed information belongs here. */
export const brand = {
  name: "NEXORA7",
  tagline: "Next Level Aura",
  team: "The Nexorians",
  /** The official public address. Canonical links, the sitemap and structured data all use it. */
  url: "https://nexora7official.lovable.app",
  email: "nexora07official@gmail.com",
  whatsapp: "https://whatsapp.com/channel/0029Vb70aYo8F2pErEPzxd3L",
  tiktok: "https://tiktok.com/@nexora7official",
  mark: markAsset.url,
  /** 96px copy of the mark for the header and footer, where it shows at 32px. */
  markSmall: markSmallAsset.url,
  version: "v7.0",
  launchDate: "2027-01-01",
  launchLabel: "1 January 2027",
  description:
    "NEXORA7 is the all-in-one digital command center by The Nexorians: search, news, sports, weather, AI tools, platforms and games in one place.",
} as const;

export const mainNav = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/announcements", label: "Announcements" },
  { to: "/downloads", label: "Downloads" },
  { to: "/about", label: "About" },
] as const;

/** One line per page, used where pages link to each other. */
export const pageNotes = {
  "/features": { label: "NEXORA7 Features", note: "All ten features, grouped by family." },
  "/announcements": { label: "Announcements", note: "Release news and version updates." },
  "/downloads": { label: "NEXORA7 Downloads", note: "The PC version and the mobile version." },
  "/about": { label: "About The Nexorians", note: "The story, mission and team behind NEXORA7." },
  "/help": { label: "Help Center", note: "User guide and common questions." },
  "/contact": { label: "Contact & Feedback", note: "Send the team a message." },
  "/legal": { label: "Legal", note: "Terms of Use and Privacy Policy." },
} as const;

export type PagePath = keyof typeof pageNotes;

export const moreNav = [
  { to: "/help", label: "Help Center", note: "Guides and common questions" },
  { to: "/contact", label: "Contact & Feedback", note: "Send the team a message" },
  { to: "/legal", label: "Legal", note: "Terms of Use and Privacy Policy" },
] as const;

export type FeatureCategory = "news" | "ai" | "platform" | "special";

export const featureCategories: { id: FeatureCategory; label: string; blurb: string }[] = [
  { id: "news", label: "News & Updates", blurb: "The world, the match and the sky, as they happen." },
  { id: "ai", label: "AI Tools", blurb: "Intelligence that works alongside you." },
  { id: "platform", label: "Platform", blurb: "One home for every screen and every moment." },
  { id: "special", label: "Special Features", blurb: "Spaces made only for Nexorians." },
];

export type Feature = {
  id: string;
  name: string;
  category: FeatureCategory;
  hue: number;
  description: string;
  tags: string[];
  status: "Working in v7.0";
};

// All ten features are confirmed by the team as working in v7.0.
export const features: Feature[] = [
  {
    id: "world-news",
    name: "World News",
    category: "news",
    hue: 242,
    description:
      "An AI-powered news aggregator that delivers personalized global news with sentiment analysis and bias detection from verified sources.",
    tags: ["Real-time", "Personalized"],
    status: "Working in v7.0",
  },
  {
    id: "sports-news",
    name: "Sports News",
    category: "news",
    hue: 150,
    description:
      "Real-time sports analytics, predictive modeling for match outcomes and personalized highlight reels based on your favorite teams.",
    tags: ["Live updates", "Analytics"],
    status: "Working in v7.0",
  },
  {
    id: "weather-updates",
    name: "Weather Updates",
    category: "news",
    hue: 205,
    description:
      "Hyper-local weather predictions using satellite data and machine learning, with natural disaster early warning systems.",
    tags: ["Hyper-local", "ML powered"],
    status: "Working in v7.0",
  },
  {
    id: "ai-tools",
    name: "AI Tools",
    category: "ai",
    hue: 292,
    description:
      "A comprehensive suite of AI tools including natural language processing, image generation, code completion and predictive analytics models.",
    tags: ["NLP", "Image gen"],
    status: "Working in v7.0",
  },
  {
    id: "searching",
    name: "Searching",
    category: "ai",
    hue: 268,
    description:
      "A neural search engine that understands intent, learns from your behavior and delivers precise results across all data types.",
    tags: ["Neural search", "Intent"],
    status: "Working in v7.0",
  },
  {
    id: "platforms",
    name: "Platforms",
    category: "platform",
    hue: 225,
    description:
      "A unified platform experience across web, mobile, desktop, IoT devices and AR/VR interfaces with seamless data synchronization.",
    tags: ["Cross-platform", "AR/VR ready"],
    status: "Working in v7.0",
  },
  {
    id: "games",
    name: "Games",
    category: "platform",
    hue: 330,
    description:
      "A gaming platform featuring live streaming integration, Ocean Game with underwater adventures and competitive multiplayer experiences.",
    tags: ["Multiplayer", "Live streaming"],
    status: "Working in v7.0",
  },
  {
    id: "offline-mode",
    name: "Offline Mode",
    category: "platform",
    hue: 85,
    description:
      "Stay productive without internet. Access cached content, use AI tools offline and sync automatically when reconnected. Made for travel and limited connectivity.",
    tags: ["Offline first", "Auto-sync", "Smart cache"],
    status: "Working in v7.0",
  },
  {
    id: "islam-07",
    name: "Islam-07",
    category: "special",
    hue: 165,
    description:
      "A complete Islamic companion with accurate prayer times, full Quran reading with translation, Hadith collections and Tafseer explanations.",
    tags: ["Quran", "Prayer times"],
    status: "Working in v7.0",
  },
  {
    id: "nexus-arena",
    name: "Nexus Arena",
    category: "special",
    hue: 20,
    description:
      "A virtual space where users compete, collaborate and connect in real time, with gaming elements, live events and community challenges.",
    tags: ["Multiplayer", "Social", "Events"],
    status: "Working in v7.0",
  },
];

export type AnnouncementCategory = "release" | "version" | "development";

export const announcementCategories: { id: AnnouncementCategory; label: string }[] = [
  { id: "release", label: "Release announcements" },
  { id: "version", label: "Version updates" },
  { id: "development", label: "Development news" },
];

export type Announcement = {
  id: string;
  /** ISO date, or null when the original post carried no date. */
  date: string | null;
  category: AnnouncementCategory;
  kicker: string;
  title: string;
  body: string;
  note?: string;
  video?: { src: string; poster: string; width: number; height: number };
  image?: { src: string; alt: string };
};

export const announcements: Announcement[] = [
  {
    id: "release-date-confirmed",
    date: "2026-12-12",
    category: "release",
    kicker: "Breaking news",
    title: "Release date confirmed",
    body: "After months of development, we're excited to announce that NEXORA7 v7.0 will be released on 1 January 2027. Get ready for the next level experience.",
    note: "Updated 12 December 2026. First published 5 March 2026 with an earlier date of 19 March 2026.",
    video: { src: releaseVideo.url, poster: releasePoster.url, width: 1280, height: 720 },
  },
  {
    id: "mobile-edition-teaser",
    date: null,
    category: "development",
    kicker: "Coming soon",
    title: "Dashboard and mobile app, launching together",
    body: "Your future of tech is on the horizon. Stay tuned for more updates about NEXORA7 features. The mobile edition is still in development.",
    image: { src: teaserImage.url, alt: "NEXORA7 teaser poster: dashboard and mobile app launching together" },
  },
  {
    id: "official-demo",
    date: "2026-02-07",
    category: "version",
    kicker: "Video demo",
    title: "The official demo of NEXORA7 v7.0",
    body: "The official demo of NEXORA7 v7.0, presented by the Nexorians. Stay tuned for the final launch on 1 January 2027.",
    video: { src: demoVideo.url, poster: demoPoster.url, width: 576, height: 336 },
  },
];

export const pcDownload = {
  // The existing download destination from the original NEXORA7 site.
  url: "https://nexora7official.netlify.app/Nexora7%20v7.0.rar",
  fileName: "Nexora7 v7.0.rar",
  size: "109.5 MB",
  format: "RAR archive",
  contents: [
    { name: "Nexora7 OS_Edition.msi", size: "105 MB", note: "All features work. Your login is not kept, to protect the PC it is attached to." },
    { name: "Nexora7 Web_Edition.msi", size: "7.5 MB", note: "Your login is kept. PC features are not available." },
    { name: "Must Read.rtf", size: "1 KB", note: "A short note from the team explaining the two editions." },
  ],
} as const;

export const team = [
  {
    name: "Muhammad Mudasser Kleem",
    short: "Mudasser Kleem",
    initials: "MK",
    role: "Front-end Developer & Language Expert",
    line: "Crafting beautiful interfaces and seamless user experiences.",
  },
  {
    name: "Muhammad Hamza Najam",
    short: "Hamza Najam",
    initials: "HN",
    role: "Back-end Developer & Big Data Expert",
    line: "Building robust systems and optimizing data architecture.",
  },
] as const;

/** Plain answers to "what is it, what can I do, where does it run", built only from confirmed facts. */
export const overview = [
  {
    term: "What it is",
    body: "NEXORA7 is a digital platform that gathers the tools people open every day into a single app, made by The Nexorians. Instead of a separate app for each task, you open one.",
  },
  {
    term: "What you can do",
    body: "Read world news and sports news, check the weather, use AI tools and search, play games, meet other users in Nexus Arena, follow prayer times and read the Quran in Islam-07, and keep going without a connection in Offline Mode.",
  },
  {
    term: "Where it runs",
    body: "NEXORA7 v7.0 launches on 1 January 2027 for Windows PC. One download holds two installers: the OS Edition, where every feature works, and the lighter Web Edition. A mobile version is in development.",
  },
  {
    term: "Why use it",
    body: "Fewer apps to install and fewer tabs to switch between: your news, tools and games share one interface.",
  },
] as const;

export const vision = [
  {
    title: "Change the user interface",
    body: "Revolutionize how you interact with technology. NEXORA7 transforms your daily digital experience with intuitive, beautiful interfaces.",
  },
  {
    title: "AI tools",
    body: "Access all essential AI tools in one place, from content generation to data analysis.",
  },
  {
    title: "Cloud native",
    body: "Built on distributed cloud architecture, so your data stays available, secure and synchronized.",
  },
  {
    title: "Continuous updates",
    body: "Feature rollouts and security patches arrive automatically. Your experience gets better without any effort on your part.",
  },
] as const;

export type HelpArticle = { id: string; section: string; title: string; body: string[] };

export const helpSections = [
  "Getting Started",
  "Navigation Guide",
  "Installation Guide",
  "Common Questions",
  "Troubleshooting",
  "Contact Support",
] as const;

export const helpArticles: HelpArticle[] = [
  {
    id: "first-launch",
    section: "Getting Started",
    title: "First launch",
    body: [
      "When NEXORA7 opens for the first time, wait 2 to 3 seconds for it to load.",
      "Start on the Home page to explore the main features, then use the top tabs or the menu to move around.",
    ],
  },
  {
    id: "tips",
    section: "Getting Started",
    title: "Tips and tricks",
    body: [
      "Open a feature to explore what it does.",
      "Use the category filters on the Features page to narrow the list.",
      "Bookmark important announcements so you can return to them.",
    ],
  },
  {
    id: "site-navigation",
    section: "Navigation Guide",
    title: "Finding your way around this site",
    body: [
      "The top bar holds Home, Features, Announcements, Downloads and About.",
      "The More menu holds the Help Center, Contact & Feedback and Legal.",
      "On a phone, tap Menu in the top right corner to open the full list.",
    ],
  },
  {
    id: "install-pc",
    section: "Installation Guide",
    title: "Installing NEXORA7 on a PC",
    body: [
      "Download the PC edition from the Downloads page. It arrives as a single archive named Nexora7 v7.0.rar (109.5 MB).",
      "Extract the archive with a tool that opens RAR files, such as WinRAR or 7-Zip.",
      "Inside you will find two Windows installers and a short note called Must Read. Run the installer for the edition you want and follow its steps.",
    ],
  },
  {
    id: "editions",
    section: "Installation Guide",
    title: "OS Edition or Web Edition?",
    body: [
      "OS Edition: all features work, but your login is not kept between sessions. This protects your security, because the edition is attached to your PC.",
      "Web Edition: your login is kept, and PC features are not available.",
      "The two editions exist to keep your PC data and your web data separate and private.",
    ],
  },
  {
    id: "install-mobile",
    section: "Installation Guide",
    title: "Installing on mobile",
    body: [
      "NEXORA7 for mobile is still in development, so there is no file to install yet. The Downloads page will show the button as soon as it is ready.",
    ],
  },
  {
    id: "faq-free",
    section: "Common Questions",
    title: "Is NEXORA7 free?",
    body: ["Yes, completely free forever. No subscriptions, no hidden fees."],
  },
  {
    id: "faq-mobile",
    section: "Common Questions",
    title: "Does it work on mobile?",
    body: [
      "This website is optimized for all devices: mobile, tablet and desktop. The NEXORA7 mobile edition itself is still in development.",
    ],
  },
  {
    id: "faq-suggest",
    section: "Common Questions",
    title: "Can I suggest features?",
    body: ["Yes. Use the Contact & Feedback page to send us your suggestions."],
  },
  {
    id: "trouble-archive",
    section: "Troubleshooting",
    title: "The downloaded file will not open",
    body: [
      "The PC download is a RAR archive, which Windows may not open by itself. Install WinRAR or 7-Zip, then extract it.",
      "If the archive reports an error, the download may have been interrupted. The complete file is 109.5 MB; download it again if yours is smaller.",
    ],
  },
  {
    id: "trouble-login",
    section: "Troubleshooting",
    title: "My login is not remembered",
    body: [
      "This is expected in the OS Edition, which does not keep your login for security reasons. Use the Web Edition if you want to stay signed in.",
    ],
  },
  {
    id: "trouble-other",
    section: "Troubleshooting",
    title: "Something else is wrong",
    body: [
      "Tell us what happened through the Contact & Feedback page and choose Technical Support as the category. Include what you were doing and what you saw.",
    ],
  },
  {
    id: "support",
    section: "Contact Support",
    title: "Reaching the team",
    body: [
      "Send a message from the Contact & Feedback page, or email nexora07official@gmail.com.",
      "You can also follow NEXORA7 on its WhatsApp channel and on TikTok at @nexora7official.",
    ],
  },
];

export const terms = [
  {
    title: "Platform License",
    intro:
      "NEXORA7 grants you a personal, non-exclusive, non-transferable, limited license to use our services.",
    points: ["Personal, non-commercial use only", "No modification or reverse engineering", "No reselling or sublicensing"],
  },
  {
    title: "AI Ethics",
    intro: "Use AI capabilities responsibly and ethically.",
    points: ["No malicious or harmful use", "Respect intellectual property", "Report unethical behavior"],
  },
  {
    title: "Data Privacy",
    intro: "Enterprise-grade security measures protect your data.",
    points: ["Keep credentials confidential", "Enable two-factor authentication", "Report security concerns"],
  },
  {
    title: "Terms Updates & Contact",
    intro:
      "We may update these terms periodically. Continued use of NEXORA7 after changes constitutes acceptance.",
    points: [],
  },
] as const;

export function formatDate(iso: string | null) {
  if (!iso) return "Undated";
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}
