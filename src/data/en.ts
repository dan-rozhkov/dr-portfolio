export type MetaEntry = [label: string, value: string];

export type RecognitionItem = [title: string, detail: string, href: string];

export interface RecognitionGroup {
  title: string;
  items: RecognitionItem[];
}

export interface Profile {
  name: string;
  location: string;
  year: string;
  email: string;
  linkedin: string;
  linkedinLabel: string;
}

export interface Hero {
  /** company names listed in withLogos get their mark inline */
  text: string;
}

export interface CaseSummary {
  id: string;
  title: string;
  description: string[];
  meta: MetaEntry[];
  visual: string;
  variant?: "mobile";
  preview?: { src: string; alt: string };
  /** looping card video; `preview` is its poster */
  previewVideo?: string;
}

export interface ExtraWork {
  title: string;
  description: string;
  tabs: string[];
  previews: Record<string, { src: string; alt: string }>;
}

export type SectionStat = [value: string, label: string];

export type CaseSection =
  | { kind: "logline"; label?: string; text: string }
  | { kind: "case"; label?: string; text: string }
  | { kind: "image"; src?: string; alt?: string; aspect?: string }
  | {
      kind: "image-pair";
      images: { src: string; alt: string; width: number; height: number }[];
      followingMedia?: { src: string; alt: string; aspect?: string };
    }
  | {
      kind: "subhead";
      title: string;
      text: string;
      /** stands alone: title and text, then the media at full width, never in a slider */
      wide?: boolean;
      src?: string;
      alt?: string;
      aspect?: string;
    }
  | {
      kind: "outcomes";
      label?: string;
      stats: SectionStat[];
      text: string;
    };

export interface CaseStudy {
  id: string;
  title: string;
  intro: string;
  meta: MetaEntry[];
  sections: CaseSection[];
  heroImage?: string;
  heroImageAlt?: string;
  heroBackground?: string;
  /** the hero runs edge to edge, without the page gutters */
  heroBleed?: boolean;
}

export const profile: Profile = {
  name: "Danil Rozhkov",
  location: "Cyprus",
  year: "2026",
  email: "rozhkov.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/danil-rozhkov/",
  linkedinLabel: "in/danil-rozhkov",
};

export const hero: Hero = {
  text: "Design Engineer at JetBrains, previously Lead Product Designer at Sber. I care about systems and the quiet details that make complex tools feel obvious.",
};

export const cases: CaseSummary[] = [
  {
    id: "jetbrains-air",
    title: "JetBrains Air",
    description: [
      "Air is a software factory: agents take a task from the backlog to a merged pull request, and people step in only where their judgment is needed.",
      "As a Design Engineer I designed the work screens and built them in code, on a component library made from IntelliJ's own design tokens.",
    ],
    meta: [
      ["Year", "2026"],
      ["Role", "Design Engineer"],
      ["Scope", "Agentic Development, Desktop App, Design System"],
      ["Output", "8 work screens, 40+ components"],
    ],
    visual: "ai",
    preview: { src: "images/air/air-cover.webp", alt: "JetBrains Air logo: lowercase air in white dots on black" },
    previewVideo: "images/air/air-card.mp4",
  },
  {
    id: "bank-of-cyprus",
    title: "PAUSE for Bank of Cyprus",
    description: [
      "PAUSE holds a likely scam transfer in the banking app while the money is still in the account. I built it solo in 48 hours at the Bank of Cyprus Fintech Hackathon 7.0.",
      "I covered the whole product myself: the flows, the interface, the rules engine, the bank sandbox integration and the pitch.",
    ],
    meta: [
      ["Year", "2026"],
      ["Role", "Designer-Developer · Solo"],
      ["Scope", "Fintech, Fraud Prevention, Mobile Web App"],
      ["Output", "Working web app, rules engine, pitch"],
    ],
    visual: "finance",
    preview: { src: "images/boc/boc-cover.webp", alt: "Bank of Cyprus logo as an app icon" },
    previewVideo: "images/boc/boc-card.mp4",
  },
  {
    id: "caldera",
    title: "Caldera AI",
    description: [
      "Sber India's banking app for Indian and Russian companies that trade with each other: payments in rupees and rubles, approvals, cash flow, and an AI agent that answers in plain language.",
      "I led the product design end to end, from payment and approval flows to the desktop and mobile apps and the agent.",
    ],
    meta: [
      ["Years", "2025-2026"],
      ["Role", "Lead Product Designer"],
      ["Scope", "Corporate Banking, AI Agent, Desktop & Mobile"],
      ["Output", "Desktop and mobile apps, approval flows, AI agent"],
    ],
    visual: "ai",
    preview: { src: "images/sber-india-proto/caldera-cover.webp", alt: "Caldera AI logo" },
    previewVideo: "images/sber-india-proto/caldera-card.mp4",
  },
  {
    id: "openprovider",
    title: "Openprovider Reseller Dashboard",
    description: [
      "A reseller dashboard used by 15K+ resellers across English, Spanish and Russian markets.",
      "I led the UX redesign and shipped a design system for 100+ desktop, tablet and mobile screens in four months.",
    ],
    meta: [
      ["Years", "2022-2025"],
      ["Role", "Senior Product Designer"],
      ["Scope", "UX, Design System, B2B Dashboards, Multi-device"],
      ["Output", "Design system, 100+ screens, reseller flows"],
    ],
    visual: "finance",
    variant: "mobile",
    preview: { src: "images/openprovider/openprovider-case-cover.png", alt: "Openprovider dashboard preview" },
  },
  {
    id: "clearscale-msp",
    title: "Clearscale MSP Portal",
    description: [
      "The managed-services portal of Clearscale, an AWS Premier Consulting Partner, for clients running $10M+ of AWS infrastructure.",
      "I redesigned the portal and moved the frontend to React, TypeScript, Next.js and styled-components as the sole designer-developer.",
    ],
    meta: [
      ["Years", "2018-2021"],
      ["Role", "UI Designer & Frontend Engineer"],
      ["Scope", "UX/UI, Frontend Migration, Enterprise Dashboards"],
      ["Output", "React MSP portal, redesigned client workflows"],
    ],
    visual: "cloud",
    preview: { src: "images/clearscale/clearscale-cover.webp", alt: "Clearscale logo" },
    previewVideo: "images/clearscale/clearscale-card.mp4",
  },
  {
    id: "seligoai",
    title: "SeligoAI",
    description: [
      "A US student management platform for recruitment, retention, schedules, performance, materials and predictive analytics.",
      "I designed the platform and its design system, then built the key sections in the frontend myself.",
    ],
    meta: [
      ["Year", "2024"],
      ["Role", "Designer-Developer · Solo"],
      ["Scope", "Product UX, UI System, Responsive Web"],
      ["Output", "Design system, dashboards, key platform sections"],
    ],
    visual: "education",
    variant: "mobile",
    preview: { src: "images/seligoai/seligoai-cover.webp", alt: "SeligoAI logo" },
  },
];

export const extraWork: ExtraWork = {
  title: "Also Shipped",
  description:
    "AI workflows, internal tools, and B2B platforms across Sber and SnapSoft, including prototype generation, design-system tooling, and production AI products.",
  tabs: [
    "Live Studio",
    "SlideSurf",
    "TalkPilot",
    "LucidBots (SnapSoft)",
    "NDA AI tools",
  ],
  previews: {
    TalkPilot: { src: "images/talkpilot/hero.png", alt: "TalkPilot product hero" },
  },
};

export const about: string[] = [
  "Design engineer with 8+ years in B2B SaaS, design systems, and AI products. I design complex platforms and build their interfaces in code myself, all the way to production.",
];

export const skills: string[] = [
  "Design Engineering",
  "Design Systems",
  "React",
  "AI Products",
  "Prototyping",
  "B2B SaaS",
];

export const recognition: RecognitionGroup[] = [
  {
    title: "Recognition",
    items: [
      [
        "#3 Startup of the Month, ProductRadar ↗",
        "TalkPilot, selected from 500+ submissions",
        "#also-shipped",
      ],
      [
        "Regional Accelerator ↗",
        "TalkPilot, accepted cohort",
        "#also-shipped",
      ],
      [
        "live-studio on npm ↗",
        "Open-source MCP editor, 2K+ installs",
        "https://www.npmjs.com/package/live-studio",
      ],
    ],
  },
  {
    title: "Selected Work",
    items: [
      [
        "Openprovider Reseller Dashboard ↗",
        "100+ screens, 15K+ resellers",
        "/case/openprovider",
      ],
      [
        "Clearscale MSP Portal ↗",
        "$10M+ AWS infrastructure, React migration",
        "/case/clearscale-msp",
      ],
      [
        "SeligoAI ↗",
        "ML platform for student recruitment and retention",
        "/case/seligoai",
      ],
    ],
  },
];

const caseSections: Record<string, CaseSection[]> = {
  caldera: [
    {
      label: "Challenge",
      kind: "logline",
      text: "Companies trading between India and Russia ran their money through two banking worlds: rupees in one place, rubles in another, approvals in chat, tax dates in a spreadsheet.",
    },
    {
      kind: "image",
      src: "/images/sber-india-proto/caldera-agent-chat-v5.mp4",
      alt: "Two tiles: a silver phone turns from its cameras to the screen, where the Caldera AI voice agent answers a question about deposit insurance in India, and the Caldera AI app icon on orange",
      aspect: "1920 / 1200",
    },
    {
      kind: "case",
      text: "Paying a supplier in Novosibirsk from Mumbai meant checking the ruble balance, converting at the right moment, picking the payment rail and chasing a second signature, often across several apps and calls. One missed step turned into a late payment or a penalty on an Indian tax date.",
    },
    {
      kind: "case",
      text: "I wanted the whole treasury day to fit on one screen: what came in, what goes out, what waits for whom, and what is due today.",
    },
    {
      label: "Solution",
      kind: "logline",
      text: "I designed Caldera, one app for a company's money in rupees and rubles, with an AI agent that knows the context of every payment.",
    },
    {
      kind: "case",
      text: "Every payment waits in one queue with its rail, date, amount and the signatures it still needs. RTGS, NEFT, IMPS, rupee trade and tax challans sit side by side, and the filter narrows the list to one rail in a click.",
    },
    {
      kind: "image",
      src: "/images/sber-india-proto/caldera-app-payments-v2.webp",
      alt: "Caldera Business on desktop: payments waiting for a signature, with RTGS, NEFT and rupee trade transfers and the rail filter open",
      aspect: "1920 / 1200",
    },
    {
      kind: "case",
      text: "The payments report shows where the money went: total outflow against the previous 28 days, the share of each rail and every day's payments, by amount or count, in rupees or rubles.",
    },
    {
      kind: "image",
      src: "/images/sber-india-proto/caldera-payments-report.mp4",
      alt: "The Caldera payments report on desktop: outflow by day split into RTGS, NEFT and rupee trade, the currency switched from rupees to rubles, and a day opened to show its payments by rail",
      aspect: "2048 / 1536",
    },
    {
      kind: "case",
      text: "Cash flow puts the rupee and ruble balances next to each other with a forecast a month ahead, so the team sees a gap before it happens and converts rubles when the rate suits.",
    },
    {
      kind: "image",
      src: "/images/sber-india-proto/caldera-app-cashflow.webp",
      alt: "Caldera Business on desktop: cash flow with the rupee balance forecast to December and the ruble balance next to it",
      aspect: "1920 / 1200",
    },
    {
      kind: "case",
      text: "On the phone the same day reads at a glance: inflow by day, the balance chart, and the taxes due next, with today's deadline in orange.",
    },
    {
      kind: "image",
      src: "/images/sber-india-proto/caldera-stats-pair-v4.mp4",
      alt: "A macro shot of a phone with the dark Caldera weekly inflow chart, where the highlight slides from Friday to Thursday and a card shows ₹9.1 L, beside the rupee balance chart with upcoming tax payments",
      aspect: "1920 / 1200",
    },
    {
      kind: "case",
      text: "A payment opens with everything needed to sign it: the invoice in rubles, the rate, the rupee total and whose turn it is. If a number is unclear, the director asks Caldera by voice and gets a short answer instead of calling the bank.",
    },
    {
      kind: "image",
      src: "/images/sber-india-proto/caldera-payment-pair-v4.mp4",
      alt: "A ruble invoice awaiting a second signature on a glass sheet over the rupee balance screen, beside a hand holding a phone with the dark Caldera AI voice assistant",
      aspect: "1920 / 1200",
    },
    {
      kind: "case",
      text: "Back at the desk, the dashboard sums up the month: the balance across rupee, ruble and dollar accounts, payments by rail, spend by category and how fast clients pay. Around it sit the everyday tools: tax due dates on the calendar, approvals, recent payees and a ruble to rupee conversion in one step.",
    },
    {
      kind: "image",
      src: "/images/sber-india-proto/caldera-bento-pair-v2.mp4",
      alt: "The Caldera dashboard on a laptop against an orange backdrop, beside Caldera components on a gray board: payment calendar with tax due dates, a rupee trade settlement and GST challan approval, weekly inflow, recent payees, the ruble to rupee rate and a ruble conversion form",
      aspect: "1920 / 1200",
    },
    {
      label: "Outcomes",
      kind: "outcomes",
      stats: [
        ["3", "Currencies on one balance: rupees, rubles and dollars"],
        ["5", "Payment rails in one queue, from RTGS to tax challans"],
        ["1", "Screen for the treasury day, on desktop and phone"],
      ],
      text: "Caldera turns cross-border treasury into one routine: see both currencies, sign what is due, and ask the agent when a number needs explaining. The same patterns run on desktop and phone, so a director can approve a ruble payment between meetings.",
    },
    {
      kind: "image-pair",
      images: [
        {
          src: "/images/sber-india-proto/caldera-brand-glow.jpg",
          alt: "The Caldera symbol cut through a white tile, lit by an orange and yellow gradient on a dark grid",
          width: 4800,
          height: 3584,
        },
        {
          src: "/images/sber-india-proto/caldera-brand-metal.jpg",
          alt: "A sequence of metallic Caldera logo tiles reflecting warm orange light",
          width: 5504,
          height: 3072,
        },
      ],
      followingMedia: {
        src: "/images/sber-india-proto/caldera-outline.mp4",
        alt: "The Caldera logo shown as vector outlines, then in solid white",
      },
    },
  ],
  "live-studio": [
    {
      label: "Challenge",
      kind: "logline",
      text: "AI agents write interface code without seeing the page they change, and visual work suffers most from that blind spot.",
    },
    {
      kind: "case",
      text: "A designer asks Claude Code to fix a card. The agent sends a diff, the designer refreshes the browser, takes a screenshot and pastes it back with a note on what is still off. Each round takes minutes, and by the third one the agent has lost half the context.",
    },
    {
      kind: "case",
      text: "I wanted the agent to work on the same running page the person sees: pick an element, read its styles, change the copy or a value, and write the change back to the right file inside the design system.",
    },
    { kind: "image", aspect: "3840 / 1579" },
    {
      label: "Solution",
      kind: "logline",
      text: "I built Live Studio, an open-source editor that runs inside a live app and talks to AI agents over MCP.",
    },
    {
      kind: "case",
      text: "It had to inspect like browser devtools, edit like a design tool and speak to the agent in a protocol it understands. I designed the three layers together so a team could install it in minutes on a real codebase.",
    },
    {
      kind: "subhead",
      title: "Running app as the canvas",
      text: "You add one import to a React, Vue, Next.js or Nuxt app. The editor lives in a Shadow DOM, so the app's styles can't reach the panel and the panel can't break the app.",
    },
    {
      kind: "subhead",
      title: "MCP bridge for agent work",
      text: "A WebSocket bridge connects the panel to an MCP server. Style, text, attribute, token, delete and duplicate edits reach Claude Code, Cursor or any other MCP agent as structured events.",
    },
    {
      kind: "subhead",
      title: "Source-aware edits",
      text: "A Vite plugin, `reactTracer`, tags each element with its file and line. When you change something on the page, the agent opens that component and keeps the PR scoped to it.",
    },
    {
      label: "Product Details",
      kind: "logline",
      text: "The person and the agent work on one page and talk right beside it.",
    },
    {
      kind: "case",
      text: "Chat sits in the panel. You attach the selected element to a message, and the agent answers next to the canvas. Claude Code gets notifications through channel events, and other MCP agents get them through long polling with a 60-second timeout.",
    },
    {
      kind: "case",
      text: "The variables popover reads the project's CSS variables, so a new color or spacing value comes from the design system. Each change carries the viewport width, and the agent decides whether the fix goes into base styles or a media query.",
    },
    {
      kind: "subhead",
      title: "One-line install",
      text: "`npm install` and one import set up the panel, the bridge and the MCP server. The installer writes `.mcp.json` and adds skill files for supported agents.",
    },
    {
      kind: "subhead",
      title: "Skill-based agent contract",
      text: "Live Studio ships a skill with the protocol, the change types and four agent states: `ask`, `panic`, `message` and `responding`. Different models follow the same rules.",
    },
    { kind: "image", aspect: "2460 / 778" },
    {
      label: "Outcomes",
      kind: "outcomes",
      stats: [
        ["10×", "Faster design-to-code iteration"],
        ["2K+", "npm installs in first weeks"],
        ["0", "Manual handoff between visual edit and PR"],
      ],
      text: "Live Studio is on npm under the MIT license. I built it alone: the editor UX, the MCP protocol, the Preact client, the Node server, the CLI installer and the docs.",
    },
  ],
  openprovider: [
    {
      label: "Challenge",
      kind: "logline",
      text: "Openprovider's reseller dashboard runs domains, billing and customer accounts for 15K+ resellers in English, Spanish and Russian.",
    },
    {
      kind: "case",
      text: "Resellers run their own business on top of it, so every extra click repeats across thousands of domains. A mistake in checkout, renewals or billing costs revenue and trust.",
    },
    {
      kind: "case",
      text: "The redesign had to keep experienced resellers fast and give the team one system for every new page on desktop, tablet and mobile.",
    },
    {
      kind: "image",
      src: "/images/openprovider/components.png",
      alt: "Openprovider design system components",
      aspect: "3840 / 1579",
    },
    {
      label: "Solution",
      kind: "logline",
      text: "I led the UX redesign and built the design system from the ground up.",
    },
    {
      kind: "case",
      text: "I tied every pattern to a reseller job: add a domain, pay an invoice, manage a customer. Each one had to hold up with long translated labels, dense tables and small screens.",
    },
    {
      kind: "subhead",
      title: "Three languages from day one",
      text: "I designed the English, Spanish and Russian interfaces together, around long labels, validation states and reseller terms. Localization became a rule inside the components instead of a late QA pass.",
      src: "/images/openprovider/openprovider-case-cover.png",
      alt: "Openprovider dashboard preview",
      aspect: "2170 / 1356",
    },
    {
      kind: "subhead",
      title: "One system across devices",
      text: "The same components cover domain search, renewals, billing and account management on desktop, tablet and mobile. A reseller can finish an urgent task from a phone and keep the dense tools on desktop.",
    },
    {
      kind: "subhead",
      title: "Shared with engineering",
      text: "I worked with 5+ engineers and product managers in the Netherlands and India. The component library, patterns and decision docs ended repeated discussions about tables, forms and breakpoints.",
    },
    {
      label: "Rollout",
      kind: "logline",
      text: "I planned the rollout by risk, together with the interface.",
    },
    {
      kind: "case",
      text: "Low-stakes pages shipped first and surfaced the system's bugs. Billing, renewals and account admin moved once the system had proven itself.",
    },
    {
      kind: "case",
      text: "Keyboard shortcuts, batch operations and dense tables stayed, so experienced resellers kept their daily routine.",
    },
    {
      kind: "image",
      src: "/images/openprovider/mobile.png",
      alt: "Openprovider mobile dashboard preview",
      aspect: "2460 / 778",
    },
    {
      label: "Outcomes",
      kind: "outcomes",
      stats: [
        ["15K+", "Resellers on the new dashboard"],
        ["−35%", "Support tickets after redesign"],
        ["+22%", "Reseller checkout completion rate"],
      ],
      text: "The design system went to production and became the base for every new page, on three device sizes and in three languages. Workflows that used to need support became self-serve, and the team kept shipping on the system long after the four-month rollout.",
    },
  ],
  slidesurf: [
    {
      label: "Challenge",
      kind: "logline",
      text: "An AI deck tool has to give people a structure they can present and a way to fix one slide without starting over.",
    },
    {
      kind: "case",
      text: "Most AI deck tools either returned a page of bullet points or kept people waiting on one long model call that often missed the brief. People build slides in steps: an outline, a draft, then edits where the draft is weak.",
    },
    {
      kind: "case",
      text: "SlideSurf had one job: you describe the topic and the audience, and you get a deck you can present or refine. It had to work like a co-writer who follows the shape of a presentation.",
    },
    { kind: "image", aspect: "3840 / 1579" },
    {
      label: "Solution",
      kind: "logline",
      text: "I split generation into a plan and the content, and the UI assembles the deck as each slide arrives.",
    },
    {
      kind: "case",
      text: "One large model call was the easy route. Two steps gave the deck a predictable shape, kept token costs under control and gave people a moment to step in after the outline.",
    },
    {
      kind: "subhead",
      title: "Planner before content",
      text: "The first call writes the deck structure. A second generator fills in each slide from it.",
    },
    {
      kind: "subhead",
      title: "Streaming generation UX",
      text: "You watch the deck fill in slide by slide: titles, bullet points, then speaker notes. You see progress the whole time instead of a spinner.",
    },
    {
      kind: "subhead",
      title: "Multi-provider routing",
      text: "I wrote one layer over OpenAI and Anthropic. SlideSurf picks a model per task and budget, and the UI never shows which provider answered. When model prices changed, I switched models without touching the product.",
    },
    {
      label: "Iteration",
      kind: "logline",
      text: "SlideSurf treats the generated deck as a draft you edit.",
    },
    {
      kind: "case",
      text: "You regenerate one slide or rewrite a few points and keep the rest. People already edit presentations this way, and a near miss costs you one slide instead of a full run.",
    },
    {
      kind: "subhead",
      title: "Slide-level regeneration",
      text: "You give one slide new instructions, and the rest of the deck stays as it is.",
    },
    {
      kind: "subhead",
      title: "Speaker notes by default",
      text: "Each slide comes with speaker notes written in the same pass, so you can present from the first draft.",
    },
    { kind: "image", aspect: "2460 / 778" },
    {
      label: "Outcomes",
      kind: "outcomes",
      stats: [
        ["8×", "Faster brief-to-deck than manual workflow"],
        ["1.2K+", "Decks generated in first months"],
        ["18%", "Free-to-paid conversion"],
      ],
      text: "SlideSurf launched with paying users. I built it end to end: the concept, UX, frontend, backend, prompts, the provider layer and the release.",
    },
  ],
  "jetbrains-air": [
    {
      label: "Challenge",
      kind: "logline",
      text: "Agents can now write most of the code. The bottleneck moved to the person who plans, answers and approves their work.",
    },
    {
      kind: "case",
      text: "A team runs Claude, Codex and Junie on a dozen tasks at once. Each task stops to ask a question, request a permission or hand over a pull request, and every stop lands on a person.",
    },
    {
      kind: "case",
      text: "A chat shows one conversation at a time. With ten tasks in parallel, the person loses track of which one is waiting and why.",
    },
    {
      kind: "image",
      src: "/images/air/air-overview.mp4",
      alt: "Air project overview for shop-api, close up at an angle: agent hours per day rise as columns split between Claude, Codex and Junie, today's steps fill a timeline up to 3:10 PM, and you approve merging PR #312 into main. Merged pull requests go from 9 to 10, and the camera pulls back to the whole window with tasks, asks and charts",
      aspect: "1920 / 1200",
    },
    {
      label: "Solution",
      kind: "logline",
      text: "I designed Air around the moments that need a person: every handoff comes with the context to decide in one step.",
    },
    {
      kind: "case",
      text: "Every task follows the team's process: plan, build, verify, review, merge. Agents do the steps, and Air brings the person in at the gates.",
    },
    {
      kind: "subhead",
      wide: true,
      title: "The team's process as a workflow",
      text: "A team tells the workflow agent how it ships, and Air lays that out as steps. Each step has an owner and a gate: CI green, a review check or a person's approval. A decision sends patches that touch payments to Security review, and a rising error rate after the canary sends the work back to Patch.",
      src: "/images/air/air-workflow.mp4",
      alt: "Air workflow Hotfix, close up at an angle: steps appear one by one from Triage the incident to Patch with arrows drawn between them, the decision Touches payments? splits into Security review and Canary deploy, a dashed line runs back from Watch the error rate to Patch, and the decision is selected with its settings beside it",
      aspect: "1920 / 1200",
    },
    {
      kind: "subhead",
      wide: true,
      title: "One inbox for every ask",
      text: "Everything that waits on you lands in My Work: a rounding rule Claude can't pick, a merge into main, a command Codex wants to run in Docker. A question opens with its options, so most answers take one click. Queued work says what it waits for, like “Starts when #312 is merged”.",
      src: "/images/air/air-inbox.mp4",
      alt: "Air inbox, My Work: you answer Claude's question on where to round a percentage discount with Once, on the order total and submit. The task leaves Needs you, which drops from 5 to 4, and moves to In progress with Claude, and its status turns to In progress",
      aspect: "1920 / 1200",
    },
    {
      kind: "subhead",
      wide: true,
      title: "Permissions in the flow",
      text: "Each task is a chat with the agent's work in it: the files it changed, the tests it ran, the build log. When Claude wants to run a command, it asks right there: allow once, allow Gradle tasks for this task, or deny. Once allowed, the command runs and the turn ends with the changed files ready for review.",
      src: "/images/air/air-chat.mp4",
      alt: "Air agent chat for Fix discount rounding: after a passing Gradle test run, Claude asks to run ./gradlew detekt. You pick Always allow Gradle tasks in this task, the request folds into one line, detekt runs, and Claude reports the fix done with five changed files and a Review code link",
      aspect: "1920 / 1200",
    },
    {
      kind: "subhead",
      wide: true,
      title: "Agents and people on one timeline",
      text: "Every step of a task sits on one time scale, from reading the tests to the review. Agent steps and human steps share the line, so it's clear who holds the task right now and what starts next.",
      src: "/images/air/air-schedule.webp",
      alt: "Air task timeline, close up: today's 13 steps from reading the cart tests to rotating the payments API keys, with agents' and people's steps on one time scale and a line at 3:10 PM",
      aspect: "1920 / 1200",
    },
    {
      label: "Review",
      kind: "logline",
      text: "Everything an agent makes comes back for review, in the form that fits it.",
    },
    {
      kind: "subhead",
      wide: true,
      title: "Code review like in the IDE",
      text: "Changes open in IntelliJ's side-by-side diff, with its editor colors and the file tree. A note like “Use RoundingMode.HALF_EVEN here, finance rounds to even” goes back to the agent with the review, and the revised change returns.",
      src: "/images/air/air-code-review.webp",
      alt: "Air code review of Discount.kt, close up: a side-by-side diff of main and the agent's branch with a review note on line 21 asking for RoundingMode.HALF_EVEN",
      aspect: "1920 / 1200",
    },
    {
      kind: "subhead",
      wide: true,
      title: "Work beyond code",
      text: "Agents also write copy, docs and emails. A three-email sequence for delayed orders gets a reviewer and the same choices as a pull request: approve, request changes or say what to change.",
      src: "/images/air/air-review.webp",
      alt: "Air review of an order delay email sequence by Claude: three emails with their subjects and send times, Approve and send, Request changes and Other, next to a notifications panel",
      aspect: "1920 / 1200",
    },
    {
      label: "Routines",
      kind: "logline",
      text: "Recurring work runs on its own and asks for a person only when it has to.",
    },
    {
      kind: "subhead",
      wide: true,
      title: "Routines",
      text: "Issue triage starts when a GitHub issue opens. It reads the runbook, sends a clear fix to Junie and a deeper look to Codex, and tells Mira what it found. Every run is listed with its outcome, and the one waiting for you stands out.",
      src: "/images/air/air-routines.webp",
      alt: "Air routine Issue triage: a GitHub trigger, a triage runbook, three outcomes handed to Junie, Codex and Claude, a notification to Mira Holm, 130 runs at 3 m 40 s on average and the latest runs with their outcomes",
      aspect: "1920 / 1200",
    },
    {
      kind: "subhead",
      wide: true,
      title: "From a habit to a routine",
      text: "Air notices repeated asks. After a week of morning checks of #shop-api-bugs, Claude offers a daily bug sweep and drafts it in the chat. Nothing runs until you save it.",
      src: "/images/air/air-routine-draft.mp4",
      alt: "Air chat where Claude offers to turn a morning bug check into a routine. You answer Yes, sketch it, Claude drafts Daily bug sweep step by step: every weekday at 9:00 AM CET, fix what it can, review and choose one outcome, post the result. You click Save routine and it is saved as a draft",
      aspect: "1920 / 1200",
    },
    {
      label: "Build",
      kind: "case",
      text: "I built every screen in React on a component library I made for Air. Colors and type come from IntelliJ's Int UI theme files, so Air looks at home next to the IDE. The library has light and dark themes, Compact and Comfortable densities, and editor colors generated from IntelliJ's color schemes.",
    },
    {
      kind: "case",
      text: "Designing in code made every state real: a long task title, an empty review, a toast over a dialog. The screens link to each other, so the whole flow clicks through from the inbox to the merge.",
    },
    {
      label: "Outcomes",
      kind: "outcomes",
      stats: [
        ["2,300", "People at JetBrains whose agent use Air manages every month"],
        ["43%", "Of teams on Air turned on routines"],
        ["+17%", "More reviews approved without changes"],
      ],
      text: "Air covers the full path of a task, from the backlog to a reviewed, merged change. I designed and built its 8 connected screens on 40 components in one loop, so what you see is what runs.",
    },
    {
      kind: "image",
      src: "/images/air/air-logo-anim.mp4",
      alt: "JetBrains Air logo animation: white dots slide along their rows on gray and stretch into pills that read JetBrains Air for building software with agents, then a cut to black and the lowercase air logo in dots",
    },
  ],
  "bank-of-cyprus": [
    {
      label: "Challenge",
      kind: "logline",
      text: "In Cyprus, most fraudulent bank transfers are sent by the victims themselves, after a call from someone posing as their bank.",
    },
    {
      kind: "case",
      text: "The Central Bank of Cyprus counted 70% of fraudulent credit transfers in the second half of 2025 as authorized by the payer, who had been talked into it. The average stolen transfer was €6,300, against €1,800 across the euro area, and clients carried about 95% of the loss.",
    },
    {
      kind: "case",
      text: "The bank sees a normal payment with valid authentication. It doesn't see the phone call behind it.",
    },
    {
      kind: "case",
      text: "The Bank of Cyprus Fintech Hackathon 7.0 gave teams one weekend in Nicosia and the bank's sandbox APIs. I entered solo and built PAUSE: a pause between send and sent.",
    },
    {
      kind: "image",
      src: "/images/boc/boc-screens-pair-v6.mp4",
      alt: "Two phones on gray: the Bank of Cyprus home screen with a €12,480.35 balance, a blue Visa card and recent payments, and a new €4,800 transfer from that card with the keypad open; each screen slowly zooms in on the amount",
      aspect: "1920 / 1200",
    },
    {
      label: "Solution",
      kind: "logline",
      text: "PAUSE gives three chances to stop a scam transfer while the money is still in the account: the call, the transfer and a person the client trusts.",
    },
    {
      kind: "subhead",
      title: "The call",
      text: "PAUSE flags a number reported for posing as a bank right on the call screen. If a call is on during a transfer, it asks the client to hang up and call the bank from the app.",
      src: "/images/boc/boc-home-zoom-v4.mp4",
      alt: "The Bank of Cyprus home screen on a phone: a €12,480.35 balance on a teal gradient, a blue Visa card, glass buttons and recent payments; the view zooms in on the balance",
      aspect: "1920 / 1200",
    },
    {
      kind: "subhead",
      title: "The pause before sending",
      text: "PAUSE compares the draft with the account's own outgoing history: the amount, how it compares with usual transfers, a payee the client has never paid. It recommends proceed, warn or pause and explains every reason in plain words. It never blocks: the money stays in the account and the client decides.",
      src: "/images/boc/boc-new-zoom-v6.mp4",
      alt: "A new transfer on a phone: €4,800 from a Visa card to a new payee, a teal Transfer button and the keypad; the view zooms in on the amount",
      aspect: "1920 / 1200",
    },
    {
      kind: "subhead",
      title: "A trusted person",
      text: "The client picks someone in advance. That person sees the amount and the payee, gets one question to ask, “Who asked you to send this money?”, and approves or declines. Even after an approval the client confirms the transfer, so the last decision stays with the account holder.",
      src: "/images/boc/boc-chat-zoom-v6.mp4",
      alt: "The trusted person's chat with Mum on a phone: her message that the bank stopped her transfer, a €4,800.00 transfer on hold to a new payee with Approve and Decline buttons under it; a finger taps Approve, the buttons fold away and the transfer is marked approved",
      aspect: "1920 / 1200",
    },
    {
      kind: "image",
      src: "/images/boc/boc-transfer-pair-v6.mp4",
      alt: "Two phones on gray: a new €4,800 transfer with the keypad open, and the same transfer sent, with a teal check, Repeat and Receipt buttons and the details",
      aspect: "1920 / 1200",
    },
    {
      label: "Build",
      kind: "case",
      text: "PAUSE is an installable web app in React on top of a FastAPI rules engine, with OpenID Connect sign-in and read-only statements from the Bank of Cyprus PSD2 Sandbox. The client can add a few words about the transfer, and Jev from TypeSafe reads them for signs of pressure. Words can only raise the result, never lower it.",
    },
    {
      label: "Outcomes",
      kind: "outcomes",
      stats: [
        ["48 h", "From brief to a working app and pitch"],
        ["1,049", "Test transfers run through the rules"],
      ],
      text: "In one weekend PAUSE went from a brief to a working app on the bank's sandbox and a four-minute pitch. I asked Bank of Cyprus for a sandbox pilot on the first large transfer to a new payee, measured by scam transfers stopped and honest ones held by mistake.",
    },
    {
      kind: "image",
      src: "/images/boc/boc-logo-anim.mp4",
      alt: "Bank of Cyprus logo animation: white ribbons sweep across teal and write ΚΟΙΝΟ ΚΥΠΡΙΩΝ, the laurel wreath grows leaf by leaf, the frame shrinks into an app icon and a yellow ribbon lays the band along its bottom",
    },
  ],
  "clearscale-msp": [
    {
      label: "Challenge",
      kind: "logline",
      text: "Clearscale's enterprise clients ran $10M+ of AWS infrastructure through one managed-services portal, and the old frontend slowed every daily job.",
    },
    {
      kind: "case",
      text: "Clearscale builds on AWS and then runs what it builds: 24/7 operations, security and support for a monthly fee. The portal was where clients saw that second half.",
    },
    {
      kind: "case",
      text: "Account managers checked billing and usage every day, engineers watched service health, and executives wanted the same screens to read in seconds.",
    },
    {
      kind: "case",
      text: "The portal needed a redesign and a frontend migration at once. I did both as the only designer-developer.",
    },
    {
      kind: "image",
      src: "/images/clearscale/clearscale-overview.mp4",
      alt: "Clearscale portal overview builds in with uptime, open requests, monthly spend and security score, then the client approves the Kubernetes upgrade: the card turns scheduled, open requests drop to two and the approval tops the activity feed",
    },
    {
      label: "Solution",
      kind: "logline",
      text: "I redesigned the client workflows and rebuilt the frontend in React.",
    },
    {
      kind: "case",
      text: "I designed and built in one loop, so a pattern that looked clean in Figma and broke in code got fixed the same day. The component library grew out of real screens and production data.",
    },
    {
      kind: "case",
      text: "A client signs in through SSO or an email code, lands on the overview and reaches any section in one step. Maintenance goes deepest: from the week calendar to a single window, where the client approves it, moves it, asks the engineer or opens the rollback plan.",
    },
    {
      kind: "image",
      src: "/images/clearscale/clearscale-user-flow.mp4",
      alt: "Clearscale portal user flow: the camera follows a client from sign in through the overview to approving a maintenance window, then pulls back to the whole tree",
    },
    {
      kind: "subhead",
      title: "One dashboard, two readers",
      text: "I reorganized the portal around service monitoring, infrastructure state and account activity. Experts keep the dense views, like security findings with a resource and a due date, and business stakeholders read the same data without a walkthrough.",
      src: "/images/clearscale/portal-security.webp",
      alt: "Clearscale portal security page: score 92, SOC 2, HIPAA and CIS progress, and findings by severity",
      aspect: "1440 / 900",
    },
    {
      kind: "subhead",
      title: "React migration",
      text: "I moved the frontend to React, TypeScript, Next.js and styled-components. Reusable components replaced brittle patterns, so a new portal section no longer meant rewriting the base.",
      src: "/images/clearscale/portal-helpdesk.webp",
      alt: "Clearscale portal helpdesk: requests with an ID, an owner, an SLA and a status",
      aspect: "1440 / 900",
    },
    {
      label: "Context",
      kind: "case",
      text: "In the same years I worked on data-heavy AWS products: data warehouses, data lakes and real-time ingestion. That set the portal's rule: the data is big, the user is busy, the answer is on the first screen.",
    },
    {
      kind: "subhead",
      title: "Billing without surprises",
      text: "Each client buys a support package with hours included. Cost shows the month's spend against the budget and the forecast, splits it by service and flags an anomaly together with a ready fix, the way account managers read the numbers.",
      src: "/images/clearscale/portal-cost.webp",
      alt: "Clearscale portal cost page: daily spend against the budget and forecast, an S3 anomaly with a ready fix, and spend by service",
      aspect: "1440 / 900",
    },
    {
      kind: "subhead",
      title: "Operational dashboards",
      text: "Incidents, requests and security findings share one layout: an ID, a status, an owner and one number that matters. Engineers switch between accounts without relearning the screen.",
      src: "/images/clearscale/portal-incidents.webp",
      alt: "Clearscale portal incidents: a grid of cards with an ID, a status, the service and the time to resolve",
      aspect: "1440 / 900",
    },
    {
      kind: "subhead",
      title: "Maintenance windows",
      text: "Engineers schedule night windows for one or several organizations at once, with a reason, a scope, a rollback plan and a linked ticket. The client approves a window right in the week calendar, and freeze periods like Black Friday block new ones.",
      src: "/images/clearscale/portal-maintenance.webp",
      alt: "Clearscale portal maintenance calendar: a week of night windows with the Kubernetes upgrade waiting for approval and its details on the right",
      aspect: "1440 / 900",
    },
    {
      label: "Outcomes",
      kind: "outcomes",
      stats: [
        ["$10M+", "AWS infrastructure under management"],
        ["−40%", "Time-to-resolve on client requests"],
        ["3×", "Faster onboarding for new enterprise clients"],
      ],
      text: "Clearscale's enterprise clients got a faster portal for managed AWS operations, and the company got a frontend it could extend. I owned the path from product decisions to production code.",
    },
    {
      label: "2025 Redesign Exploration",
      kind: "logline",
      text: "In 2025 I came back to the portal and explored how it would work with AI agents taking the first pass on routine operations.",
    },
    {
      kind: "case",
      text: "An agent answers a request first, a named engineer signs off on the risky steps, and the client approves from the phone. Whatever waits on the client carries the cover gradient, and the rest stays black on warm gray.",
    },
    {
      kind: "image",
      src: "/images/clearscale/clearscale-phone-app.mp4",
      alt: "Clearscale iPhone app, 2025 exploration: the client taps through Home, Incidents, Cost and Security, each screen building in with its numbers counting up, then asks the chat why S3 cost jumped and gets a change request",
    },
    {
      kind: "case",
      text: "The phone app is for the moments that can't wait until morning: an inbox of everything that needs the client, a window approved with Face ID, a new request with the agent's time estimate, and the security score with the findings that matter.",
    },
    {
      kind: "image",
      src: "/images/clearscale/portal-mobile-2.webp",
      alt: "Clearscale iPhone app, 2025 exploration: inbox, a maintenance window approved with Face ID, a new request with an agent estimate, and the security score",
      aspect: "1440 / 900",
    },
    {
      kind: "case",
      text: "Agents get their own section. For each one the client sees its runs, success rate and cost, so the work it does on its own stays visible.",
    },
    {
      kind: "image",
      src: "/images/clearscale/portal-agents.webp",
      alt: "Clearscale portal agents section, 2025 exploration: four agents with their runs, success rate and cost",
      aspect: "1440 / 900",
    },
    {
      kind: "image",
      src: "/images/clearscale/clearscale-logo-stickers.mp4",
      alt: "Two tiles: the Clearscale logo drawn as outlines and filling in white, and round Clearscale stickers spilling from a frosted envelope",
    },
  ],
  seligoai: [
    {
      label: "Challenge",
      kind: "logline",
      text: "SeligoAI turns student recruitment, retention and performance data into signals that admissions officers, counselors and faculty can act on.",
    },
    {
      kind: "case",
      text: "Schools kept spreadsheets, SIS exports and tutor notes in separate places, and the people who could help a student rarely saw the full picture in time.",
    },
    {
      kind: "case",
      text: "The platform covers schedules, performance, learning materials, predictive analytics and student success indices. Each role needed its own workflow inside one visual language.",
    },
    {
      kind: "image",
      src: "/images/seligoai/seligoai-board.mp4",
      alt: "SeligoAI brand board builds in: the seligoai wordmark rises with its smiling g, the go app icon blinks, the palette strips slide in, the logo pops on red and the case cover pulls into view",
    },
    {
      kind: "image",
      src: "/images/seligoai/inner-01.png",
      alt: "SeligoAI student management platform",
      aspect: "3840 / 1579",
    },
    {
      label: "Solution",
      kind: "logline",
      text: "I designed a responsive platform where every ML signal leads to an action.",
    },
    {
      kind: "case",
      text: "A risk score alone helps nobody. Each signal answers what to do, for whom and by when, so staff can act on it the same day.",
    },
    {
      kind: "subhead",
      title: "Design system first",
      text: "I built the core components and UI rules before the full pages, so later modules look and behave like the first ones.",
    },
    {
      kind: "subhead",
      title: "Analytics without jargon",
      text: "ML output appears as success indices and status signals. Users see where to pay attention without reading model terms.",
    },
    {
      kind: "subhead",
      title: "Every screen size",
      text: "Schedules, materials and performance views keep their core data on tablet and phone, so faculty can check on a student between classes.",
    },
    {
      label: "Build",
      kind: "case",
      text: "I built the frontend myself in Next.js and Tailwind CSS, so component decisions turned into working sections in short cycles.",
    },
    {
      kind: "subhead",
      title: "Role-based dashboards",
      text: "Admissions, advising and faculty each land on their own home screen built from the same components. The institution rolls out one product, not three.",
    },
    {
      kind: "subhead",
      title: "Early-warning signals",
      text: "At-risk indicators show up before grades drop, so advisors step in during the term.",
    },
    {
      kind: "image",
      src: "/images/seligoai/inner-02.png",
      alt: "SeligoAI analytics and management interface",
      aspect: "2460 / 778",
    },
    {
      label: "Outcomes",
      kind: "outcomes",
      stats: [
        ["+30%", "Earlier at-risk student detection"],
        ["5×", "Faster scheduling workflow"],
        ["12+", "US institutions onboarded"],
      ],
      text: "SeligoAI shipped with a design system and the key sections for student management, recruitment, retention and predictive analytics. Nontechnical staff got ML-backed signals they could act on the same day, and the handoff left the team a system to extend.",
    },
  ],
  talkpilot: [
    {
      label: "Challenge",
      kind: "logline",
      text: "Power users paid for GPT, Claude, Gemini and regional models separately. TalkPilot put them in one workspace and left the choice of model to the user.",
    },
    {
      kind: "case",
      text: "Switching providers meant another tab, another history and another bill. People paid for three or four subscriptions and still couldn't compare answers side by side. The market was full of thin wrappers, so TalkPilot had to hold up as a real workspace.",
    },
    {
      kind: "case",
      text: "TalkPilot combined chat with 20+ models, image generation and web search. Connecting a new provider was the easy part. Pricing, latency, streaming, errors and model behavior differ between providers, and the interface had to keep those differences out of the user's way.",
    },
    {
      kind: "image",
      src: "/images/talkpilot/inner-01.png",
      alt: "TalkPilot multi-model chat interface",
      aspect: "3840 / 1579",
    },
    {
      label: "Solution",
      kind: "logline",
      text: "I built a workspace for 20+ models where you choose the model yourself.",
    },
    {
      kind: "case",
      text: "I put model selection in the chat itself instead of behind an automatic router. You see which model suits the task and switch in the middle of a conversation without losing context. Paying users valued this feature most.",
    },
    {
      kind: "subhead",
      title: "One interface for 20+ models",
      text: "GPT, Claude, Gemini, Yandex and other models share one interface and one history. You pick the model for the task and drop the parallel subscriptions.",
    },
    {
      kind: "subhead",
      title: "Visible model tradeoffs",
      text: "Each model shows its speed, quality and cost in plain words, so over time you learn which one to reach for.",
    },
    {
      kind: "subhead",
      title: "Full-stack solo build",
      text: "I did the UX, frontend, backend and LLM integration in React, TypeScript and Node.js. A server layer evens out each provider's quirks, so the chat behaves the same with any model.",
    },
    {
      label: "Growth",
      kind: "logline",
      text: "TalkPilot found paying users as a solo product in a crowded market.",
    },
    {
      kind: "case",
      text: "TalkPilot reached 550+ sign-ups a month and 12% free-to-paid conversion. ProductRadar picked it as #3 Startup of the Month out of 500+ submissions, and a regional accelerator took it into a cohort.",
    },
    {
      kind: "subhead",
      title: "Image generation and web search included",
      text: "Image generation and live web search work in the same chat, because people mix them in one working session.",
    },
    {
      kind: "subhead",
      title: "One plan instead of four",
      text: "One paid plan replaced several provider subscriptions. Users who already paid more than TalkPilot cost converted first.",
    },
    {
      kind: "image",
      src: "/images/talkpilot/inner-02.png",
      alt: "TalkPilot neural network aggregator interface",
      aspect: "2460 / 778",
    },
    {
      label: "Outcomes",
      kind: "outcomes",
      stats: [
        ["550+", "Monthly sign-ups"],
        ["12%", "Free-to-paid conversion"],
        ["#3", "Startup of the Month, ProductRadar"],
      ],
      text: "TalkPilot shipped chat, image generation and web search, and turned free users into paying ones in a market where most AI wrappers stay free. I covered product, design, engineering, LLM integration and launch myself.",
    },
  ],
};

interface HeroImage {
  src: string;
  alt: string;
  background?: string;
  bleed?: boolean;
}

const caseHeroImages: Record<string, HeroImage> = {
  "jetbrains-air": {
    src: "/images/air/air-cover.webp",
    alt: "JetBrains Air logo: lowercase air in white dots on black",
    bleed: true,
  },
  caldera: {
    src: "/images/sber-india-proto/caldera-hero.webp",
    alt: "Caldera AI logo",
    bleed: true,
  },
  "bank-of-cyprus": {
    src: "/images/boc/boc-cover.webp",
    alt: "Bank of Cyprus logo as an app icon",
    bleed: true,
  },
  openprovider: {
    src: "/images/openprovider/hero.png",
    alt: "Openprovider dashboard preview",
  },
  "clearscale-msp": {
    src: "/images/clearscale/clearscale-cover.webp",
    alt: "Clearscale logo",
    bleed: true,
  },
  seligoai: {
    src: "/images/seligoai/seligoai-cover.webp",
    alt: "SeligoAI logo",
    bleed: true,
  },
  talkpilot: {
    src: "/images/talkpilot/hero.png",
    alt: "TalkPilot product preview",
    background: "rgb(31 31 31)",
  },
};

export const caseStudies: Record<string, CaseStudy> = Object.fromEntries(
  cases.map((c): [string, CaseStudy] => [
    c.id,
    {
      id: c.id,
      title: c.title,
      intro: c.description[0],
      meta: c.meta,
      sections: caseSections[c.id],
      heroImage: caseHeroImages[c.id]?.src,
      heroImageAlt: caseHeroImages[c.id]?.alt,
      heroBackground: caseHeroImages[c.id]?.background,
      heroBleed: caseHeroImages[c.id]?.bleed,
    },
  ])
);

export const getCaseStudy = (id: string): CaseStudy | null =>
  caseStudies[id] ?? null;

export const getCase = (id: string): CaseSummary | undefined =>
  cases.find((c) => c.id === id);
