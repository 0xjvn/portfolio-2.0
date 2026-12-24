/**
 * Software / backend track. Facts come from the SWE resume
 * (Jeevan_Siddharth_SWE_Resume.pdf). Nothing here is invented.
 */

import type { ExperienceEntry } from "./site";

export const softwareIntro = {
  kicker: "Software Engineering · Backend & distributed systems",
  headline: "I build the backend work that cannot quietly break.",
  lede: [
    "I work mostly in TypeScript, NestJS, and Go. The job is usually a system with awkward failure modes, a workflow that outlives a request, or a product rule that has to survive contact with production.",
    "A lot of my work starts at zero. I design the data model, write the slow or fragile part, then keep going until the thing is useful to the people who asked for it.",
  ],
};

export const softwareWork: ExperienceEntry = {
  org: "Vlinder Labs",
  role: "Software Engineer",
  period: "2023 - present",
  location: "Bangalore, India",
  groups: [
    {
      heading: "Systems & architecture",
      bullets: [
        "Built a NestJS backend with business logic, persistence, and transport kept separate, so a change in one does not force changes in the others.",
        "Built an onboarding service around ports and adapters. Internal projects configure it for their own use instead of rewriting onboarding each time.",
        "Use Temporal for long-running workflows. If a process crashes, its state survives and the work can resume.",
        "Built a planning engine with directed acyclic graphs and the critical path method to calculate dependencies and timelines.",
      ],
    },
    {
      heading: "Reliability, security & performance",
      bullets: [
        "Own the authentication and authorization path. That includes OAuth 2.0 with PKCE, JWT-based SSO, and RBAC and ABAC policies across services.",
        "Built a post-quantum blockchain for a client with SLH-DSA signatures and rewrote the payload format to carry them. It reached mainnet.",
        "Cut cryptographic verification from 30 ms to 3 ms with O3 compiler settings. Throughput increased fivefold.",
        "Use AI assistants for repetitive development work, then spend the saved time on decisions that still need judgment.",
      ],
    },
  ],
};

export const softwareProtocolHighlight = {
  heading: "From the protocol side",
  bullets: [
    "I am in the top 100 go-ethereum contributors. Geth runs a globally distributed network that secures more than $300B in assets.",
    "I added state-transition logic to the core codebase and added metadata to RPC APIs. The EIP-7954 work passed the execution-specs state tests. See PR #33832 and PR #33709.",
  ],
  link: { label: "See the protocol and post-quantum work", to: "/blockchain" },
};

export const softwareSkills: { label: string; items: string }[] = [
  {
    label: "Languages",
    items: "TypeScript · Go · Solidity",
  },
  {
    label: "Backend",
    items:
      "NestJS · Temporal.io · GraphQL · MongoDB · TypeORM · hexagonal architecture · ports & adapters",
  },
  {
    label: "Reliability",
    items:
      "durable workflows · fault tolerance · OAuth 2.0 / PKCE · JWT SSO · RBAC & ABAC · DAG / CPM scheduling",
  },
  {
    label: "Testing & frontend",
    items: "Mocha · Chai · Hardhat · React",
  },
];
