/**
 * Forward Deployed Engineering track.
 *
 * Grounded in SupplyIQ, the LLM document intelligence product I build at
 * Vlinder, plus earlier production work there. Kept at the same level of
 * detail as the résumé: components and how they connect, no internals, and
 * no customer names.
 */

export const fdeIntro = {
  kicker: "Forward deployed engineering · SupplyIQ",
  headline: "I build AI products that hold up inside a real customer's workflow.",
  supplyIqLine: {
    before: "At Vlinder my title is Software Engineer, and I'm the only engineer on ",
    after:
      ". I built it alone in about four months and took it from an LLM proof of concept to a pilot with a global enterprise customer.",
  },
  lede: [
    "Calling a model was the easy part. The real work was fitting it to how the customer's team works and making it dependable enough to trust. Most of my time now goes into that forward deployed part: working with a customer's documents and people, learning how their team writes things down, and turning that into a domain pack on top of a shared engine.",
  ],
};

export interface Fact {
  label: string;
  detail: string;
}

export const atAGlance: Fact[] = [
  {
    label: "Role",
    detail:
      "Software Engineer by title, doing the forward deployed work end to end: architecture, backend, LLM pipeline, evals, deployment, and scoping and demos with enterprise teams in the US, Spain and Australia.",
  },
  {
    label: "Stage",
    detail:
      "In a pilot with a global enterprise customer, and used inside one of Vlinder's own products.",
  },
  {
    label: "Accuracy",
    detail: "95%+ on real customer documents, including handwritten pages.",
  },
  {
    label: "New customer",
    detail: "2 to 4 weeks from a customer's first documents to a working domain pack.",
  },
  {
    label: "Inputs",
    detail: "Photos, scans, PDFs and Excel files, in several languages.",
  },
  {
    label: "Delivery",
    detail: "Microsoft Marketplace or the customer's own Azure tenant.",
  },
];

export const supplyIq = {
  label: "Case study · SupplyIQ",
  heading: "SupplyIQ, from proof of concept to pilot",
  url: "https://supplyiq.vlinder.io/",
  problem:
    "Operations teams run on documents nobody designed for software: handwritten receiving notes, multilingual spreadsheets, scanned reports and invoices. Generic OCR and LLM tools read the words but not what the team means, and they guess when a field is missing. For a team that feeds this data into an ERP, one confident wrong value costs more than a blank one.",
  built: [
    "An extraction pipeline that turns each document into structured records, with every value anchored to the text or cell it came from.",
    "Deterministic checks on every value wherever a check is possible: is the quoted text really in the document, is the number in that quote or cell, and do the rows add up to the total. An LLM judge is the fallback, used only where no deterministic check exists.",
    "Exception handling that sends contradictions to a person, such as a total that doesn't match the line items, instead of fixing them silently.",
    "A \"blank over guessed\" rule: if the document doesn't state a field, the field stays empty.",
    "Domain rules that turn a team's shorthand into the values the customer's systems expect.",
    "Audit-ready export, with provenance on every value, and role-based access for uploaders, reviewers and admins.",
  ],
  decisions: [
    {
      label: "AI application, not agent",
      detail: "Code decides every next step. The model reads; it never chooses what happens.",
    },
    {
      label: "Deterministic first",
      detail:
        "Wherever a check can be written in code, code does it: it costs nothing, gives the same answer every time, and compares against the document's own text. An LLM judge is the second line.",
    },
    {
      label: "Traceable or blank",
      detail: "A value that can't be traced to its source is never shown as verified, in any domain pack.",
    },
  ] as Fact[],
};

export const domainPacks = {
  label: "Case study · Domain packs",
  heading: "One engine, a different domain for every customer",
  body: [
    "Turning a document into structured data is the easy part: any good LLM can copy the words off a page. The value is in what those words mean. Every industry, company and team writes in its own shorthand, product names and abbreviations. Copy them word for word into an ERP and the downstream system breaks.",
    "So SupplyIQ has two layers. One extraction core is the same for every customer. Each customer gets a domain pack on top: a governed product catalogue that resolves shorthand, aliases and internal codes into canonical values, plus the schema, rules and output template their systems need. A new customer is a new pack, not a new product.",
  ],
  steps: [
    { title: "Start from real documents", detail: "A small set of the customer's own paperwork." },
    { title: "Map their language", detail: "Their vocabulary, their product names, and the fields their systems need." },
    { title: "Agree the rules", detail: "Validation rules and exception cases, written with their team." },
    { title: "Measure before going live", detail: "A test set built from their documents, scored before the pack ships." },
    { title: "Feed the core", detail: "Watch the exception queue, and move fixes that keep repeating into the shared engine." },
  ],
};

export const earlierWork = {
  label: "Earlier at Vlinder",
  intro: "Before SupplyIQ, I shipped production systems where real users and real money were on the line.",
  items: [
    {
      label: "Monarcha",
      detail:
        "A chain-agnostic blockchain orchestration engine, built as microservices so Vlinder's products never touch a blockchain directly. A transaction core prepares and signs transactions, a queue-based broadcaster sends them, a block listener picks up relevant events without processing them twice, and a safety net recovers transactions that get stuck. It works across Ethereum, Polygon and LacChain.",
    },
    {
      label: "Parametric insurance",
      detail:
        "The backend and blockchain side of an insurance product built on Monarcha, with over $2M in policies recorded on chain.",
    },
    {
      label: "Post-quantum chain",
      detail:
        "A blockchain with SLH-DSA post-quantum signatures, built for a client. Signature verification went from 30 ms to 3 ms, and it reached mainnet after 200K+ testnet transactions in two months.",
    },
    {
      label: "Backend architecture",
      detail:
        "A modular NestJS backend in hexagonal architecture, Temporal.io durable workflows for long-running jobs that survive failures, and a project-planning engine built on DAGs and the critical path method.",
    },
  ] as Fact[],
};

export const fdeToolbox: Fact[] = [
  {
    label: "AI",
    detail:
      "LLM extraction pipelines · structured outputs · eval sets · guardrails · deterministic verification with an LLM judge as the fallback · OCR · model-agnostic routing · agent-driven development",
  },
  {
    label: "Engineering",
    detail:
      "TypeScript · Go · Node.js · NestJS · PostgreSQL · Temporal.io · microservices · queues · hexagonal architecture",
  },
  {
    label: "Deployment",
    detail: "Microsoft Marketplace and customer Azure tenants · OAuth 2.0 with PKCE · SSO · RBAC and ABAC",
  },
  {
    label: "Teaching",
    detail:
      "Designed a 3-credit university course for 100+ students · mentored 50+ students · talks on distributed systems to 500+ attendees",
  },
];

export const protocolDepth = {
  heading: "Protocol and post-quantum depth",
  body: [
    "I'm in the top 100 go-ethereum contributors, with merged work across Geth, Lodestar, lodestar-z and the e2store spec. I also write PQ-Eth2, notes on post-quantum migration for consensus clients.",
    "For forward deployed work, this means I can go below the API when a customer's integration touches crypto rails, down to the client and the transaction.",
  ],
};
