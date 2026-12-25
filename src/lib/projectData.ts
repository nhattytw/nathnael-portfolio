/**
 * @copyright 2025 Nathnael Tesfaye Woldekidan
 * Content, not code: excluded from the MIT license. See LICENSE.md.
 */

export interface ProjectMedia {
  screenshots: string[];
  demos: string[];
}

/** How a project may be shared, which decides its badge and links. */
export type ProjectCategory =
  | "founding" // Built as founding engineer, public link
  | "in-house" // Company's own product in production
  | "client" // Client work
  | "internal" // Internal tool (may have an open-source version)
  | "freelance"
  | "academic"
  | "assessment"
  | "personal"; // My own product

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  founding: "Founding Engineer",
  "in-house": "Company Product",
  client: "Client Work",
  internal: "Internal Tool",
  freelance: "Freelance",
  academic: "Academic · Graduation Project",
  assessment: "Technical Assessment",
  personal: "Personal Project",
};

/**
 * Long-form write-up shown at /projects/[id]. Optional fields stay hidden
 * until they're written, so the page never shows placeholder text.
 */
export interface CaseStudy {
  /** Short facts for the header. */
  role: string;
  scope: string;
  /** One sentence each for the featured row on /projects. */
  summary: { role: string; outcome: string };
  /** What the client needed. */
  problem: string;
  /** What made it hard (constraints, team, timeline). */
  problemDetail?: string;
  /** Caption under the architecture visual. */
  visualCaption: { title: string; body: string };
  decisions: {
    title: string;
    body: string;
    /** Why it was done this way. */
    detail?: string;
  }[];
  metrics: { value: string; label: string }[];
  /** What I'd do differently next time. */
  lessons?: string;
  /** A quote from someone who used it, word for word. */
  testimonial?: { quote: string; name: string; title: string; date: string };
}

/** Write-up hosted elsewhere, shown only while it's still there and still about this work. */
export interface ExternalReference {
  label: string;
  href: string;
  /** Text the page's <title> must contain; if it changes or the page goes, the link hides. */
  match: string;
}

export interface Project {
  /** Anchor on /projects (e.g. /projects#yenecart). */
  id: string;
  title: string;
  subtitle: string;
  /** Short label for chips on the experience page. */
  kind: string;
  description: string;
  technologies: string[];
  highlights: string[];
  category: ProjectCategory;
  /** Company it was delivered through, matching experienceData company names. */
  company?: string;
  client?: string;
  period?: string;
  status: string;
  liveUrl?: string;
  /** Text the live site's <title> must contain; a parked or for-sale domain won't, so it isn't shown as live. */
  liveMatch?: string;
  /** Status shown while the live site is down, instead of "Delivered". */
  offlineStatus?: string;
  githubUrl?: string;
  /** Label for the GitHub button, e.g. when the repo is an open-source version. */
  githubLabel?: string;
  /** Write-up hosted elsewhere, e.g. on the delivering company's site. */
  reference?: ExternalReference;
  image?: { src: string; alt: string };
  media?: ProjectMedia;
  /** One-line proof point shown beside a featured project on the home status board. */
  headline?: string;
  /** Shown first and wider on the projects page. */
  featured?: boolean;
  /** Live, but only for authorized users, so it has no public link. */
  restricted?: boolean;
  /** Certificate (generalData certificateId) shown via the protected viewer. */
  certificateId?: string;
  /** Featured projects with a write-up get their own page at /projects/[id]. */
  caseStudy?: CaseStudy;
}

export const projectData: Project[] = [
  {
    id: "enterprise-erp",
    title: "Enterprise ERP Platform",
    subtitle: "Multi-module ERP for a US-based startup",
    kind: "ERP",
    description:
      "A multi-module enterprise ERP covering CRM, international trade, fleet, inventory, accounting/finance, HRM, and document signing, built as a monorepo on Next.js, Supabase, and PostgreSQL. I own the CRM, Inventory, and International Trade modules end-to-end. CEO AI, the name on its login page, is part of the same platform.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "React.js",
      "Monorepo",
      "Tailwind CSS",
      "TanStack Query",
      "TanStack Table",
      "Zod",
      "Vitest",
      "Google Gemini",
      "Documenso",
      "Traccar",
      "Vercel",
    ],
    highlights: [
      "Owned CRM, Inventory Management, and International Trade modules from data model to UI",
      "Built the shared editable, virtualized table engine every module uses",
      "Co-designed the cross-module data flows and shared API structures that keep modules interoperable",
      "Row-level security that scopes every company's data to that company",
      "AI analysis of the CRM, Inventory and Trade overviews with Google Gemini",
      "Worked with a partner on the Documenso e-signature integration",
      "Contributed to Fleet Management alongside a partner engineering team",
    ],
    category: "founding",
    company: "Agentic Curve",
    period: "Jan 2026 – Present",
    status: "Live · Login required",
    liveUrl: "https://ceo-web-project-v1-app.vercel.app/",
    liveMatch: "CEO Web Project",
    headline: "3 of 7 modules owned",
    featured: true,
    caseStudy: {
      role: "Founding engineer",
      scope: "CRM, Inventory, International Trade",
      summary: {
        role: "Founding engineer. I own CRM, Inventory and International Trade end to end, from data model to UI.",
        outcome:
          "Live for a US-based startup and being marketed to select companies, with modules that share one data model.",
      },
      problem:
        "A US-based startup needed one platform for CRM, international trade, fleet, inventory, accounting and finance, HRM and document signing, with modules that share the same data.",
      visualCaption: {
        title: "Seven modules, one platform",
        body: "I own three of them from data model to UI, built the shared table engine every module uses, and co-designed the shared API structures that let modules exchange data.",
      },
      decisions: [
        {
          title: "A monorepo for many modules",
          body: "All modules live in one monorepo on Next.js, Supabase and PostgreSQL.",
        },
        {
          title: "One table engine for every module",
          body: "I built a shared editable, virtualized table engine on TanStack Table and TanStack Virtual, so every module gets the same fast grids instead of its own.",
        },
        {
          title: "Shared API structures",
          body: "With the team, I designed cross-module data flows and shared API structures so modules stay interoperable.",
        },
        {
          title: "Each company sees only its own data",
          body: "Row-level security in PostgreSQL scopes every table to the signed-in user's company, so the database enforces the separation, not just the app.",
        },
      ],
      metrics: [
        { value: "3", label: "modules owned end to end" },
        { value: "7", label: "modules in the platform" },
        { value: "Live", label: "deployed on Vercel" },
      ],
    },
  },
  {
    id: "iimcs",
    title: "IIMCS",
    subtitle: "Integrated Information Management & Communication System",
    kind: "Member management platform",
    description:
      "A live membership and internal-operations platform for a regional political party office in South West Ethiopia, with a strict role hierarchy across administrative levels from region down to kebele. I built the frontend and backend end to end, and its delivery earned a Certificate of Recognition (May 2026). Access is restricted to authorized users, so the system is not publicly linked.",
    technologies: [
      "TypeScript",
      "React.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Node.js",
      "Vite",
      "TanStack Query",
      "Tailwind CSS",
      "Better Auth",
      "Zod",
      "node-cron",
      "Docker",
      "Nginx",
      "Vitest",
      "Playwright",
      "i18n",
    ],
    highlights: [
      "Member registry with 12 categories, bulk XLSX import with row-by-row validation, and CSV/XLSX export",
      "Reports routed up the hierarchy, with severity levels, secret reports, revisions, threaded comments and review",
      "Task assignment with a review flow, where tasks can require a report, contribution or finance summary to close",
      "Finance module for member contributions, recorded by one person and approved by another",
      "User administration: approval, suspension with a leadership quorum check, credential recovery and executive handover",
      "Maker-checker approvals that escalate up the hierarchy on a deadline set by severity",
      "18 roles and 32 permissions, checked against location, department and workflow on every action",
      "Field-level AES-256-GCM encryption for sensitive data, searchable through blind indexes",
      "Dashboard statistics, global search, in-app notifications, an audit log and a built-in user manual",
      "English and Amharic interface",
    ],
    category: "client",
    restricted: true,
    company: "Baro Technologies",
    period: "Dec 2025 – May 2026",
    status: "Live · Restricted access",
    headline: "Certificate of Recognition",
    featured: true,
    certificateId: "iimcs",
    caseStudy: {
      role: "Senior Full-Stack Engineer, from proposal to deployment",
      scope: "Requirements, proposal, frontend, backend, deployment",
      summary: {
        role: "Senior Full-Stack Engineer, from requirements gathering and the proposal through to deployment.",
        outcome:
          "Live for a regional political party office, with 18 roles across a region-to-kebele hierarchy. Certificate of Recognition, May 2026.",
      },
      problem:
        "A regional political party office in South West Ethiopia needed a secure platform to manage its members, reports, tasks, finances and staff across its chain of offices.",
      problemDetail:
        "Every action had to respect who you are, where you sit in the region, zone, woreda and kebele hierarchy, and which department you belong to. Sensitive personal data had to stay protected without making it unsearchable.",
      visualCaption: {
        title: "Simplified view",
        body: "Every request is checked against role, location, department and workflow before it reaches a module, and approvals escalate up the hierarchy. Access is restricted, so there are no public screenshots or links.",
      },
      decisions: [
        {
          title: "Permissions checked in four places",
          body: "Every route checks a typed permission, then the service checks location jurisdiction, department chain and workflow eligibility.",
          detail:
            "A role alone isn't enough in a hierarchy: a zone officer may approve a report, but only for their own zone.",
        },
        {
          title: "Maker-checker with escalation",
          body: "Nobody can approve their own submission. Pending approvals move up the hierarchy after 24 hours, or 12 and 6 hours for high and critical severity.",
        },
        {
          title: "Encrypted, but still searchable",
          body: "Sensitive fields are encrypted with AES-256-GCM, and keyed HMAC blind indexes let search find them without decrypting.",
        },
        {
          title: "Sessions tied to roles",
          body: "Better Auth sessions are stored in the database and carry a role version, so changing someone's role ends their old sessions.",
        },
      ],
      metrics: [
        { value: "Live", label: "restricted to authorized users" },
        { value: "4", label: "administrative levels, region to kebele" },
        { value: "2", label: "languages, English and Amharic" },
        { value: "May 2026", label: "Certificate of Recognition" },
      ],
      lessons:
        "I'd set up CI from day one. Tests ran by hand early on and were only automated later in the project.",
    },
  },
  {
    id: "dantel-creatives",
    title: "Dantel Creatives",
    subtitle: "Talent, Designer & Booking Platform",
    kind: "Agency platform",
    description:
      "A full-stack platform for a creative agency in Addis Ababa. Visitors browse published models and talent, designers' pieces and past runways, campaigns and shoots, then request talent or clothing for their dates through a booking wizard. Staff work in role-based areas: admins run applications, requests, bookings and the roster, registrars add talent, and invited designers manage their own pieces. I built all of it on my own, from the database to the interface.",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Supabase Auth",
      "Tailwind CSS",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "sharp",
      "Vitest",
      "GitHub Actions",
      "Vercel",
    ],
    highlights: [
      "Booking wizard that checks talent availability against confirmed bookings, and checks again for clashes on submit",
      "Allowed status changes for requests, bookings, applications and pieces, checked before every database write",
      "Private photo storage served through a CDN-cached proxy that only shows published work and is purged on unpublish",
      "Invite-only designer accounts with hashed, single-use, expiring tokens",
      "Row-level security on all 27 tables, with personal details kept out of every public view",
      "Tested with Vitest, with GitHub Actions running lint, type checks, tests, build and a secret scan",
    ],
    category: "freelance",
    client: "Dantel Creatives",
    period: "Jul 2026 – Oct 2026",
    status: "Live",
    liveUrl: "https://dantelcreatives.com",
    liveMatch: "Dantel Creatives",
    headline: "3 catalogs · 3 staff roles",
    featured: true,
    caseStudy: {
      role: "Sole engineer, freelance",
      scope: "Design, frontend, backend, database, deployment",
      summary: {
        role: "Freelance and solo. I built the whole platform, from the database and access rules to the public site and staff tools.",
        outcome:
          "Live for an Addis Ababa creative agency, taking booking requests from clients and running its roster, designers and bookings.",
      },
      problem:
        "Dantel Creatives needed one place to show its models, talent and designers' work, take booking requests from clients, and run applications, bookings and the roster behind the scenes.",
      problemDetail:
        "Clients ask for talent on specific dates, so the system had to know who was already booked. Talent records hold personal details, so public pages could only ever see what was meant to be public.",
      visualCaption: {
        title: "From browsing to booking",
        body: "Visitors browse published talent and pieces and send a request for their dates. The server checks it again for clashes, and admins review it into confirmed bookings.",
      },
      decisions: [
        {
          title: "Status rules before every write",
          body: "Requests, bookings, applications, designer pieces and experiences each have a map of allowed status changes. A change that isn't allowed is refused before anything reaches the database.",
        },
        {
          title: "Bookings that don't clash",
          body: "One generated date column gives every overlap query the same definition of a booking's window. When a request comes in, the server checks again that the chosen talent and pieces are still published and that no one is already booked, and names any clash.",
        },
        {
          title: "Private photos, cached publicly",
          body: "Uploads are rotated, stripped of metadata, resized and saved as WebP, then kept in a private bucket. Public pages load them through a proxy that only serves published work, cached on the CDN and purged when something is unpublished.",
        },
        {
          title: "Invite-only designer accounts",
          body: "Invites are random tokens stored only as hashes, with an expiry. Each one can be claimed once, atomically, and issuing a new invite revokes the old ones.",
        },
        {
          title: "Personal details stay private",
          body: "All 27 tables have row-level security, and public pages read only from views that leave personal details out.",
        },
      ],
      metrics: [
        { value: "3", label: "catalogs: talent, designer pieces and past work" },
        { value: "3", label: "staff roles: admin, registrar and invited designers" },
        { value: "2", label: "ways to join online: as talent or as a designer" },
      ],
    },
  },
  {
    id: "yenecart",
    title: "YeneCart",
    subtitle: "Multi-tenant E-commerce SaaS",
    kind: "SaaS",
    description:
      "A multi-tenant SaaS platform architected for scalability and resilience, taken from concept to launch with full ownership of the product lifecycle. Two load-balanced app containers sit behind Nginx, with MongoDB and MinIO in their own containers.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Mongoose",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "CI/CD",
      "ArifPay API",
      "MinIO",
      "i18n",
      "Tailwind CSS",
      "Zod",
    ],
    highlights: [
      "Grew from 100+ to 300+ daily users in its first six months",
      "300+ daily users at 99.7% uptime from six months after launch until handoff",
      "Designed a multi-tenant MongoDB schema with tenant isolation",
      "Subscription payments through ArifPay, with callback and failure handling",
      "Seven scheduled jobs for commissions, overdue orders, plan retention and stale signups",
      "Live updates over server-sent events, and Telegram order notifications",
      "Stock held in carts and released by a cleanup job, plus a referral, commission and payout system",
    ],
    category: "in-house",
    company: "Baro Technologies",
    period: "Mar 2025 – Jun 2026",
    status: "Production",
    liveUrl: "https://yenecart.com",
    liveMatch: "YeneCart",
    offlineStatus: "Launched",
    headline: "100+ to 300+ daily users in six months",
    caseStudy: {
      role: "Full ownership, concept to launch",
      scope: "Architecture, build, infrastructure, payments",
      summary: {
        role: "Full ownership from concept to launch, across the product lifecycle.",
        outcome:
          "Launched in August 2025 and grew from 100+ to 300+ daily users in six months, holding 99.7% uptime until handoff, with subscription payments through ArifPay.",
      },
      problem:
        "Baro Technologies wanted its own multi-tenant e-commerce SaaS, taken from concept to launch.",
      visualCaption: {
        title: "Hover or tap a component",
        body: "See what each part of the production setup does.",
      },
      decisions: [
        {
          title: "Tenant isolation in MongoDB",
          body: "A multi-tenant schema keeps each store's data isolated.",
        },
        {
          title: "Two app containers behind Nginx",
          body: "Nginx load-balances two Docker app containers, with MongoDB and MinIO in their own containers.",
        },
        {
          title: "Payments that fail safely",
          body: "ArifPay handles subscription payments, with callback and failure handling.",
        },
      ],
      metrics: [
        { value: "300+", label: "daily users, up from 100+ in six months" },
        { value: "99.7%", label: "uptime from six months after launch to handoff" },
        { value: "2", label: "load-balanced app containers" },
      ],
      testimonial: {
        quote:
          "Yene Cart has made managing our orders so much easier and more organized. It's streamlined our process, saved us time, and made the overall experience much better for our team and our customers.",
        name: "Zelalem-Desta Mark",
        title: "Owner, Azmud Bakehouse, a store on YeneCart",
        date: "October 2025",
      },
    },
  },
  {
    id: "shewittie",
    title: "Shewittie Restaurant Management System",
    subtitle: "Multi-tenant Restaurant & Café SaaS",
    kind: "SaaS",
    description:
      "A subscription SaaS for Ethiopian restaurants and cafés that I'm building on my own. It covers the customer QR menu, waiter tablets with PIN sign-in, kitchen, bar and cashier screens, fiscal-style receipts, stock tracking and end-of-day waiter cash settlement. Many businesses share one database, and each request is matched to its business by subdomain or custom domain.",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Supabase Realtime",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query",
      "Playwright",
      "PGlite",
      "Docker",
      "Nginx",
      "GitHub Actions",
    ],
    highlights: [
      "Every browser request goes through one server gateway, with an allowlist generated from the database schema",
      "Each request's business is worked out on the server from its domain, never trusted from the browser",
      "Waiter tablets paired with hashed device tokens, and PINs that lock after 5 wrong tries",
      "Order prices recalculated in the database, so a forged price from the browser is ignored",
      "Plan limits enforced by database triggers, with whole modules switched off per plan",
      "Tested with Playwright for unit and end-to-end tests, and PGlite for database tests, all run in GitHub Actions",
    ],
    category: "personal",
    period: "Feb 2026 – Present",
    status: "Pre-launch",
    caseStudy: {
      role: "Sole engineer and product owner",
      scope: "Product, database, backend, frontend, deployment",
      summary: {
        role: "Built alone, from the data model and security rules to every screen.",
        outcome:
          "Pre-launch. Every screen a restaurant runs on, from the QR menu to the cashier, in one platform.",
      },
      problem:
        "I wanted one system an Ethiopian restaurant or café could run its menu, orders, kitchen, cashier, stock and waiter cash on, sold to many businesses on subscription plans.",
      problemDetail:
        "Many businesses share one database, so no request can be trusted to say which business it belongs to. Waiters use shared tablets instead of personal accounts, and totals have to hold up even if someone tampers with the browser.",
      visualCaption: {
        title: "One gateway in front of the database",
        body: "The browser never talks to the database directly. Every request passes a schema-generated allowlist, gets its business from the domain, and still goes through row-level security.",
      },
      decisions: [
        {
          title: "A gateway generated from the schema",
          body: "A type generator reads the migrations and writes out the tables and functions the browser may call. The gateway checks every request against that list, rate-limits sign-in and PIN calls, and forwards the user's own token so row-level security still decides.",
        },
        {
          title: "The business comes from the domain",
          body: "The server works out the business from the subdomain or custom domain and passes it on. The database uses it as the default on every tenant column, so new rows land in the right business automatically.",
        },
        {
          title: "Waiters without accounts",
          body: "Each tablet is paired with a secret token stored only as a hash. Waiters sign in with a hashed PIN that locks for 5 minutes after 5 wrong tries, and each device gets its own private live-update channel.",
          detail:
            "The wrong-try counter lives in a Postgres sequence, because sequence updates survive the rollback that rejects a wrong PIN.",
        },
        {
          title: "Money that can't be tampered with",
          body: "A database trigger recalculates each order line's price from the menu, so a forged price is ignored. Orders are voided with a reason, never deleted, and receipts handle VAT added or included on 58mm and 80mm paper.",
        },
        {
          title: "Plans enforced twice",
          body: "Database triggers refuse data beyond a plan's limits and switch features when a business changes plan, and modules a plan doesn't include return 404 in the app.",
        },
      ],
      metrics: [
        { value: "6", label: "screens, one per job: QR menu, waiter, kitchen, bar, cashier, admin" },
        { value: "3", label: "subscription plans, with limits enforced in the database" },
        { value: "Instant", label: "orders reach the kitchen and bar screens as they're placed" },
      ],
    },
  },
  {
    id: "shibeshi-law-firm",
    title: "Shibeshi Law Firm",
    subtitle: "Legal Services Website",
    kind: "Law firm website",
    description:
      "A six-page website for a law firm, built from a designer's mockups: Home, About, Practice Areas, Resources with FAQs and guides, Blog, and Contact. It's a static Next.js export, deployed to GoDaddy on the firm's own domain.",
    technologies: [
      "Next.js",
      "JavaScript",
      "Tailwind CSS",
      "Shadcn/UI",
      "FormSubmit",
      "Google Analytics",
      "Responsive Design",
    ],
    highlights: [
      "Lighthouse scores of 100 for SEO and 91 for accessibility on the live site",
      "Static export deployed to GoDaddy on a custom domain, with a custom 404 page",
      "Contact form through FormSubmit, with no backend to run",
      "Responsive layouts built from the designer's mockups",
    ],
    category: "client",
    company: "Baro Technologies",
    client: "Shibeshi Law Firm",
    period: "Dec 2024 – Feb 2025",
    status: "Live",
    liveUrl: "https://shibeshilawfirm.com",
    liveMatch: "Shibeshi Law Firm",
  },
  {
    id: "fm-coffee-import",
    title: "FM Coffee Import",
    subtitle: "Corporate Import Website",
    kind: "Corporate website",
    description:
      "A corporate website for a coffee importer, serving as a storefront for B2B buyers. It presents a catalogue of Ethiopian coffee origins and lets buyers request samples of each one.",
    technologies: [
      "React.js",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn/UI",
      "React Router",
      "FormSubmit",
      "Responsive Design",
    ],
    highlights: [
      "Catalogue of 8 Ethiopian origins, each with region, processing, grade, elevation and tasting notes",
      "A detail page and a sample-request form for every product",
      "Responsive layout with a mobile navbar",
    ],
    category: "client",
    company: "Baro Technologies",
    period: "Sep 2025 – Oct 2025",
    status: "Live",
    liveUrl: "https://fmcoffeeimport.com",
    liveMatch: "FM Coffee",
    offlineStatus: "Launched",
  },
  {
    id: "moddi-coffee",
    title: "Moddi Coffee",
    subtitle: "Brand Website",
    kind: "Brand website",
    description:
      "A responsive brand website for a coffee producer, built by a team of three. I built the coffee and product pages, the sample-order flow and the contact page, and made the site load faster.",
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "EmailJS",
      "Responsive Design",
    ],
    highlights: [
      "Route-level lazy loading with React.lazy and Suspense",
      "Cut image weight roughly in half by converting large PNGs to WebP",
      "Order Sample flow, product list and product detail pages",
      "Contact form that sends email through EmailJS",
    ],
    category: "client",
    company: "Baro Technologies",
    period: "May 2024 – Apr 2025",
    status: "Live",
    liveUrl: "https://moddicoffee.com",
    liveMatch: "Moddi Coffee",
  },
  {
    id: "wabi-laws",
    title: "Wabi Laws Platform",
    subtitle: "Legal Tech Platform",
    kind: "Legal platform",
    description:
      "A dynamic platform developed to seamlessly connect lawyers, law firms, and clients. It offers features such as account management, meeting event booking, blogging for lawyers, and an interactive Q&A section.",
    technologies: [
      "Ruby on Rails",
      "Ruby",
      "PostgreSQL",
      "React.js",
      "Vite",
      "Devise Auth",
      "Active Admin",
      "Cloudinary",
      "Docker",
      "i18n",
    ],
    highlights: [
      "Friendly URL implementation for lawyer profiles and SEO",
      "Bilingual support (English/Amharic) via i18n locales",
      "Secure image upload management via Cloudinary API",
    ],
    category: "client",
    company: "Baro Technologies",
    status: "Live",
    liveUrl: "https://wabilaws.com",
    liveMatch: "Wabi",
  },
  {
    id: "dose",
    title: "Dosé",
    subtitle: "Case Management for Lawyers",
    kind: "Legal platform",
    description:
      "A case management system for law firms and independent lawyers, covering cases, clients, documents, appointments, and notes. I built the entire backend, 56 endpoints across 9 resources, and started the Next.js frontend before handing the project off.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Joi",
      "Nodemailer",
      "node-cron",
      "PM2",
      "Nginx",
      "Next.js",
      "React.js",
      "Tailwind CSS",
    ],
    highlights: [
      "Role-based access control with firm-scoped lawyer management and transactional case assignment",
      "JWT auth with rotating refresh tokens stored server-side, and Joi validation on every route",
      "Scheduled jobs for appointment reminder emails and unverified-account cleanup",
      "Clustered Node processes under PM2, load-balanced by Nginx",
    ],
    category: "client",
    company: "Baro Technologies",
    period: "Aug 2024 – May 2025",
    status: "Delivered",
  },
  {
    id: "document-management-system",
    title: "Document Management System",
    subtitle: "Internal Secure Storage",
    kind: "Internal tool",
    description:
      "An internal secure document storage and retrieval platform built for company use, with role-based access control, version management, and secure deployment. A derivative of it is published as an open-source project.",
    technologies: [
      "React.js",
      "Vite",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Sequelize ORM",
      "JWT",
      "Multer",
      "Helmet",
      "Docker",
    ],
    highlights: [
      "Granular Role-Based Access Control (RBAC) middleware",
      "Optimized search and retrieval functionality with DB indexing",
      "Containerized application utilizing Docker for streamlined deployment",
    ],
    category: "internal",
    company: "Baro Technologies",
    status: "Open-source version",
    githubUrl: "https://github.com/nhattytw/Document-Management-System",
    githubLabel: "Open-source version",
  },
  {
    id: "akile-hr",
    title: "Akille HR System",
    subtitle: "Web-Based HR & Attendance System with Location-Based Mobile Check-In",
    kind: "Web HR system",
    description:
      "A web-based HR management and attendance system designed to streamline workforce administration. Employees check in and out from their mobile phones, with their location confirming they're at the work site, and the system covers employees, attendance reports, check-in/out, payroll, assignments, and sites.",
    technologies: [
      "MongoDB",
      "Mongoose",
      "Express.js",
      "React.js",
      "Node.js",
      "WebSockets",
      "Geolocation",
    ],
    highlights: [
      "Location-based check-in and check-out from employees' mobile phones",
      "Real-time attendance tracking over WebSockets",
      "Streamlined administrative processes for HR teams",
    ],
    category: "client",
    company: "Ahaz Software and Web Technology Solutions",
    client: "Akille Painting and Finishing",
    period: "Mar 2021 – Nov 2021",
    status: "Delivered",
    reference: {
      label: "Case study on Ahaz's website",
      href: "https://ahaz.io/projects/project-07",
      match: "Web-Based HR Management and Attendance System with Fingerprint Integration",
    },
    caseStudy: {
      role: "Backend developer, also on API integration and frontend",
      scope: "Backend, location check-in, live attendance",
      summary: {
        role: "Mainly backend, building the API and the live attendance feed, and also worked on API integration and the frontend.",
        outcome:
          "Delivered to Akille Painting and Finishing, with location-checked mobile check-ins feeding live attendance, reports and payroll.",
      },
      problem:
        "Akille Painting and Finishing needed one place to manage employees, sites and assignments, with attendance they could trust and payroll worked out from it.",
      problemDetail:
        "Its people work across different sites, so check-in had to happen on their own phones, and the system had to confirm they were actually at the site.",
      visualCaption: {
        title: "From phone to dashboard",
        body: "A check-in from a phone carries its location to the Express API, which checks it against the assigned site, stores it, and pushes it over WebSockets to every open dashboard.",
      },
      decisions: [
        {
          title: "Location-based check-in",
          body: "Employees check in and out from their mobile phones, and the backend checks the phone's location against the site they're assigned to before recording it.",
        },
        {
          title: "Live attendance over WebSockets",
          body: "New check-ins are pushed to open dashboards the moment they arrive, instead of waiting for someone to refresh.",
        },
        {
          title: "Attendance feeds the rest of HR",
          body: "Check-in and check-out records drive the attendance reports and payroll, alongside employees, assignments and sites.",
        },
      ],
      metrics: [
        { value: "6", label: "HR modules, from employees to payroll" },
        { value: "Live", label: "check-ins pushed over WebSockets" },
        { value: "2021", label: "delivered, March to November" },
      ],
    },
  },
  {
    id: "gize",
    title: "Gize",
    subtitle:
      "Desktop HR & Attendance System with Fingerprint & Face Recognition",
    kind: "Desktop HR app",
    description:
      "A desktop HR management and attendance system designed to streamline HR tasks and improve attendance monitoring. By integrating a ZKTeco device with both fingerprint and face recognition check-in, it tracks employee attendance precisely and automates the workflow from attendance capture through payroll processing.",
    technologies: [
      "Python",
      "PyQt5",
      "SQLite",
      "ZKTeco Integration",
      "Face Recognition",
      "Pandas",
      "Hardware Integration",
    ],
    highlights: [
      "Adapted a community reverse-engineered driver to talk to the ZKTeco device",
      "Implemented both fingerprint and face recognition check-in",
      "Automated payroll processing from captured attendance",
      "Balanced performance, accuracy, and security for HR teams",
    ],
    category: "client",
    company: "Ahaz Software and Web Technology Solutions",
    client: "Bantu ICT Solutions",
    period: "Aug 2021 – Feb 2022",
    status: "Delivered",
    reference: {
      label: "Case study on Ahaz's website",
      href: "https://ahaz.io/projects/project-08",
      match: "Desktop HR Management and Attendance System with Fingerprint Integration",
    },
    caseStudy: {
      role: "Device integration and desktop app",
      scope: "ZKTeco driver, fingerprint and face check-in, payroll",
      summary: {
        role: "Got the ZKTeco device talking to our software, then built the Python desktop app around it.",
        outcome:
          "Delivered to Bantu ICT Solutions, carrying attendance from a fingerprint or face check-in all the way to payroll.",
      },
      problem:
        "Bantu ICT Solutions needed a desktop HR and attendance system built around a ZKTeco device, with fingerprint and face recognition check-in, and payroll worked out from the attendance it captured.",
      problemDetail:
        "The vendor's documentation was thin, and until our software could reach the device, nothing else could be built.",
      visualCaption: {
        title: "Device to payroll",
        body: "Check-ins come off the ZKTeco device through the adapted driver, are stored in SQLite, and flow through attendance into payroll inside the PyQt5 app.",
      },
      decisions: [
        {
          title: "Adapting a reverse-engineered driver",
          body: "We tracked down a community reverse-engineered driver on GitHub and adapted it to the device we had.",
          detail:
            "The first successful ping was the breakthrough. From there we worked out the records the device produced.",
        },
        {
          title: "Two ways to check in",
          body: "Staff can check in with a fingerprint or with face recognition, and both land in the same attendance records.",
        },
        {
          title: "One workflow, check-in to payroll",
          body: "Pandas turns captured attendance into payroll inside the same app, eliminating manual timesheet entry.",
        },
      ],
      metrics: [
        { value: "2", label: "check-in methods, fingerprint and face" },
        { value: "End to end", label: "from check-in to payroll" },
        { value: "Desktop", label: "Python and PyQt5, on SQLite" },
      ],
    },
  },
  {
    id: "user-management-platform",
    title: "User Management Platform",
    subtitle: "Modern User Administration",
    kind: "Admin platform",
    description:
      "A robust User Management Web Application built to handle complex user data flows. Leverages GraphQL for efficient data fetching and NestJS for a scalable backend architecture.",
    technologies: [
      "NestJS",
      "GraphQL",
      "Apollo Server",
      "MongoDB",
      "Mongoose",
      "React.js",
      "Apollo Client",
    ],
    highlights: [
      "Efficient data fetching with GraphQL resolvers and schemas",
      "Scalable modular backend architecture using NestJS patterns",
      "Seamless state management and caching with Apollo Client",
    ],
    category: "freelance",
    status: "Delivered",
    githubUrl: "https://github.com/nhattytw/UserManager",
    githubLabel: "Source code",
  },
  {
    id: "pharmacy-inventory",
    title: "Pharmacy Inventory System",
    subtitle: "Enterprise Management",
    kind: "Inventory system",
    description:
      "A comprehensive system for stock management designed to meet strict data integrity requirements. The platform implements granular security controls and efficient inventory tracking mechanisms.",
    technologies: [
      "PostgreSQL",
      "Sequelize ORM",
      "Node.js",
      "Express.js",
      "React.js",
      "Material-UI",
      "JWT",
      "Bcrypt",
    ],
    highlights: [
      "Relational database design handling thousands of inventory records",
      "Dynamic Role-Based Access Control (RBAC) for staff management",
      "Data integrity enforcement via strict SQL schema validation",
    ],
    category: "freelance",
    status: "Delivered",
  },
  {
    id: "flex-living",
    title: "Flex Living",
    subtitle: "Modern Real Estate Interface",
    kind: "Real estate UI",
    description:
      "A pixel-perfect implementation of a modern property listing and booking platform. Focuses on high-end UI interactions, advanced filtering, and responsive gallery layouts to showcase properties effectively.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Lucide Icons",
      "Responsive Design",
      "Vercel",
    ],
    highlights: [
      "Implemented complex grid layouts and carousel interactions",
      "Performance optimized image loading with Next.js Image component",
      "Component-driven architecture for reusable UI elements",
    ],
    category: "assessment",
    status: "Live",
    liveUrl: "https://flex-living-assessment.vercel.app/",
    liveMatch: "Flex Living",
  },
  {
    id: "integrated-project-management",
    title: "Integrated Project Management System",
    subtitle: "Real-time Collaboration Tool",
    kind: "Graduation project",
    description:
      "My graduation project: a collaborative platform with instant updates and task tracking. The backend handles complex state for Kanban boards and real-time team synchronization.",
    technologies: [
      "Node.js",
      "Express.js",
      "Socket.io",
      "MongoDB",
      "Mongoose",
      "React.js",
      "Redux Toolkit",
      "JWT",
      "RESTful APIs",
      "Docker",
    ],
    highlights: [
      "WebSocket integration for instant task updates and notifications",
      "Modular API structure for complex Kanban logic",
      "Complex client-side state management for real-time collaboration",
    ],
    category: "academic",
    client: "HiLCoE School of Computer Science and Technology",
    status: "Delivered",
    githubUrl:
      "https://github.com/nhattytw/Integrated-Project-Management-System",
    githubLabel: "Source code",
  },
];

export const projectsById = Object.fromEntries(
  projectData.map((p) => [p.id, p]),
) as Record<string, Project>;

/**
 * Projects that were delivered: everything except work that hasn't launched,
 * technical assessments and academic projects.
 */
export function isDelivered(project: Pick<Project, "status" | "category">) {
  return project.status !== "Pre-launch" && project.category !== "assessment" && project.category !== "academic";
}

/** Shown as "Projects Delivered" on the home page. */
export const deliveredProjectCount = projectData.filter(isDelivered).length;
