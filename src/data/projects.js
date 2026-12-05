import stylcon from "../imgs/stylcon.png";
import filedrive from "../imgs/filedrive.png";
import moviebox from "../imgs/MovieBox.png";
import firstCollections from "../imgs/first-collections.png";

// `img` is the site preview: a static import, or a path under /public. The live-site previews in
// /public/previews are 1440×810 captures of each landing page.
// Projects without one fall back to an illustrated cover driven by `hue` and `motif`
// (monstera | tree | goldfish | seedling).
// `color` tints the project's presentation screen in the walk-in office (/office).
// Add `img`, `url` or `github` to any entry and the card and the office pick them up.
export const projects = [
  {
    name: "NkiruFlow",
    tagline: "Workflow automation for organisations",
    description:
      "Centralises document management and multi-stage task approvals, with granular role-based access, custom task types, audit trails, paid subscriptions and a real-time chat microservice kept in sync over SQS.",
    stack: ["Next.js", "NestJS", "MySQL", "Redis", "Socket.IO", "AWS"],
    role: "Full-stack",
    img: "/previews/nkiruflow.jpg",
    url: "https://www.nkiruflow.com/",
    color: "#3b7be8",
  },
  {
    name: "Nkiru Core",
    tagline: "Virtual receptionist platform",
    description:
      "Gives businesses a dedicated virtual receptionist: call extensions, support tickets, AI-parsed FAQs, email bridging and Paystack billing, across a Next.js customer app and a NestJS API.",
    stack: ["Next.js", "NestJS", "MongoDB", "Claude API", "Paystack"],
    role: "Full-stack contributor",
    img: "/previews/nkiru-core.jpg",
    url: "https://www.withnkiru.com/",
    color: "#2f45c9",
  },
  {
    name: "StackUp",
    tagline: "Fashion reseller platform",
    description:
      "Lets people earn from fashion without owning a store. A marketing site and reseller dashboard with tiers, referrals, leaderboards, courses and orders, plus a separately deployed super-admin app and API.",
    stack: ["Nuxt", "Vue", "NestJS", "MongoDB", "Tailwind"],
    role: "Solo full-stack",
    img: "/previews/stackup.jpg",
    url: "https://www.joinstackup.com/",
    color: "#ef5a24",
  },
  {
    name: "Sure Fund",
    tagline: "Lending platform API",
    description:
      "Backend for short-term Naira lending, serving a borrower mobile app and a staff dashboard with isolated auth, integer-kobo money handling, scheduled jobs, payment webhooks and reconciliation.",
    stack: ["NestJS", "MongoDB", "TypeScript", "Swagger"],
    role: "Backend",
    img: "/previews/sure-fund.jpg",
    url: "https://www.getsurefunds.org/",
    color: "#b03a6b",
  },
  {
    name: "Iyoonuoluwa Raji",
    tagline: "Painter's portfolio and 3D exhibition",
    description:
      "A portfolio for a Lagos painter with a walk-through 3D gallery: four series hung along passages off a lobby, third-person walking on keyboard, touch or gamepad, other visitors browsing the work, and every painting viewable up close.",
    stack: ["Next.js", "React Three Fiber", "Three.js"],
    role: "Design & build",
    img: "/previews/iyoonuoluwa-raji.jpg",
    url: "https://dolaporaji.vercel.app/",
    color: "#c8231b",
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
    color: "#d9a03a",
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
    color: "#22b3a6",
  },
  {
    name: "First Collections",
    tagline: "E-commerce storefront",
    description: "A responsive storefront for browsing and buying products.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    img: firstCollections,
    url: "https://first-collections.vercel.app/",
    github: "https://github.com/theCephas/first-collection",
    color: "#e2557a",
  },
  {
    name: "MovieBox",
    tagline: "Search and discover movies",
    description: "Browse trending titles and search a movie database.",
    stack: ["React", "Tailwind"],
    img: moviebox,
    url: "https://moneybox-swart.vercel.app/",
    github: "https://github.com/VictorIdowu/MoneyBox",
    color: "#d93636",
  },
];

// Next.js static imports are objects; /public paths are strings. Three.js and <img> need the URL.
export const imgSrc = (img) => (typeof img === "string" ? img : img?.src);

// "nkiruflow.com": what the browser bar on a preview shows.
export const hostOf = (url) => (url ? new URL(url).host.replace(/^www\./, "") : null);
