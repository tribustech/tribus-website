import type { Accent, Platform, Project } from "./types";

/**
 * Tribus project portfolio.
 *
 * Names, industries and platforms are drawn from the 2025 company deck.
 * Per-project descriptions are DRAFT copy (the deck stores them as slide images),
 * written to be accurate to each product's apparent purpose — review & refine.
 */
export const projects: Project[] = [
  {
    slug: "bluvi",
    name: "Bluvi",
    tagline: "The digital community for anglers.",
    description:
      "Bluvi — Aplicația Pescarilor — helps anglers organise their fishing trips: discover lakes with reviews, facilities and species, register for competitions with live rankings, and follow the latest news and tips. Tribus built it end to end, on iOS and Android.",
    platforms: ["Mobile"],
    industry: "Consumer",
    tech: ["React Native", "Node.js", "Strapi", "PostgreSQL", "DigitalOcean", "Cloudflare", "Datadog"],
    accent: "teal",
    year: 2025,
    featured: true,
    link: "https://play.google.com/store/apps/details?id=com.tribustech.bluvi",
    metrics: [
      { value: 30, suffix: "k+", label: "Anglers onboarded" },
      { value: 4.9, suffix: "★", label: "Average store rating" },
      { value: 60, suffix: "%", label: "Weekly active anglers" },
    ],
    testimonial: {
      quote:
        "Bluvi is finally changing a world that had stayed the same for as long as I can remember.",
      author: "Marika",
      role: "Chita Lake",
    },
  },
  {
    slug: "secom-professional",
    name: "Secom Professional",
    tagline: "Secom's product reference for doctors & pharmacists.",
    description:
      "A reference app built for Secom that puts detailed, trustworthy product information in the hands of doctors and pharmacists. Professionals browse Secom's range by system and condition, read in-depth product detail tailored to their specialisation, and save favourites — a pocket companion for confident recommendations.",
    platforms: ["Mobile"],
    industry: "Health & Wellness",
    tech: ["React Native", "Strapi", "PostgreSQL", "Railway"],
    accent: "green",
    year: 2024,
    featured: true,
    link: "https://play.google.com/store/apps/details?id=ro.secom.professional",
    metrics: [
      { value: 100, suffix: "+", label: "Products documented" },
      { value: 2.5, suffix: "k+", label: "Specialists onboarded" },
      { value: 5.0, suffix: "★", label: "Average store rating" },
    ],
    testimonial: {
      quote: "They are the most professional team we have worked with.",
      author: "Lucian Boca",
      role: "Digital & E-Commerce Manager, Secom",
    },
  },
  {
    slug: "clubo",
    name: "Super Brain",
    tagline: "A premium members club, in your pocket.",
    description:
      "A members-club app for Super Brain Clubs — discover and RSVP to curated meetings and events, browse exclusive partner benefits, and connect with fellow members through rich profiles.",
    platforms: ["Mobile"],
    industry: "Community",
    tech: ["React Native", ".NET", "MySQL", "Firebase"],
    accent: "indigo",
    year: 2023,
    featured: false,
    testimonial: {
      quote:
        "They were always going the extra mile and proposing even better ideas.",
      author: "Sandra Diviskova",
      role: "General Director, CEO Clubs Romania",
    },
  },
  {
    slug: "votemonitor",
    name: "VoteMonitor",
    tagline: "Election observation in the palm of your hand.",
    description:
      "A civic-tech app — built in partnership with Commit Global (formerly Code for Romania) — that empowers independent observers to report on polling stations in real time, surfacing irregularities and strengthening electoral transparency. Deployed by observation missions across more than ten countries.",
    platforms: ["Mobile"],
    industry: "Civic Tech",
    tech: ["React Native", ".NET", "PostgreSQL", "AWS"],
    accent: "coral",
    year: 2023,
    featured: true,
    metrics: [
      { value: 10, suffix: "+", label: "Countries deployed" },
      { value: 850, suffix: "+", label: "Polling stations" },
    ],
  },
  {
    slug: "arhiv360",
    name: "Arhiv360",
    tagline: "Digital archiving for the paperless office.",
    description:
      "A document-management platform for storing, indexing and retrieving records securely — turning physical archives into searchable digital ones.",
    platforms: ["Web"],
    industry: "Enterprise",
    tech: ["React", "NestJS", "PostgreSQL", "AWS"],
    accent: "blue",
    year: 2023,
    featured: false,
  },
  {
    slug: "juke",
    name: "Juke",
    tagline: "The social jukebox for any room.",
    description:
      "A music app that lets a crowd queue and vote on what plays next, turning any venue or gathering into a shared, interactive soundtrack.",
    platforms: ["Mobile"],
    industry: "Entertainment",
    tech: ["React Native", "Node.js", "Supabase"],
    accent: "amber",
    year: 2023,
    featured: true,
  },
  {
    slug: "neuro-performance",
    name: "Neuro Performance Enhancement",
    tagline: "Transformative optimization for mind & body.",
    description:
      "A wellbeing product guiding users through structured programmes for cognitive and physical performance, with progress tracking and personalised journeys.",
    platforms: ["Mobile", "Web"],
    industry: "Health & Wellness",
    tech: ["React Native", "Next.js", "NestJS", "Firebase"],
    accent: "teal",
    year: 2024,
    featured: false,
  },
  {
    slug: "event-apps",
    name: "Event Micro-Apps",
    tagline: "Small apps that make a big brand event unforgettable.",
    description:
      "A family of single-purpose apps built for corporate events and conferences, delivered with an events agency for a multinational bank's tech hub and other brands: a timed tech-puzzle challenge with personality results and a prize draw, a coffee-ordering kiosk app, QR check-in for open-doors days, live agree/disagree audience voting and quiz apps. Each one is designed, built and live in weeks, works on the guests' own phones and on kiosks, and is branded to the event.",
    platforms: ["Web", "Mobile"],
    industry: "Events & Fundraising",
    tech: ["Angular", "Ionic", "Capacitor", "React", "Firebase", "GSAP"],
    accent: "indigo",
    year: 2025,
    featured: false,
  },
  {
    slug: "tattoo-app",
    name: "Tattoo App",
    tagline: "Find your artist, book your ink.",
    description:
      "A marketplace connecting people with tattoo artists — browse portfolios, discover styles and book appointments, all from your phone.",
    platforms: ["Mobile"],
    industry: "Marketplace",
    tech: ["Flutter", "Firebase", "Node.js"],
    accent: "coral",
    year: 2023,
    featured: false,
  },
  {
    slug: "ong-hub",
    name: "ONG Hub",
    tagline: "A home base for NGOs.",
    description:
      "A management hub helping non-governmental organisations coordinate programmes, volunteers and reporting — reducing overhead so teams can focus on their mission.",
    platforms: ["Web"],
    industry: "Civic Tech",
    tech: ["React", "NestJS", "PostgreSQL", "AWS"],
    accent: "green",
    year: 2023,
    featured: true,
  },
  {
    slug: "werk24",
    name: "WERK24",
    tagline: "AI that turns engineering drawings into data.",
    description:
      "The web platform for Werk24 — an AI engine that reads technical engineering drawings and extracts dimensions, tolerances, GD&T, materials and threads into structured data in seconds. Tribus built the interface that lets manufacturing and procurement teams upload drawings, review the extractions and wire the results straight into their own systems — no templates, no training data.",
    platforms: ["Web"],
    industry: "Manufacturing",
    tech: ["React", "Python", "AI"],
    accent: "blue",
    year: 2024,
    featured: false,
  },
  {
    slug: "edu-sport",
    name: "Edu-Sport",
    tagline: "Where education meets the field.",
    description:
      "A platform blending learning and sport — organising courses, sessions and progress for students, coaches and clubs alike.",
    platforms: ["Web"],
    industry: "Education",
    tech: ["PHP", "WordPress"],
    accent: "amber",
    year: 2023,
    featured: false,
  },
  {
    slug: "covasna-media",
    name: "Covasna Media",
    tagline: "A modern home for local media.",
    description:
      "A fast, content-rich publishing platform delivering regional news and media with a clean reading experience across devices.",
    platforms: ["Web"],
    industry: "Media & Publishing",
    tech: ["Next.js", "Strapi", "PostgreSQL", "Railway"],
    accent: "teal",
    year: 2024,
    featured: false,
  },
  {
    slug: "vic",
    name: "VIC",
    tagline: "Connecting NGOs with people who want to help.",
    description:
      "A volunteering platform built for Code for Romania / Commit Global that links NGOs with volunteers — discover and join organisations, sign up for open events, log volunteering hours and track your impact. In 2026 Tribus rebuilt the mobile app around a new design (VIC 2.0): a bold visual identity, an impact dashboard, events, hours approval and organisation profiles, in Romanian and English.",
    platforms: ["Web", "Mobile"],
    industry: "Civic Tech",
    tech: ["React", "React Native", "NestJS", "PostgreSQL"],
    accent: "amber",
    year: 2026,
    featured: true,
    link: "https://play.google.com/store/apps/details?id=org.commitglobal.vic",
    metrics: [
      { value: 2, suffix: "k+", label: "Active volunteers" },
      { value: 150, suffix: "+", label: "Organisations" },
    ],
  },
  {
    slug: "hexret",
    name: "Hexret",
    tagline: "Your daily dose of cybersecurity.",
    description:
      "A cybersecurity training app for developers, students and security professionals, built by Tribus for Onexploit Security Labs. Users practise on real code, configurations and logs — spot the vulnerable line, flag the misconfiguration, build the payload — in short lessons and drills, then test themselves in ranked one-on-one duels and seasonal leaderboards. Live on the web, iOS and Android, with a Pro subscription.",
    platforms: ["Web", "Mobile"],
    industry: "Cybersecurity",
    tech: ["React Native", "Expo", "React", "NestJS", "Prisma", "PostgreSQL", "RevenueCat", "DigitalOcean"],
    accent: "teal",
    year: 2026,
    featured: true,
    link: "https://hexret.com/",
  },
  {
    slug: "pinpoint-arcade",
    name: "Pinpoint Arcade",
    tagline: "Five places a day. How close can you get?",
    description:
      "Tribus's own daily geography game: everyone gets the same five places each day — cities, landmarks, lakes and mountains — and drops a pin on the world map to see how many kilometres off they were. Flags and music modes, live duels against real players, a journey map, streaks, leagues and a collectible mascot keep people coming back. Built and run end to end by Tribus, on iOS, Android and the web.",
    platforms: ["Mobile", "Web"],
    industry: "Gaming",
    tech: ["React Native", "Expo", "Mapbox", "NestJS", "Prisma", "PostgreSQL"],
    accent: "amber",
    year: 2026,
    featured: false,
    link: "https://play.google.com/store/apps/details?id=com.tribustech.pinpoint",
  },
  {
    slug: "crestem-ong",
    name: "Creștem ONG",
    tagline: "Organisational development for Romanian NGOs.",
    description:
      "The new Creștem.ONG platform for Code for Romania: Romania's first platform dedicated to the development of non-profit organisations. NGOs assess themselves against a 10-dimension organisational development matrix, get matched to resources from a library of 100+ articles, tools and templates, and join development programmes run with funders. Tribus rebuilt the platform end to end, from the public site and library to member accounts and the evaluation flow.",
    platforms: ["Web"],
    industry: "Civic Tech",
    tech: ["Next.js", "React", "Strapi", "PostgreSQL", "AWS S3", "Vercel", "Railway"],
    accent: "blue",
    year: 2026,
    featured: false,
  },
  {
    slug: "recorder-security-review",
    name: "Recorder — Security Review",
    tagline: "A white-box security review of a newsroom's web and mobile apps.",
    description:
      "A white-box security review of Recorder's WordPress platform and its native Android and iOS apps, across production and staging — source code, shop and donation payments, configuration and deployment. Tribus combined automated static analysis, AI-assisted review with a frontier model and manual triage: every scanner and AI result was verified by hand before it was reported, and a retest after remediation was included.",
    platforms: ["Web", "Mobile"],
    industry: "Cybersecurity",
    tech: ["Static analysis", "AI-assisted review", "OWASP ASVS", "OWASP MASVS", "WordPress", "Swift", "Kotlin"],
    accent: "indigo",
    year: 2026,
    featured: false,
  },
  {
    slug: "silent-auction",
    name: "Silent Auction",
    tagline: "Bidding for good causes, made effortless.",
    description:
      "A live auction platform for fundraising events — real-time bidding, item catalogues and seamless checkout that keep guests engaged and donations flowing.",
    platforms: ["Web"],
    industry: "Events & Fundraising",
    tech: ["React", "Supabase"],
    accent: "coral",
    year: 2024,
    featured: true,
  },
  {
    slug: "recorder",
    name: "Recorder",
    tagline: "Independent journalism, in your pocket.",
    description:
      "The website and mobile apps for Recorder — Romania's independent investigative newsroom. Tribus inherited both the iOS and Android apps and is now their active developer and maintainer — shipping new features and treating security as paramount. Readers follow documentaries, daily news and investigations across web and mobile, with fine-grained notification controls to keep up with the stories that matter. We also ran penetration testing to keep the platform untouchable.",
    platforms: ["Web", "Mobile"],
    industry: "Media & Publishing",
    tech: ["Swift", "Kotlin", "PHP", "MariaDB", "Penetration Testing"],
    accent: "coral",
    year: 2024,
    featured: true,
    link: "https://apps.apple.com/ro/app/recorder-ro/id6736685252",
    testimonial: {
      quote:
        "Their project management approach has contributed significantly to the success and smooth execution of our projects.",
      author: "Marian Ciubuc",
      role: "Digital Strategist, Asociația Recorder Community",
    },
  },
  {
    slug: "ssm-holding",
    name: "SSM Holding",
    tagline: "Health & safety inspections, from site visit to signed report.",
    description:
      "A field app for SSM Holding's occupational health & safety (SSM/PSI) inspectors. They schedule client visits, work through structured compliance checklists — marking each criterion present or missing with mandatory photo evidence and flagging the fines a gap carries — then capture handwritten signatures from both parties on-site and generate the official inspection report (proces-verbal) to share in a tap. A built-in recognition system lets teams award points, climb a leaderboard and redeem perks, while admins manage the catalogue. Tasks, calendar and client management tie the day together.",
    platforms: ["Mobile"],
    industry: "Health & Safety",
    tech: ["React Native", ".NET", "PostgreSQL", "Azure"],
    accent: "indigo",
    year: 2025,
    featured: true,
    link: "https://apps.apple.com/ro/app/ssm-holding/id6757382676",
  },
  {
    slug: "european-youth-foundation",
    name: "European Youth Foundation",
    tagline: "A grant management system for the Council of Europe.",
    description:
      "A grant-management platform for the Council of Europe's European Youth Foundation — youth NGOs discover calls for proposals, apply for grants and study sessions, and manage projects from application to reporting through a single dashboard.",
    platforms: ["Web"],
    industry: "Public Sector",
    tech: ["Angular", ".NET", "SQL Server"],
    accent: "blue",
    year: 2026,
    featured: true,
  },
  {
    slug: "safefield",
    name: "SafeField",
    tagline: "Occupational-safety compliance, without the paperwork.",
    description:
      "A web platform for Net Team to manage SSM (occupational health & safety) — issue and track digital safety passports per employee, manage companies and reference data, and stay ahead of expiries with a compliance dashboard.",
    platforms: ["Web"],
    industry: "Enterprise",
    tech: ["React", "NestJS", "PostgreSQL"],
    accent: "blue",
    year: 2026,
    featured: true,
  },
  {
    slug: "armenia-refugee-support",
    name: "Armenia Refugee Support",
    tagline: "A service map for people who need it most.",
    description:
      "A civic-tech platform helping refugees in Armenia find the services they need — legal aid, social support and more — through an accessible, searchable service map.",
    platforms: ["Web"],
    industry: "Civic Tech",
    tech: ["Next.js", "Strapi", "PostgreSQL", "Railway"],
    accent: "blue",
    year: 2024,
    featured: false,
    link: "https://armenia-service-map.vercel.app",
  },
  {
    slug: "ptsd-help",
    name: "PTSD Help",
    tagline: "Tools to regain calm and control.",
    description:
      "A mental-health support app for people living with PTSD, built in collaboration with Code for Romania. It pairs symptom tracking with guided coping tools — a distress meter, muscle-relaxation and meditation sessions, and inspirational content — so users can find the right instrument for whatever they're feeling in the moment.",
    platforms: ["Mobile"],
    industry: "Health & Wellness",
    tech: ["React Native", "Amazon S3"],
    accent: "blue",
    year: 2024,
    featured: true,
  },
  {
    slug: "practice4good",
    name: "Practice4Good",
    tagline: "Internships at NGOs, made discoverable.",
    description:
      "A platform — built for Commit Global — that connects students and recent graduates with practice and internship programmes at Romanian NGOs. Users search opportunities by faculty, duration and field, while organisations post and manage their listings.",
    platforms: ["Web"],
    industry: "Civic Tech",
    tech: ["React", "NestJS", "PostgreSQL", "AWS"],
    accent: "amber",
    year: 2023,
    featured: false,
    link: "https://www.practice4good.ro/",
  },
  {
    slug: "centru-civic",
    name: "Centru Civic",
    tagline: "Every civil-society service, in one place.",
    description:
      "A directory — built for Commit Global — that centralises the services Romanian NGOs offer to citizens. People search by need, domain and beneficiary to find the right support, turning a fragmented sector into a single, searchable resource.",
    platforms: ["Web"],
    industry: "Civic Tech",
    tech: ["React", "NestJS", "PostgreSQL", "AWS"],
    accent: "amber",
    year: 2023,
    featured: false,
    link: "https://www.centrucivic.ro/",
  },
  {
    slug: "rundezvous",
    name: "Rundezvous",
    tagline: "Where the running community meets coffee culture.",
    description:
      "An e-commerce store for Rundezvous — a running hub and coffee shop. Customers browse merchandise, footwear and apparel across a fast, image-led storefront with full cart and checkout.",
    platforms: ["Web"],
    industry: "E-commerce",
    tech: ["Shopify", "Liquid", "JavaScript"],
    accent: "blue",
    year: 2024,
    featured: false,
    link: "https://rundezvous.ro/",
  },
  {
    slug: "pescarmania",
    name: "PescarMania",
    tagline: "Premium gear for performance fishing.",
    description:
      "An e-commerce store for PescarMania — premium fishing equipment. A deep, well-organised catalogue spans carp, feeder and predator fishing, baits, luggage, clothing, camping and boats, with wishlists, promotions and secure online payment.",
    platforms: ["Web"],
    industry: "E-commerce",
    tech: ["Shopify", "Liquid", "JavaScript"],
    accent: "coral",
    year: 2026,
    featured: false,
    link: "https://pescarmania.ro/",
  },
  {
    slug: "wwf",
    name: "WWF — Green Public Procurement",
    tagline: "Local, quality food on public plates.",
    description:
      "A campaign page built for WWF Romania — promoting green public procurement to bring local, quality produce into Romania's public catering. We designed and built this page within the wwf.ro site.",
    platforms: ["Web"],
    industry: "Sustainability",
    tech: ["WordPress", "PHP", "JavaScript"],
    accent: "green",
    year: 2025,
    featured: false,
    link: "https://wwf.ro/ce-facem/achiziii-publice-verzi-hrana/",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function featuredProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function allIndustries(): string[] {
  return Array.from(new Set(projects.map((p) => p.industry))).sort();
}

export function allTech(): string[] {
  return Array.from(new Set(projects.flatMap((p) => p.tech))).sort();
}

export function allPlatforms(): Platform[] {
  const order: Platform[] = ["Web", "Mobile", "Cross-platform"];
  const present = new Set(projects.flatMap((p) => p.platforms));
  return order.filter((p) => present.has(p));
}

export const accents: Accent[] = [
  "teal",
  "indigo",
  "coral",
  "amber",
  "blue",
  "green",
];
