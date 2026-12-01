import stylcon from "../imgs/stylcon.png";
import filedrive from "../imgs/filedrive.png";
import moviebox from "../imgs/MovieBox.png";
import firstCollections from "../imgs/first-collections.png";

// `hue` drives the generated cover for projects without a screenshot.
// Add `img`, `url` or `github` to any entry and the card picks them up.
export const projects = [
  {
    name: "NkiruFlow",
    tagline: "Workflow automation for organisations",
    description:
      "Centralises document management and multi-stage task approvals, with granular role-based access, custom task types, audit trails, paid subscriptions and a real-time chat microservice kept in sync over SQS.",
    stack: ["Next.js", "NestJS", "MySQL", "Redis", "Socket.IO", "AWS"],
    role: "Full-stack",
    hue: 152,
  },
  {
    name: "Nkiru Core",
    tagline: "Virtual receptionist platform",
    description:
      "Gives businesses a dedicated virtual receptionist: call extensions, support tickets, AI-parsed FAQs, email bridging and Paystack billing, across a Next.js customer app and a NestJS API.",
    stack: ["Next.js", "NestJS", "MongoDB", "Claude API", "Paystack"],
    role: "Full-stack contributor",
    hue: 198,
  },
  {
    name: "StackUp",
    tagline: "Fashion reseller platform",
    description:
      "Lets people earn from fashion without owning a store. A marketing site and reseller dashboard with tiers, referrals, leaderboards, courses and orders, plus a separately deployed super-admin app and API.",
    stack: ["Nuxt", "Vue", "NestJS", "MongoDB", "Tailwind"],
    role: "Solo full-stack",
    hue: 32,
  },
  {
    name: "Sure Fund",
    tagline: "Lending platform API",
    description:
      "Backend for short-term Naira lending, serving a borrower mobile app and a staff dashboard with isolated auth, integer-kobo money handling, scheduled jobs, payment webhooks and reconciliation.",
    stack: ["NestJS", "MongoDB", "TypeScript", "Swagger"],
    role: "Backend",
    hue: 268,
  },
  {
    name: "Stylcon Marketplace",
    tagline: "Fashion production assistant",
    description:
      "Led the platform end to end: a pixel-perfect Next.js interface, a design workflow with draft saving, and order and profile dashboards tuned for high traffic.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    role: "Full-stack",
    img: stylcon,
    url: "https://stylconmarketplace.com/",
  },
  {
    name: "FileDrive",
    tagline: "File storage and collaboration",
    description:
      "Upload, organise and share files, and collaborate on them with others.",
    stack: ["Next.js", "TypeScript", "Convex", "Clerk"],
    img: filedrive,
    url: "https://file-drive-gamma.vercel.app/",
    github: "https://github.com/VictorIdowu/file-drive",
  },
  {
    name: "First Collections",
    tagline: "E-commerce storefront",
    description: "A responsive storefront for browsing and buying products.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    img: firstCollections,
    url: "https://first-collections.vercel.app/",
    github: "https://github.com/theCephas/first-collection",
  },
  {
    name: "MovieBox",
    tagline: "Search and discover movies",
    description: "Browse trending titles and search a movie database.",
    stack: ["React", "Tailwind"],
    img: moviebox,
    url: "https://moneybox-swart.vercel.app/",
    github: "https://github.com/VictorIdowu/MoneyBox",
  },
];
