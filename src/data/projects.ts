import { Project } from "@/lib/types";

const projectData: Project[] = [
  {
    id: 4,
    slug: "yap-united",
    name: "The Yap App",
    yearRange: "2025-2026",
    description:
      "Conversation translator for two people who share one phone, with voice and text chat, a hands-free live mode and a sign scanner.",
    // App Store page was 404 on 2026-12-24. Restore once it is public:
    // link: "https://apps.apple.com/app/id6759472914", linkType: "appstore",
    deepDiveKey: "yap-united",
    caseStudySlug: "yap-united",
    stackPreview: [
      "React Native",
      "Gemini Live API",
      "ElevenLabs",
      "Firebase",
    ],
    highlights: [
      "Hands-free live mode with reconnect and backoff resilience.",
      "Bidirectional STT translation and multilingual TTS for 15 languages.",
      "An interface that changes language with whoever is holding the phone.",
    ],
    icon: "/icons/projects/yap.png",
    iconWidth: 1024,
    iconHeight: 1536,
    iconScale: 1.9,
  },
  {
    id: 16,
    slug: "the-reckoning",
    name: "The Reckoning",
    yearRange: "2025-2026",
    description:
      "An eleven-part roundtable debate site pitting fourteen recurring personas against each other on the promise and peril of AI, with every claim traceable to a source and a build-time pipeline that can turn any part into a voiced podcast episode.",
    link: "https://github.com/demaceo/DeusEx",
    linkType: "website",
    stackPreview: ["React", "TypeScript", "Vite", "Recharts"],
    highlights: [
      "Content-as-data architecture: typed schemas, data files, and one shared component kit render every part.",
      "Referential integrity checks catch any dangling claim or source reference at dev time.",
      "Claude-scripted, ElevenLabs-voiced podcast generation pipeline for any roundtable part.",
    ],
    icon: "/icons/projects/reckoning.png",
    iconWidth: 1024,
    iconHeight: 1024,
    iconScale: 1.45,
  },
  {
    id: 0,
    slug: "pinpoint",
    name: "Pinpoint",
    yearRange: "2025-2026",
    description:
      "Civic engagement app: see how your elected officials voted, compare their votes with your own, and write to them. AI can suggest answers, but every vote stays yours.",
    // App Store page was 404 on 2026-12-24. Once it is public, make it `link` with linkType
    // "appstore" (https://apps.apple.com/app/id6759683874) and move the web app to `webLink`.
    link: "https://pinpoint.demaceo.com",
    linkType: "website",
    deepDiveKey: "pinpoint",
    caseStudySlug: "pinpoint",
    stackPreview: ["React Native", "Expo SDK 54", "Express", "PostgreSQL"],
    highlights: [
      "Bill Match: vote on real bills, then see how your answers compare with your officials'.",
      "AI vote suggestions that explain themselves and are never cast without your approval.",
      "Letters to one representative or a whole delegation, handed to your own mail app.",
    ],
    icon: "/icons/projects/pinpoint.png",
    iconWidth: 1024,
    iconHeight: 1536,
    iconScale: 1.9,
  },
  {
    id: 17,
    slug: "stlmnt",
    name: "STLMNT",
    yearRange: "2025-2026",
    description:
      "Free React Native app that surfaces verified, open US class action settlements, checks user eligibility, and helps fill the official claim form, never auto-submitting on a user's behalf.",
    // The repo is private, so visitors get a 404. Restore if it goes public:
    // link: "https://github.com/demaceo/stlmnt",
    stackPreview: ["React Native", "Expo", "Firebase", "TypeScript"],
    highlights: [
      "Ingestion workers scrape FTC, JND, Atticus, Simpluris, and Kroll feeds into a curation queue.",
      "Default-deny Firestore rules with an admin-gated AI drafting pipeline for settlement curation.",
      "Field-level encryption via Cloud KMS envelope encryption for sensitive profile data.",
    ],
    icon: "/icons/projects/stlmnt.png",
    iconWidth: 1024,
    iconHeight: 1024,
    iconScale: 1.3,
    archived: true,
  },
  {
    id: 1,
    slug: "payback",
    name: "Payback Own",
    yearRange: "2025-2026",
    description:
      "Turns your calendar, photos and data exports into an AI-written portrait, with figures you can trace back to their source.",
    // No link: store builds are being retired (pbv2 #397), and the App Store page
    // (https://apps.apple.com/app/id6754859483) was 404 on 2026-12-24.
    deepDiveKey: "payback",
    caseStudySlug: "payback",
    stackPreview: ["React Native", "Node.js", "PostgreSQL", "Gemini 2.5 Pro"],
    highlights: [
      "Tap a figure in the portrait to see its source and its limits.",
      "Calendar, photos and contacts are read on the phone; only counts reach the AI.",
      "Google and Meta exports are scored across 135 categories, with reasons.",
    ],
    icon: "/icons/projects/payback.png",
    iconWidth: 1024,
    iconHeight: 1024,
    iconScale: 1.08,
  },
  {
    id: 2,
    slug: "rentharbor",
    name: "RentHarbor",
    yearRange: "2025-2026",
    description:
      "Multi-role property management SaaS with real-time workflows, database-level tenancy isolation, and interactive 3D property previews.",
    link: "https://github.com/demaceo",
    deepDiveKey: "rentharbor",
    stackPreview: ["React Native", "Supabase", "PostgreSQL", "Three.js"],
    highlights: [
      "Role-scoped RLS policies for landlord, tenant, and admin boundaries.",
      "Realtime subscriptions for maintenance, payments, and messaging.",
      "Server-side Gemini proxy via Supabase Edge Functions.",
    ],
    icon: "/icons/projects/rentharbor.png",
    iconWidth: 240,
    iconHeight: 240,
    iconScale: 1.0,
    archived: true,
  },
  {
    id: 3,
    slug: "feng-shui",
    name: "Feng Shui",
    yearRange: "2025-2026",
    description:
      "Spatial AI room analysis app that transforms freehand floor plans into 3D scenes and optimized furniture layouts.",
    // No link: it was only offered to TestFlight testers, and the repo is private.
    deepDiveKey: "feng-shui",
    caseStudySlug: "feng-shui",
    stackPreview: ["React Native", "Skia", "Three.js", "Firebase"],
    highlights: [
      "Freehand-to-3D pipeline with geometric simplification and corner snapping.",
      "Gemini-powered Bagua and layout analysis through Cloud Functions.",
      "Animated AI rearrangement previews with score comparisons before apply.",
    ],
    icon: "/icons/projects/fengshui.png",
    iconWidth: 1536,
    iconHeight: 1024,
    iconScale: 1.55,
  },
  {
    id: 20,
    slug: "zoori",
    name: "Zoori",
    description: "A dog adoption & rescue shelter based in Puerto Rico.",
    // The repo is private, so visitors get a 404. Restore if it goes public:
    // link: "https://github.com/demaceo/pawsibilities",
    icon: "/icons/projects/zoori.png",
    iconWidth: 512,
    iconHeight: 512,
    iconFullBleed: true,
  },
  {
    id: 18,
    slug: "squabble-up",
    name: "Squabble",
    description: "A cross-platform 2D comic book styled fighting game.",
    link: "https://squabble.demaceo.com",
    linkType: "website",
    icon: "/icons/projects/squabble.png",
    iconWidth: 512,
    iconHeight: 512,
    iconFullBleed: true,
  },
  // Placeholder icons ("fas fa-v icon" / "fas fa-c icon", mapped in
  // PROJECT_ICON_MAP) until real art exists for these two.
  {
    id: 19,
    slug: "versus",
    name: "versus",
    description:
      "A game development studio where I build out unique gameplay experiences for players based off of my own personal life adventures & endeavors.",
    link: "https://demaceo.com/versus",
    linkType: "website",
    icon: "fas fa-v icon",
  },
  {
    id: 21,
    slug: "codepenz",
    name: "codepenz",
    description:
      "A collection of some of my favorite CodePens that I have refactored for specific usability.",
    link: "https://codepenz.demaceo.com",
    linkType: "website",
    icon: "fas fa-c icon",
  },
  {
    id: 8,
    name: "Tech For Us",
    image:
      "https://image.pbs.org/video-assets/5Q3iQAC-asset-mezzanine-16x9-luFIYQ7.jpg?crop=1440x810&format=auto",
    description:
      "Featured in documentary exploring technology, innovation, and career development through public interest technology stories.",
    link: "https://www.pbs.org/video/breaking-barriers-tech-for-us-kaq5cy/",
    linkType: "watch",
    icon: "fas fa-film icon",
    type: "documentary",
    duration: "25:33",
    network: "PBS",
  },
  {
    id: 9,
    name: "Engineer My Career",
    image:
      "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExdHE3ajE3bnBweG83enpxczRlcmVvandvdjN2NTJzbWZmcDl1Z3FveSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/BY1lBaFvNMFE5gYNP9/giphy.gif",
    description:
      "Career development platform for developers with personalized roadmaps, skill assessments, and job-search tooling.",
    link: "https://engineermycareer.com",
    icon: "fas fa-briefcase icon",
    gif: "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExdHE3ajE3bnBweG83enpxczRlcmVvandvdjN2NTJzbWZmcDl1Z3FveSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/BY1lBaFvNMFE5gYNP9/giphy.gif",
    archived: true,
  },
  {
    id: 10,
    slug: "unmasked-coaching",
    name: "Unmasked Coaching",
    description:
      "Personalized career guidance and strategic professional development platform.",
    link: "https://unmasked-coaching.com",
    linkType: "website",
    icon: "/icons/projects/unmasked-logo.png",
    iconWidth: 1024,
    iconHeight: 1024,
    iconScale: 1.15,
    image:
      "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExdXRhZ3h4aTM5eWgyMjdscWY3bXJwaGQybHRiMnM0YjVhYW5vcHU0OCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/sizoIiglMpC57qXlaq/giphy.gif",
  },
  {
    id: 11,
    name: "Adopt Don't Shop",
    image: "",
    description:
      "Pet adoption platform connecting users with rescue shelters across the US through Petfinder API listings.",
    link: "https://github.com/demaceo/adoptdontshop",
    icon: "fa fa-paw icon",
    archived: true,
  },
  {
    id: 12,
    name: "Moody Tunes",
    image:
      "https://user-images.githubusercontent.com/66697338/104397652-796aac00-550a-11eb-8f64-4b7f7e0c07cc.gif",
    description:
      "Music recommendation engine driven by user mood with Spotify playback and favorites support.",
    link: "https://demaceo.github.io/moodytoonz/",
    icon: "fas fa-theater-masks icon",
    archived: true,
  },
  {
    id: 13,
    name: "Cappua",
    image: "https://media.giphy.com/media/VTLAVXMEcDEMuGWDV5/giphy.gif",
    description:
      "Monthly hip-hop competition app where users submit verses and vote for hall-of-fame placement.",
    link: "https://github.com/Cappua/cappua-fe",
    icon: "fas fa-music icon",
    archived: true,
  },
  {
    id: 14,
    name: "What's Cookin",
    image: "https://media.giphy.com/media/yHlPATYrKHmIBcgHpM/giphy.gif",
    description:
      "Recipe platform to search, share, and save recipes with authenticated workflows.",
    link: "https://github.com/demaceo/whats-cookin",
    icon: "fas fa-cookie-bite icon",
    archived: true,
  },
  {
    id: 15,
    name: "Rancid Tomatillos",
    image: "https://media.giphy.com/media/0aJoS84OErWv5MlCmw/giphy.gif",
    description:
      "Movie browsing application with ratings-based sorting and filtering experiences.",
    link: "https://github.com/demaceo/rantom",
    icon: "fas fa-film icon",
    archived: true,
  },
];

export default projectData;
export { projectData };
export { projectData as projectsData };
