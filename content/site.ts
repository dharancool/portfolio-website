/* =============================================================================
   SITE CONTENT: edit this file to update the website.

   Every piece of text, every link, project and job on the site comes from
   here. Components never hardcode content, so you should not need to touch
   anything in /components to change what the site says.

   - Leave a link as `null` to hide its button.
   - Lines marked `TODO:` are things only you can fill in.
   - Keep facts in sync with Gangatharan_Idayachandiran_Resume.pdf.
   ========================================================================== */

export const site = {
  url: "https://gangatharan.netlify.app",
  title: "Gangatharan Idayachandiran: Software Engineer, Applied AI on AWS",
  description:
    "Software engineer building applied AI and full-stack products on AWS. M.S. Computer Science at Northeastern, graduating May 2027. Open to full-time software and AI/ML engineering roles.",
  // The resume lives in /public. Replace the file, keep the name.
  resume: "/Gangatharan_Idayachandiran_Resume.pdf",
}

export const profile = {
  name: "Gangatharan Idayachandiran",
  shortName: "Gangatharan",
  role: "Software engineer",
  tagline: "Software engineer · Applied AI · AWS",
  headline: "I build applied AI and full-stack products on AWS.",
  intro:
    "I'm a software engineering intern at TensorIoT, where I cut an edge-to-cloud AI pipeline's response time from 8s to 4s. I'm finishing an M.S. in Computer Science at Northeastern in May 2027 and looking for full-time software and AI/ML engineering roles.",
  location: "Boston, MA",
  availability: "Open to full-time roles from May 2027",
  email: "gangatharan8403@gmail.com",
  // Round headshot at the top of the page.
  headshot: {
    src: "/images/headshot.webp",
    width: 320,
    height: 320,
    alt: "Headshot of Gangatharan Idayachandiran",
  },
  // Full-length photo in the About section.
  portrait: {
    src: "/images/portrait.webp",
    width: 535,
    height: 1024,
    alt: "Gangatharan in a dark suit, standing outdoors in front of trees",
  },
}

export const links = {
  github: "https://github.com/dharancool",
  linkedin: "https://www.linkedin.com/in/gangatharan08/",
  email: `mailto:${profile.email}`,
  source: "https://github.com/dharancool/portfolio-website",
}

/* The "at a glance" list beside the hero. `href` jumps to a section. */
export const glance = [
  { label: "Now", value: "Software Engineering Intern, TensorIoT", href: "#experience" },
  { label: "Also", value: "Web Development Lead, NU Launch Labs", href: "#experience" },
  { label: "Studying", value: "M.S. CS, Northeastern · 3.60 GPA", href: "#education" },
  { label: "Published", value: "EPJ Special Topics, Springer 2025", href: "#research" },
  { label: "Certified", value: "AWS Cloud Practitioner · Azure AZ-104", href: "#skills" },
]

/* ---------------------------------------------------------------------------
   PROJECTS
   Order = display order. `categories` drives the filter above the grid.
   Add `caseStudy` to make a card open the full write-up sheet.
--------------------------------------------------------------------------- */

export type Category = "ai-cloud" | "full-stack" | "apps"

export const categories: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai-cloud", label: "AI & cloud" },
  { id: "full-stack", label: "Full-stack" },
  { id: "apps", label: "Mobile & desktop" },
]

export type Project = {
  id: string
  title: string
  kicker: string
  outcome: string
  role: string
  stack: string[]
  categories: Category[]
  featured?: boolean
  // `heading` names the number inside the case study (defaults to "Result").
  metric?: { value: string; label: string; heading?: string }
  note?: string
  links: { live: string | null; github: string | null; video: string | null; writeup?: string | null }
  image?: { src: string; width: number; height: number; alt: string }
  caseStudy?: {
    problem: string
    approach: string[]
    architecture: { nodes: string[]; highlight?: number; caption: string }
    decisions: string[]
    result: string
    // Optional: rename section headings for this project.
    labels?: { approach?: string; decisions?: string }
    // Optional: "What I'd do next" list at the end.
    next?: string[]
    // Optional: screenshots, each shown after the section named in `after`.
    figures?: Figure[]
  }
}

export type Figure = {
  src: string
  width: number
  height: number
  alt: string
  caption: string
  after: "head" | "problem" | "approach" | "architecture" | "decisions" | "result"
}

export const projects: Project[] = [
  {
    id: "edge-ai-pipeline",
    title: "Edge-to-cloud AI pipeline",
    kicker: "TensorIoT · Client work · 2026",
    outcome:
      "Camera-to-spoken-response latency went from 8s to 4s on a retail security platform.",
    role: "Architecture, operator console, observability",
    stack: ["IoT Core", "MQTT", "Lambda", "Bedrock", "Polly", "CDK", "React", "DynamoDB"],
    categories: ["ai-cloud", "full-stack"],
    featured: true,
    metric: { value: "8s → 4s", label: "camera to spoken response" },
    note: "Client work, so I keep the details high-level.",
    links: { live: null, github: null, video: null },
    caseStudy: {
      problem:
        "A retail security platform turns what its edge cameras see into a spoken response. End to end, that took about 8 seconds, against a 2-second SLA.",
      approach: [
        "Architected the edge-to-cloud pipeline on AWS with IoT Core over MQTT, Lambda, Bedrock and Polly, defined in CDK.",
        "Built the multi-tenant operator console and customer dashboard on React, Lambda and DynamoDB, with MFA, role-based access, branded onboarding emails and an embedded third-party payment integration.",
        "Added per-stage latency and cost tracking, CloudWatch alerting, and DynamoDB and Redshift audit logging for multiple partners sharing the database.",
        "Set up a CI pipeline that scans commits for hardcoded secrets (TruffleHog, Gitleaks) and runs Playwright smoke tests before deployment.",
      ],
      architecture: {
        nodes: ["Edge devices", "IoT Core / MQTT", "Lambda", "Bedrock + Polly", "React console"],
        highlight: 3,
        caption: "Events flow from the edge to a spoken response and the operator console.",
      },
      decisions: [
        "Every stage reports its own latency and cost, so each hop has a number attached.",
        "I led design reviews with the client's executives and owned the technical decisions.",
      ],
      result:
        "Latency dropped from 8s to 4s, toward the 2s SLA, and CI catches hardcoded secrets and failing smoke tests before deployment.",
    },
  },
  {
    id: "launch-labs",
    title: "NU Launch Labs website",
    kicker: "NU Launch Labs · Web Development Lead · 2026",
    outcome:
      "A site that non-technical officers run themselves: they publish events, teams and announcements from an admin screen, and visitors RSVP and join the mailing list.",
    role: "Designed and built: data model, admin, public pages, forms, security, tests, deployment",
    stack: ["Next.js", "TypeScript", "Payload CMS", "PostgreSQL", "Resend", "Upstash Redis", "Playwright", "Vercel"],
    categories: ["full-stack"],
    featured: true,
    metric: { value: "~4,000", label: "students in the org the site serves", heading: "Scale" },
    note: "Built for a student org. The code is private and belongs to NU Launch Labs.",
    // TODO: switch to https://nulaunchlabs.com once that domain loads.
    links: { live: "https://launch-labs-site-jade.vercel.app/", github: null, video: null },
    caseStudy: {
      problem:
        "The previous site was generated by an AI tool and couldn't be updated without a developer. It was scrapped, and I rebuilt it from scratch with one goal: a site the officers can run themselves, year after year, as leadership changes.",
      labels: { approach: "What I built", decisions: "Challenges and solutions" },
      approach: [
        "Events and RSVPs: calendar and list views, with upcoming and past worked out from each event's end time, and every time shown in Eastern. RSVPs have capacity limits, duplicate prevention and a confirmation email.",
        "Mailing list: double opt-in, so a new subscriber stays pending until they click the emailed link. Member emails must be @northeastern.edu or @husky.neu.edu.",
        "Admin for officers: drafts and publishing for events, announcements, teams, people, leadership terms, testimonials and FAQ. Admin and editor roles (only admins can delete), required alt text on uploads, a record of who last edited each item, admin-only CSV export with spreadsheet-formula protection, and optional authenticator-app two-factor login.",
        "Accessibility (WCAG 2.1 AA): keyboard support for the menus, calendar, lightbox and accordions, visible focus, required alt text, and a layout that works down to 320px with no sideways scrolling.",
      ],
      architecture: {
        nodes: ["Visitor", "Next.js App Router", "Payload CMS", "PostgreSQL"],
        highlight: 2,
        caption:
          "Payload runs inside the same Next.js app. Resend sends the email and Upstash Redis rate-limits the public forms.",
      },
      decisions: [
        "Overbooking-proof RSVPs: capacity and duplicate checks run on the server inside a database transaction with a per-event lock. A unique constraint on (event, email) means even a code bug can't create a duplicate.",
        "Privacy and data retention: RSVP personal data is deleted automatically 12 months after an event, keeping only an anonymous attendance count. Emails and RSVP details are never logged or returned in API responses, and confirmation links are single-use, expire after 48 hours and need a button press.",
        "Accessible down to 320px: an end-to-end test, including a long-word stress test, checks that no page scrolls sideways at 320px. axe-core accessibility checks run at desktop, 360px and 320px.",
      ],
      result:
        "324 unit tests in 44 files, plus integration tests against a separate test database. The pages suite alone has 33 end-to-end checks covering accessibility, sideways scrolling, keyboard behavior and the sitemap. CI runs lint, typecheck, unit, integration, build, end-to-end with axe, and secret scanning. It fails if the data model changes without a migration, and a separate workflow deploys only the tested commit to Vercel. Lighthouse scores 100 for accessibility, best practices and SEO on mobile and desktop, and 90+ for performance on mobile (measured Dec 2026).",
      // TODO: add the total test count across all suites, and usage (sign-ups, RSVPs, page views) once there's traffic.
      // Write a missing number as [LIKE THIS] and it shows up highlighted on the page.
      next: [
        "Move to nulaunchlabs.com once the DNS change is live.",
        "Make two-factor login required for admin accounts.",
        "Have the team review the privacy notice, and connect the email sender domain.",
        "Add real usage numbers once the site has traffic.",
      ],
      figures: [
        {
          src: "/images/launch-labs-home.webp",
          width: 1600,
          height: 906,
          alt: "NU Launch Labs home page with the org name, a one-line description, and Get involved and See our teams buttons",
          caption: "Home page. Everything on it comes from the admin.",
          after: "head",
        },
        {
          src: "/images/launch-labs-events.webp",
          width: 1600,
          height: 932,
          alt: "Upcoming events with a Fall Project Showcase card, and three latest announcement cards",
          caption: "Upcoming events and the latest announcements, published by officers.",
          after: "approach",
        },
        // Screenshot 3 (leadership) is left out: it shows other students' names and photos.
        {
          src: "/images/launch-labs-calendar.webp",
          width: 1600,
          height: 966,
          alt: "December 2026 calendar view with the Fall Project Showcase on Saturday the 5th",
          caption: "Calendar view. All times are shown in Eastern.",
          after: "approach",
        },
        // Screenshots 5 and 6 (Payload admin) are left out: the brief says not to show admin pages.
        // If the officers approve, add them here with `after: "architecture"` and `after: "result"`.
      ],
    },
  },
  {
    id: "ledger",
    title: "Ledger",
    kicker: "Project · 2026",
    outcome:
      "A bill-splitting app where every phone shows the same balances, because the server does the math.",
    role: "Schema, REST API, mobile app, deployment",
    stack: ["React Native", "Spring Boot", "PostgreSQL", "JWT", "Render"],
    categories: ["full-stack", "apps"],
    // TODO: add the Render live URL, a demo video, and a GitHub link if you make the repo public.
    links: { live: null, github: null, video: null },
    caseStudy: {
      problem:
        "Group expenses get messy when each phone works out balances on its own. I wanted one answer to \"who owes what\", no matter which device asks.",
      approach: [
        "React Native app for creating groups, logging shared expenses and settling up.",
        "Spring Boot REST API over PostgreSQL. I designed the schema and the endpoints.",
        "Deployed on Render and tested end to end on real devices.",
      ],
      architecture: {
        nodes: ["React Native", "Spring Boot API", "PostgreSQL"],
        highlight: 1,
        caption: "Balances are computed server-side. Clients only render them.",
      },
      decisions: [
        "Balances are computed on the server, so every device sees the same settlement state.",
        "JWT auth with refresh-token rotation and hashed credentials.",
      ],
      result: "A working app on Render, tested on real phones, with one source of truth for every balance.",
    },
  },
  {
    id: "real-estate",
    title: "Real Estate Management System",
    kicker: "Project · Fall 2025",
    outcome:
      "A property management app whose business rules live in the database, in raw SQL instead of the ORM.",
    role: "Data layer, access control, deployment",
    stack: ["Python", "Django", "MySQL", "PyMySQL", "GitHub Actions", "Railway"],
    categories: ["full-stack"],
    // TODO: add the Railway live URL and a demo video.
    links: {
      live: null,
      github: "https://github.com/dharancool/Real-Estate-Management-System-Project",
      video: null,
    },
    image: {
      src: "/images/real-estate.webp",
      width: 1600,
      height: 862,
      alt: "Real estate app home page with a property search banner and featured listings",
    },
    caseStudy: {
      problem:
        "Build a property management web app for admins, agents and clients, with the data layer written in raw SQL rather than the Django ORM.",
      approach: [
        "Designed a 3NF schema of 10+ tables.",
        "Wrote stored procedures, triggers and user-defined functions, called through PyMySQL.",
        "Added role-based access for Admin, Agent and Client, CSRF protection, multi-filter property search and an analytics dashboard.",
      ],
      architecture: {
        nodes: ["Django", "Raw SQL (PyMySQL)", "MySQL"],
        highlight: 2,
        caption: "Stored procedures, triggers and functions in MySQL enforce the business rules, not Python.",
      },
      decisions: [
        "Rules live in the database, so they hold no matter which code path writes the data.",
        "GitHub Actions handles CI/CD, and the app deploys to Railway.",
      ],
      result: "Deployed on Railway with a working CI/CD pipeline.",
    },
  },
  {
    id: "calendar",
    title: "Calendar app",
    kicker: "Course project · Fall 2025",
    outcome:
      "Multi-calendar Java app with timezone-aware events, recurring series, conflict detection and CSV/iCal export.",
    role: "Co-developer on a two-person team",
    stack: ["Java", "Swing", "MVC", "JUnit", "Gradle"],
    categories: ["apps"],
    links: { live: null, github: "https://github.com/dharancool/Calendar-Application", video: null },
    image: {
      src: "/images/calendar.webp",
      width: 1400,
      height: 943,
      alt: "Java Swing calendar window showing December 2025 with a day selected",
    },
  },
]

/* ---------------------------------------------------------------------------
   EXPERIENCE: newest first. `caseStudy` links a role to a project sheet.
--------------------------------------------------------------------------- */

export const experience = [
  {
    company: "TensorIoT",
    role: "Software Engineering Intern",
    period: "Jun 2026 – Present",
    location: "Boston, MA",
    caseStudy: "edge-ai-pipeline",
    points: [
      "Architected an edge-to-cloud AI pipeline on AWS for a retail security platform. Cut camera-to-spoken-response latency from 8s to 4s, toward a 2s SLA.",
      "Built the multi-tenant operator console and customer dashboard (React, Lambda, DynamoDB) with MFA, role-based access and embedded payments.",
      "Added per-stage latency and cost tracking, CloudWatch alerting, and DynamoDB and Redshift audit logging.",
      "Set up CI that catches hardcoded secrets (TruffleHog, Gitleaks) and runs Playwright smoke tests before deployment.",
      "Led design reviews with client executives.",
    ],
  },
  {
    company: "NU Launch Labs",
    role: "Web Development Lead",
    period: "Sep 2026 – Present",
    location: "Boston, MA",
    caseStudy: "launch-labs",
    points: [
      "Designed and built the Launch Labs website (Next.js, TypeScript, Payload CMS, PostgreSQL) for a ~4,000-student org, so non-technical officers publish events, teams, leadership and announcements without developer help.",
      "Built RSVPs with server-side capacity and duplicate checks (database transactions, per-event locking, unique constraints), and a double opt-in mailing list with rate limiting and a honeypot.",
      "Delivered a WCAG 2.1 AA front end that works down to 320px, verified with Playwright and axe-core in CI, with automated deploys to Vercel.",
    ],
  },
  {
    company: "Centre for Cyber Physical Systems, VIT",
    role: "Research Intern",
    period: "Jun – Jul 2024",
    location: "Chennai, India",
    caseStudy: null,
    points: [
      "Designed a CNN-Transformer hybrid in PyTorch for mammogram classification: 88.69% accuracy and 0.95 AUC on CBIS-DDSM, 92.86% on the independent MIAS set.",
      "Co-authored the paper, published by Springer in 2025.",
    ],
  },
]

export const education = [
  {
    school: "Northeastern University, Khoury College",
    degree: "M.S. Computer Science · GPA 3.60",
    period: "Sep 2025 – May 2027",
    detail: "Data Structures & Algorithms, Database Management Systems, Cloud Computing, Programming Design Paradigms",
  },
  {
    school: "Vellore Institute of Technology, Chennai",
    degree: "B.Tech Computer Science and Engineering (AI & ML)",
    period: "Sep 2021 – Apr 2025",
    detail: null,
  },
]

/* ---------------------------------------------------------------------------
   SKILLS: plain grouped lists. No ratings, on purpose.
--------------------------------------------------------------------------- */

export const skills = [
  { group: "Languages", items: ["Java", "Python", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"] },
  {
    group: "Frameworks",
    items: ["Spring Boot", "Django", "FastAPI", "React", "Next.js", "Payload CMS", "React Native", "PyTorch", "scikit-learn", "Pandas", "NumPy"],
  },
  {
    group: "AWS",
    items: ["CDK", "Lambda", "IoT Core", "API Gateway", "Bedrock", "Polly", "SageMaker", "CloudWatch", "S3", "IAM"],
  },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "DynamoDB", "Redshift"] },
  {
    group: "Testing & CI/CD",
    items: ["JUnit 5", "Vitest", "Playwright", "axe-core", "Postman", "GitHub Actions", "TruffleHog", "Gitleaks"],
  },
  { group: "Tools", items: ["Git", "Docker", "Cursor", "Claude Code"] },
]

export const certifications = [
  "AWS Certified Cloud Practitioner",
  "Microsoft Azure Administrator Associate (AZ-104)",
]

/* ---------------------------------------------------------------------------
   RESEARCH
--------------------------------------------------------------------------- */

export const publication = {
  title:
    "Classification of benign and malignant breast lesions in mammograms using dense-unified multiscale attention network and data-efficient image transformers",
  venue: "The European Physical Journal Special Topics",
  publisher: "Springer",
  date: "April 2025",
  authors: "G. Idayachandiran, R. Karthik, S. Paavankumar, P. P. Deepthi Sri, T. Illakiya",
  summary:
    "A two-track network for mammograms. A DenseNet-based track with multiscale attention picks up local detail, and a data-efficient image transformer reads global context. I benchmarked the candidate models, built the PyTorch pipeline end to end, added SHAP explainability and co-wrote the paper.",
  url: "https://link.springer.com/article/10.1140/epjs/s11734-025-01618-8",
  results: [
    { value: "88.69%", label: "accuracy, CBIS-DDSM" },
    { value: "0.95", label: "AUC, CBIS-DDSM" },
    { value: "92.86%", label: "accuracy, MIAS (independent)" },
  ],
}

/* ---------------------------------------------------------------------------
   ABOUT: short and human. Rewrite freely in your own voice.
--------------------------------------------------------------------------- */

export const about = [
  "I studied computer science with an AI and ML focus at VIT Chennai, published a paper there, and moved to Boston for my master's at Northeastern.",
  "These days I spend most of my time on what sits around a model: the pipeline that feeds it, the API that serves it, and the screen someone actually uses. At TensorIoT that's AWS infrastructure and an operator console. At NU Launch Labs it's a website the officers can run without a developer.",
  // TODO: add one sentence about life outside code (a sport, a hobby, where you're from). It's what people remember.
]
