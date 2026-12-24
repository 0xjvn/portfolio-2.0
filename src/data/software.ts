/**
 * Software / backend track. Facts come from the résumé
 * (Jeevan_Siddharth_R_Resume.pdf). Nothing here is invented.
 */

import type { ExperienceEntry } from "./site";

export const softwareIntro = {
  kicker: "Software Engineering · Backend & distributed systems",
  headline: "I build backends for long-running work, access control and recovery after failure.",
  lede: [
    "I work mostly in TypeScript, NestJS and Go: workflows that outlive a request, permissions that span services, and jobs that resume after a crash.",
    "Most of it starts from zero: I design the data model, build the fragile part first, and keep going until the people who asked for it are using it.",
  ],
};

export const softwareWork: ExperienceEntry = {
  org: "Vlinder Labs",
  role: "Software Engineer",
  period: "2023–present",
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
      heading: "Reliability & security",
      bullets: [
        "Own the authentication and authorization path. That includes OAuth 2.0 with PKCE, JWT-based SSO, and RBAC and ABAC policies across services.",
        "Built a chain integration pipeline as microservices: transaction signing, queue-based broadcasting, deduplicated event listening, and recovery for stuck transactions.",
        "Built SupplyIQ's backend, evals and Azure deployment end to end.",
      ],
    },
  ],
};

export const softwareProtocolHighlight = {
  heading: "From the protocol side",
  bullets: [
    "I am in the top 100 go-ethereum contributors, out of roughly 1,400.",
    "I added state-transition logic to the core codebase and added metadata to RPC APIs. The EIP-7954 work passed the execution-specs state tests.",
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
      "NestJS · Temporal.io · GraphQL · PostgreSQL · MongoDB · TypeORM · hexagonal architecture · ports & adapters",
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
