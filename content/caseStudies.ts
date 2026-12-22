import type { CaseStudyContent } from "./types";

/**
 * Per-project case study: the context, the goal, what Tribus built and the
 * outcome. Written from the project code, specs and delivery history.
 * Outcomes only quote numbers we can stand behind; everything else is
 * qualitative on purpose.
 */
export const caseStudies: Record<string, CaseStudyContent> = {
  bluvi: {
    challenge: {
      title: "Fishing in Romania still ran on phone calls and paper",
      body: "Anglers found lakes by word of mouth, booked by phone and followed competitions on scraps of paper pinned to a board. Lake owners and organisers had no simple way to fill their stands, run a contest or reach the people who fish.",
    },
    goal: {
      title: "One app for everything around a fishing trip",
      body: "Give anglers a single place to discover lakes, book, enter competitions and follow live results, and give lake operators and organisers the tools to run all of it without spreadsheets.",
    },
    built: {
      title: "A consumer app, an operator back office and a live competition engine",
      body: "An Expo / React Native app for iOS and Android with lake discovery, reviews, facilities and species; competition registration with sectors, stands, live weighing and rankings; personal fishing sessions, follows and chat. Behind it: a Strapi 5 backend on PostgreSQL, an operator web app for lake owners, a web client and push notifications.",
    },
    outcome: {
      title: "A growing community, built and run by Tribus",
      body: "Bluvi is Tribus's own product: we design, build, release and operate it end to end, and it hosts live competitions on lakes across Romania every season.",
    },
  },
  "secom-professional": {
    challenge: {
      title: "Product knowledge stuck in brochures and sales visits",
      body: "Secom's range of supplements and health products is large and detailed, and doctors and pharmacists need precise, trustworthy information to recommend it. That information lived in printed materials and in the heads of the field team.",
    },
    goal: {
      title: "Put the full range in every specialist's pocket",
      body: "A professional-only reference that lets doctors and pharmacists find the right product by system or condition, read detail tailored to their specialisation and come back to their favourites.",
    },
    built: {
      title: "A professional reference app with a content back office",
      body: "A React Native app for iOS and Android with search by system and condition, specialisation-aware product pages and favourites, fed by a Strapi CMS that Secom's team updates themselves. Tribus also supports Secom's website, middleware and integrations under a monthly support agreement.",
    },
    outcome: {
      title: "Live in the stores and still growing",
      body: "The app is live on iOS and Android and keeps evolving in a continuous-development phase alongside Secom's e-commerce work.",
    },
  },
  clubo: {
    challenge: {
      title: "A premium club run on email and WhatsApp",
      body: "Super Brain Clubs (CEO Clubs Romania) organises meetings, events and partner benefits for business leaders. Invitations, RSVPs and member perks were scattered across email threads and chats.",
    },
    goal: {
      title: "A members-only home for the club",
      body: "Let members discover meetings, RSVP in a tap, use partner benefits and find each other, while giving the club team one place to manage it all.",
    },
    built: {
      title: "A members app and the CRM behind it",
      body: "A React Native app with events and RSVPs, partner benefits and rich member profiles, a .NET backend on MySQL with Firebase notifications, and a CRM web app for the club team. Version 2 rebuilt the experience on the same foundations.",
    },
    outcome: {
      title: "A long-term product partnership",
      body: "Tribus has built and supported the club's app since 2023, first through a partner agency and now directly, with an ongoing support contract.",
    },
  },
  votemonitor: {
    challenge: {
      title: "Election observation on paper is slow and easy to dispute",
      body: "Independent observers used paper forms to record what they saw at polling stations. Reports arrived late, were hard to aggregate and could not show irregularities while they were happening.",
    },
    goal: {
      title: "Real-time, structured reports from every polling station",
      body: "Give observers a simple mobile tool to fill in standardised forms, attach evidence and send it instantly, and give coordinators a live view of what is happening across the country.",
    },
    built: {
      title: "The observer app, in partnership with Commit Global",
      body: "Tribus worked with Commit Global (formerly Code for Romania) on the React Native observer app: polling-station selection, form filling with offline support, notes and photo evidence, synced to a .NET and PostgreSQL backend on AWS.",
    },
    outcome: {
      title: "Used by observation missions in more than ten countries",
      body: "VoteMonitor has been deployed by independent observation missions across more than ten countries, covering hundreds of polling stations per election.",
    },
  },
  arhiv360: {
    challenge: {
      title: "Physical archives that nobody can search",
      body: "Companies are legally required to keep documents for years, sometimes decades. Arhivarul din Firma Ta stores and manages those archives for its clients, and every dossier, box and shelf had to be tracked by hand.",
    },
    goal: {
      title: "Every dossier findable in seconds",
      body: "Digitise the whole archive workflow: nomenclatures and retention periods, dossiers and boxes, warehouse locations, labels and requests, so the team and its clients can find anything instantly.",
    },
    built: {
      title: "An archive management ERP, built and supported since 2023",
      body: "A React and NestJS platform on PostgreSQL and AWS: nomenclatures with retention periods of up to 100 years, dossiers and boxes with printed labels that a scan resolves anywhere in the app, batch moves between boxes, warehouse storage, inventory workers and imports from legacy registers.",
    },
    outcome: {
      title: "The system the business runs on",
      body: "Arhiv360 is in daily production use, with regular releases (v2.8 in November 2026) and an ongoing monthly support agreement.",
    },
  },
  juke: {
    challenge: {
      title: "One person controls the music, everyone else waits",
      body: "At parties, bars and offices the playlist belongs to whoever holds the phone. Everyone else has opinions and no way to act on them.",
    },
    goal: {
      title: "Let the room choose what plays next",
      body: "A shared jukebox where guests join from their own phones, add songs to the queue and vote them up or down.",
    },
    built: {
      title: "A real-time social jukebox",
      body: "A React Native app and web client with rooms, a live queue and voting, backed by a Node.js server and Supabase for real-time updates.",
    },
    outcome: {
      title: "A working product and a reusable real-time core",
      body: "Juke was built and run as a Tribus product in 2023, and the real-time experience we built for it carries straight into our live event and voting apps.",
    },
  },
  "neuro-performance": {
    challenge: {
      title: "Programmes that lived on paper questionnaires",
      body: "Neuro Performant runs cognitive and physical performance programmes. Assessments, questionnaires and progress tracking were done manually, session by session.",
    },
    goal: {
      title: "Digital programmes with measurable progress",
      body: "Let clients complete assessments and follow structured programmes from their phone, and let coaches see progress over time.",
    },
    built: {
      title: "A questionnaire app, a web platform and wearable data",
      body: "A React Native questionnaire app, a web client and a NestJS backend, with work on bringing in health data from Garmin wearables.",
    },
    outcome: {
      title: "Programmes that run on a phone",
      body: "Clients complete their assessments and follow their programmes in the app, and coaches work from the data instead of paper forms.",
    },
  },
  "event-apps": {
    challenge: {
      title: "Brand events need something people actually use",
      body: "Agencies running conferences and open-doors days for big brands want interactive moments: a challenge, a quiz, a vote, a smoother coffee queue. Each one is needed for a single day, on a fixed date, with no room for slip.",
    },
    goal: {
      title: "Small, branded apps, live in weeks",
      body: "Design and ship single-purpose apps that guests use on their own phones or on kiosks, branded to the event, and reliable on the day.",
    },
    built: {
      title: "A family of event micro-apps",
      body: "A timed tech-puzzle challenge with personality results and a prize draw; a coffee-ordering kiosk app; QR check-in for open-doors days; live agree/disagree audience voting; quiz apps and a silent auction. Built with Angular, Ionic and Capacitor or React, on Firebase for real-time data.",
    },
    outcome: {
      title: "Delivered on the day, every time",
      body: "Each app went live for its event on schedule, for a multinational bank's tech hub and other brands, through our events-agency partner. This is a format we can repeat quickly for any event.",
    },
  },
  "tattoo-app": {
    challenge: {
      title: "Finding the right artist is guesswork",
      body: "People looking for a tattoo browse scattered Instagram accounts and message studios one by one to ask about style, price and availability.",
    },
    goal: {
      title: "Discover, compare and book in one place",
      body: "A marketplace where people browse artists by style and portfolio and book an appointment directly.",
    },
    built: {
      title: "A mobile marketplace",
      body: "A mobile app with artist portfolios, style discovery and appointment booking.",
    },
    outcome: {
      title: "A marketplace ready for launch",
      body: "We delivered the marketplace app and its booking flow for the client's launch.",
    },
  },
  "ong-hub": {
    challenge: {
      title: "NGOs repeat the same paperwork everywhere",
      body: "Romanian NGOs fill in the same organisational data again and again for every platform, funder and programme, and each tool needs its own account.",
    },
    goal: {
      title: "One identity and profile for every NGO",
      body: "A central hub where an NGO keeps its profile once and uses it to access the civic-tech applications built for the sector.",
    },
    built: {
      title: "Contributions to the ONG Hub platform",
      body: "Tribus worked with Code for Romania on ONG Hub: organisation profiles, user management and the single sign-on that connects NGOs to applications such as VIC.",
    },
    outcome: {
      title: "The backbone of a civic-tech ecosystem",
      body: "ONG Hub is the shared entry point for Code for Romania's applications for NGOs, including the VIC volunteering platform we build.",
    },
  },
  werk24: {
    challenge: {
      title: "Engineering drawings are read by hand",
      body: "Manufacturers and buyers receive technical drawings as PDFs and images. Someone has to read every dimension, tolerance, thread and material by eye and type it into a quote or an ERP.",
    },
    goal: {
      title: "Make an AI drawing reader easy to use",
      body: "Werk24's AI extracts the data automatically. The product needed an interface that lets manufacturing and procurement teams upload, review and use the results, and connect them to their systems.",
    },
    built: {
      title: "The web platform around the AI engine",
      body: "The upload and review experience for drawings, extracted dimensions, tolerances, GD&T, materials and threads, plus onboarding and integration flows, for Werk24 and its manufacturing partners.",
    },
    outcome: {
      title: "From drawing to structured data in seconds",
      body: "Teams go from a drawing to usable data in seconds, with no templates and no training data, and plug the results straight into their own tools.",
    },
  },
  "edu-sport": {
    challenge: {
      title: "Sport education run on spreadsheets",
      body: "Clubs and coaches organising courses and training sessions tracked groups, attendance and progress in spreadsheets and chat groups.",
    },
    goal: {
      title: "One platform for students, coaches and clubs",
      body: "Organise courses and sessions, keep track of attendance and progress, and keep everyone informed.",
    },
    built: {
      title: "A sport-education platform",
      body: "A WordPress platform for managing courses, sessions, groups and progress for students, coaches and clubs.",
    },
    outcome: {
      title: "Less admin, more training",
      body: "Coaches and clubs moved course organisation and progress tracking into one shared tool.",
    },
  },
  "covasna-media": {
    challenge: {
      title: "A regional newsroom on an ageing site",
      body: "Covasna Media publishes regional news every day. The old site was slow, hard to edit and not built for readers on phones.",
    },
    goal: {
      title: "A fast, modern home for local news",
      body: "A reading experience that loads quickly on any device and a CMS that editors can publish from without friction.",
    },
    built: {
      title: "A headless publishing platform",
      body: "A Strapi CMS for the editorial team and a fast, content-rich front end, plus ongoing development under the client's group, which also includes the Rundezvous store.",
    },
    outcome: {
      title: "A platform the newsroom publishes on every day",
      body: "The newsroom publishes daily on the new platform, and Tribus continues to develop it.",
    },
  },
  vic: {
    challenge: {
      title: "Volunteering ran on spreadsheets and goodwill",
      body: "NGOs managed volunteers in spreadsheets: who signed up, for what, and how many hours they did. Volunteers had no single place to find opportunities or prove their contribution.",
    },
    goal: {
      title: "A volunteer assistant for NGOs and volunteers",
      body: "Help NGOs manage their volunteers, events and documents, and give volunteers one app to find organisations, join events and log their hours.",
    },
    built: {
      title: "VIC 2.0: a redesigned app on a proven platform",
      body: "For Code for Romania / Commit Global, Tribus first built and then rebuilt VIC: a React Native app with an impact dashboard, events, hours submission and approval, organisation profiles and documents, a React web app for NGOs and a NestJS / PostgreSQL backend, connected to ONG Hub. The 2026 rebuild brought a new visual identity and sign-in without passwords, in Romanian and English.",
    },
    outcome: {
      title: "Thousands of volunteers, hundreds of organisations",
      body: "VIC is used by more than 2,000 active volunteers across more than 150 organisations, and VIC 2.0 launched in 2026.",
    },
  },
  hexret: {
    challenge: {
      title: "Security knowledge fades without practice",
      body: "Developers and security people learn from courses and docs, then forget most of it. Real practice usually needs a lab, setup time and a lot of motivation.",
    },
    goal: {
      title: "A daily habit of hands-on security practice",
      body: "Make cybersecurity practice as quick and addictive as a language app: short, real exercises on code, configs and logs, on any device, with a reason to come back every day.",
    },
    built: {
      title: "A cross-platform training product, end to end",
      body: "For Onexploit Security Labs, Tribus built Hexret: an Expo / React Native app for iOS and Android, a React web app, a NestJS and Prisma backend on PostgreSQL, a CMS for content, lessons, drills and campaigns, ranked one-on-one duels, seasonal leaderboards and a Pro subscription through RevenueCat, hosted on DigitalOcean.",
    },
    outcome: {
      title: "Live on web, iOS and Android",
      body: "Hexret launched in 2026 on all three platforms with a paid Pro tier, and Tribus continues to develop it.",
    },
  },
  "pinpoint-arcade": {
    challenge: {
      title: "Geography games are either too easy or too long",
      body: "Most map games are a one-off quiz or a long session. We wanted a daily ritual: a few minutes, the same puzzle for everyone, and something to compare with friends.",
    },
    goal: {
      title: "A daily game people come back to",
      body: "Five places a day, scored by distance, with streaks, leagues and live play to keep players returning.",
    },
    built: {
      title: "A game built and run entirely by Tribus",
      body: "An Expo / React Native app with Mapbox maps, a NestJS and Prisma backend on PostgreSQL, an admin back office for daily puzzles and content, flags and music modes, live duels, a journey map, a collectible mascot and a Plus subscription, on iOS, Android and the web.",
    },
    outcome: {
      title: "A new game every day",
      body: "A fresh daily game has gone out every day since launch in 2026, and the game is live on iOS, Android and the web.",
    },
  },
  "crestem-ong": {
    challenge: {
      title: "NGOs know they need to grow, not where to start",
      body: "Small and mid-size NGOs struggle with governance, finances, fundraising and communication, and rarely have the time to diagnose themselves or find the right resources.",
    },
    goal: {
      title: "A clear diagnosis and the right resources",
      body: "Give NGOs a free self-assessment across their key organisational areas, then match them to resources and development programmes that fit their gaps.",
    },
    built: {
      title: "A rebuilt platform for Code for Romania",
      body: "A Next.js front end with a public site, resource library, member accounts and the evaluation flow, on a Strapi and PostgreSQL backend with AWS storage and email.",
    },
    outcome: {
      title: "Relaunched in 2026",
      body: "The new platform is live, bringing the evaluation, the resource library and the development programmes together in one place.",
    },
  },
  "recorder-security-review": {
    challenge: {
      title: "A newsroom is a target",
      body: "Recorder is an independent investigative newsroom funded by its readers. Its website, shop, donations and mobile apps handle payments and personal data, and an incident would hurt both readers and reporting.",
    },
    goal: {
      title: "Find what an attacker would find, first",
      body: "Review the source code, configuration and deployment of the WordPress platform and the native apps, with the donation and payment flows first.",
    },
    built: {
      title: "A white-box review in three layers",
      body: "Automated static analysis, AI-assisted review of logic and data flows with a frontier model, and manual triage by the tester. Every scanner and AI result was verified by hand before reporting, against OWASP ASVS and MASVS, followed by a retest of the fixes.",
    },
    outcome: {
      title: "Verified findings and fixes",
      body: "Recorder received a report with verified, prioritised findings and remediation guidance, and the fixes are being shipped by the Tribus team that maintains the platform.",
    },
  },
  "silent-auction": {
    challenge: {
      title: "Paper bid sheets slow down charity auctions",
      body: "At fundraising events, guests write bids on paper next to each item. It is hard to follow, easy to miss an outbid, and the organisers tally everything by hand at the end.",
    },
    goal: {
      title: "Live bidding from every guest's phone",
      body: "Let guests browse items and bid from their phones with instant outbid updates, and close the auction cleanly.",
    },
    built: {
      title: "A real-time auction web app",
      body: "A React web app on Supabase with an item catalogue, live bidding, outbid notifications and an organiser view, delivered for corporate fundraising events.",
    },
    outcome: {
      title: "Smoother events, more engagement",
      body: "Guests bid throughout the evening instead of at one table, and organisers have the results the moment bidding closes.",
    },
  },
  recorder: {
    challenge: {
      title: "Inherited apps for a newsroom that cannot go down",
      body: "Recorder's iOS and Android apps and its website were built by others. The newsroom needed a team to take them over, keep them secure and keep shipping.",
    },
    goal: {
      title: "A dependable product and security partner",
      body: "Maintain and evolve the website and native apps, with security treated as paramount.",
    },
    built: {
      title: "Ongoing development of web and native apps",
      body: "Tribus maintains the native Swift and Kotlin apps and the WordPress platform: documentaries, daily news and investigations, fine-grained notification preferences, shop and donations, plus a site redesign and a full security review.",
    },
    outcome: {
      title: "A partner since 2024",
      body: "Tribus has supported Recorder continuously since 2024 under a monthly support agreement.",
    },
  },
  "ssm-holding": {
    challenge: {
      title: "Inspections on paper, reports typed up later",
      body: "SSM Holding's health-and-safety inspectors visited clients with printed checklists, took photos on their phones and typed up the official report back at the office.",
    },
    goal: {
      title: "Finish the inspection, and the report, on-site",
      body: "Give inspectors one app to plan visits, run structured checklists with evidence, collect signatures and issue the report before they leave.",
    },
    built: {
      title: "A field app with reports, signatures and recognition",
      body: "A React Native app with a .NET backend on PostgreSQL and Azure: visit scheduling, compliance checklists with mandatory photo evidence and fine flags, handwritten signatures from both parties, generated inspection reports, tasks, calendar, client management and a points-and-perks recognition system for the team.",
    },
    outcome: {
      title: "Live in the App Store",
      body: "Inspectors use the app in the field to issue reports on the spot, released in 2025 and maintained by Tribus.",
    },
  },
  "european-youth-foundation": {
    challenge: {
      title: "Grant management across many tools",
      body: "The Council of Europe's European Youth Foundation funds youth NGOs across Europe. Registration, calls for proposals, assessment and reporting ran across separate systems and a lot of email.",
    },
    goal: {
      title: "One Grant Management System",
      body: "A single platform for NGO registration and validation, grant calls, applications, assessment and project reporting, for NGOs and EYF staff alike.",
    },
    built: {
      title: "A full grant-management platform",
      body: "From a functional specification written with the client, Tribus built the GMS: NGO self-registration with saved drafts and approval, grant and call creation, concept-note and full-application assessment, and project management to reporting, in Angular and .NET on SQL Server, with a security review before launch.",
    },
    outcome: {
      title: "Delivered by milestones",
      body: "The platform is delivered in milestone phases agreed with the Council of Europe, with construction phases running through 2026.",
    },
  },
  safefield: {
    challenge: {
      title: "Safety passports tracked in spreadsheets",
      body: "Net Team's telecom field workers each need valid health-and-safety (SSM) training and documents. Tracking who is cleared, for what, and until when was manual.",
    },
    goal: {
      title: "Always know who is cleared to work",
      body: "A digital SSM passport per employee with expiries and a compliance view across companies.",
    },
    built: {
      title: "A compliance web platform",
      body: "A React and Vite front end with a NestJS backend on PostgreSQL: digital passports, companies, reference data and a compliance dashboard that flags upcoming expiries.",
    },
    outcome: {
      title: "In production, with maintenance",
      body: "SafeField went live in 2026 and Tribus maintains it under a monthly agreement.",
    },
  },
  "armenia-refugee-support": {
    challenge: {
      title: "Refugees could not find the help that existed",
      body: "After the 2023 displacement, many organisations in Armenia offered legal, social and medical help, but refugees had no simple way to find the right one.",
    },
    goal: {
      title: "A searchable map of services",
      body: "One accessible place to find services by need and location, in the languages refugees speak.",
    },
    built: {
      title: "A service map for Commit Global",
      body: "A multilingual web service map with search and filters by service type and location, built with Commit Global.",
    },
    outcome: {
      title: "Live and public",
      body: "The service map is live and helps people reach legal aid, social support and other services.",
    },
  },
  "ptsd-help": {
    challenge: {
      title: "Help is needed in the moment, not at the next appointment",
      body: "People living with PTSD face difficult moments between therapy sessions, often with no tool at hand.",
    },
    goal: {
      title: "The right coping tool, right now",
      body: "A free app that helps users understand how they feel and pick an exercise that helps in that moment.",
    },
    built: {
      title: "A mental-health support app with Code for Romania",
      body: "A mobile app with symptom tracking, a distress meter, muscle relaxation and meditation sessions and inspirational content, designed with mental-health specialists.",
    },
    outcome: {
      title: "Free support in people's pockets",
      body: "The app is available for free and Tribus continues to work on it with Code for Romania.",
    },
  },
  practice4good: {
    challenge: {
      title: "Students and NGOs could not find each other",
      body: "Students need internships for their degrees; NGOs need help. There was no common place to post and find practice programmes.",
    },
    goal: {
      title: "A marketplace for internships at NGOs",
      body: "Let students search programmes by faculty, duration and field, and let NGOs post and manage them.",
    },
    built: {
      title: "A search and listings platform for Commit Global",
      body: "A web platform with searchable programmes and NGO listing management.",
    },
    outcome: {
      title: "Live for students and NGOs",
      body: "Practice4Good is live and connects students with practice programmes at Romanian NGOs.",
    },
  },
  "centru-civic": {
    challenge: {
      title: "Civil-society services were impossible to find",
      body: "Romanian NGOs offer thousands of services to citizens, from legal aid to social support, but they were spread across individual websites.",
    },
    goal: {
      title: "One searchable directory",
      body: "Let anyone find the right service by need, domain and type of beneficiary.",
    },
    built: {
      title: "A national directory for Commit Global",
      body: "A searchable web directory of NGO services, fed by the organisations themselves.",
    },
    outcome: {
      title: "Live and public",
      body: "Centru Civic is live and turns a fragmented sector into a single resource.",
    },
  },
  rundezvous: {
    challenge: {
      title: "A running hub that needed to sell online",
      body: "Rundezvous is a running community and coffee shop. Its gear and merchandise were only sold in person.",
    },
    goal: {
      title: "A store as good-looking as the shop",
      body: "A fast, image-led online store that matches the brand and is easy for the team to run.",
    },
    built: {
      title: "A Shopify storefront",
      body: "A Shopify store with merchandise, footwear and apparel, full cart and checkout, set up so the team can manage products themselves.",
    },
    outcome: {
      title: "Selling online",
      body: "The store is live and part of the client's group, alongside Covasna Media.",
    },
  },
  pescarmania: {
    challenge: {
      title: "Thousands of products from a dozen suppliers",
      body: "PescarMania sells premium fishing gear across carp, feeder and predator fishing, baits, clothing, camping and boats. The catalogue came from more than ten suppliers, each with its own CSV or XML feed, format and level of detail.",
    },
    goal: {
      title: "One clean catalogue on a modern store",
      body: "Move the shop to Shopify with every supplier's products imported consistently: variants, images, prices, stock and the right VAT rate, so customers can browse and buy easily.",
    },
    built: {
      title: "A Shopify store and a product import pipeline",
      body: "We processed each supplier feed, cleaned and validated the data, converted prices, variants and attributes to Shopify's format, flagged reduced-VAT products, mapped everything into collections and checked every import for missing images or broken variants. On top: the store setup, filters and online payments.",
    },
    outcome: {
      title: "A full catalogue, live and selling",
      body: "The store runs on Shopify with the suppliers' catalogues imported in a consistent structure, ready to grow as new suppliers are added.",
    },
  },
  wwf: {
    challenge: {
      title: "A policy message that had to reach decision makers",
      body: "WWF Romania campaigns for green public procurement, so that schools, hospitals and other public canteens buy local, quality food.",
    },
    goal: {
      title: "Make the case clearly",
      body: "A campaign page that explains why it matters and how public institutions can do it.",
    },
    built: {
      title: "A campaign page inside wwf.ro",
      body: "We designed and built the page within the existing wwf.ro site.",
    },
    outcome: {
      title: "Live on wwf.ro",
      body: "The page is live and supports WWF's work with public institutions.",
    },
  },
};

export function getCaseStudy(slug: string): CaseStudyContent | undefined {
  return caseStudies[slug];
}
