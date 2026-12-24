/**
 * All site content lives here. Every PR listed below was verified as merged
 * via the GitHub API (author:0xjvn) - links are real. Facts come from the
 * two source resumes; nothing here is invented.
 */

export interface PullRequest {
  number: number;
  title: string;
  url: string;
  merged: string; // YYYY-MM
  note?: string;
}

export interface RepoContribution {
  repo: string;
  org: string;
  url: string;
  layer: string;
  language: string;
  prs: PullRequest[];
}

export interface ExperienceEntry {
  org: string;
  role: string;
  period: string;
  location: string;
  summary?: string;
  groups: { heading?: string; bullets: string[] }[];
}

export const identity = {
  name: "Jeevan Siddharth",
  role: "Software engineer · Ethereum clients and post-quantum security",
  location: "Bangalore, India",
  email: "jeevansiddusb@gmail.com",
  linkedin: "https://www.linkedin.com/in/jeevansiddharth/",
  medium: "https://medium.com/@0xjvn",
  gethContributions: "https://github.com/ethereum/go-ethereum/commits?author=0xjvn",
};

export type TrackId = "blockchain" | "software" | "fde";

export interface Track {
  id: TrackId;
  index: string;
  path: string;
  name: string;
  discipline: string;
  blurb: string;
  proof: string[];
  status?: string;
  /** Rendered smaller on the landing page, below the two main tracks. */
  secondary?: boolean;
}

/** One-line highlights under the landing hero. */
export const proofStrip = [
  "Sole engineer on SupplyIQ",
  "Proof of concept to pilot with a global enterprise customer",
  "Post-quantum chain on mainnet",
  "Top 100 go-ethereum contributor",
];

/** The three doors on the landing page. Order here is the display order. */
export const tracks: Track[] = [
  {
    id: "fde",
    index: "01",
    path: "/fde",
    name: "Forward Deployed Engineering",
    discipline: "AI products & customer deployment",
    blurb:
      "SupplyIQ, the LLM document product I built alone, and the domain packs that adapt one shared engine to each customer.",
    proof: ["SupplyIQ · sole engineer", "95%+ accuracy", "2 to 4 weeks per customer"],
  },
  {
    id: "blockchain",
    index: "02",
    path: "/blockchain",
    name: "Protocol & Post-Quantum",
    discipline: "Ethereum core & post-quantum security",
    blurb:
      "Merged work in Ethereum's execution and consensus clients, a post-quantum chain built for a client, and notes on post-quantum migration for consensus clients.",
    proof: ["go-ethereum · top 100", "post-quantum chain on mainnet", "PQ-Eth2 author"],
  },
  {
    id: "software",
    index: "03",
    path: "/software",
    name: "Software Engineering",
    discipline: "Backend & distributed systems",
    blurb:
      "The backend pieces that tend to become painful later: workflows, access control, and systems that need to recover after failure.",
    proof: ["NestJS · Temporal", "hexagonal architecture", "0-to-1 systems"],
    secondary: true,
  },
];

export const resumes = [
  {
    label: "Résumé - forward deployed engineering",
    file: "/Jeevan_Siddharth_FDE_Resume.pdf",
  },
  {
    label: "Résumé - protocol / blockchain",
    file: "/Jeevan_Siddharth_BC_Resume.pdf",
  },
  {
    label: "Résumé - backend / software",
    file: "/Jeevan_Siddharth_SWE_Resume.pdf",
  },
];

export const pqEth2 = {
  title: "PQ-Eth2",
  url: "https://pq-eth2.jeevansid.tech/",
  line: "Notes on implementing the post-quantum public-key registry in Ethereum consensus clients. It follows the relevant Lean Ethereum work and changes as the research does.",
};

export const contributions: RepoContribution[] = [
  {
    repo: "go-ethereum",
    org: "ethereum",
    url: "https://github.com/ethereum/go-ethereum",
    layer: "Execution layer",
    language: "Go",
    prs: [
      {
        number: 34978,
        title: "core/rawdb/eradb: support .ere files in the era store",
        url: "https://github.com/ethereum/go-ethereum/pull/34978",
        merged: "2026-06",
        note: "groundwork for history expiry",
      },
      {
        number: 34714,
        title: "cmd/geth: add Prague pruning points for Hoodi",
        url: "https://github.com/ethereum/go-ethereum/pull/34714",
        merged: "2026-04",
        note: "history-pruning boundaries for the Hoodi testnet",
      },
      {
        number: 33198,
        title: "p2p: track in-progress inbound node IDs to avoid dialing them",
        url: "https://github.com/ethereum/go-ethereum/pull/33198",
        merged: "2026-03",
        note: "removes redundant dials in the devp2p layer",
      },
      {
        number: 33832,
        title: "core: implement EIP-7954 - raise the maximum contract size",
        url: "https://github.com/ethereum/go-ethereum/pull/33832",
        merged: "2026-03",
        note: "validated against the full execution-specs state test suite",
      },
      {
        number: 33709,
        title: "internal/ethapi: add blockTimestamp to eth_getTransaction*",
        url: "https://github.com/ethereum/go-ethereum/pull/33709",
        merged: "2026-02",
        note: "aligns with the Execution API spec; saves consumers a block lookup",
      },
      {
        number: 33486,
        title: "core: clean up finalized block on rewind in setHeadBeyondRoot",
        url: "https://github.com/ethereum/go-ethereum/pull/33486",
        merged: "2025-12",
      },
      {
        number: 33444,
        title: "eth/catalyst: return empty GetBlobsV2 response before Osaka",
        url: "https://github.com/ethereum/go-ethereum/pull/33444",
        merged: "2025-12",
        note: "engine-API behaviour fix for pre-fork requests",
      },
      {
        number: 31804,
        title: "accounts/abi/abigen: remove unnecessary test files",
        url: "https://github.com/ethereum/go-ethereum/pull/31804",
        merged: "2025-05",
      },
    ],
  },
  {
    repo: "lodestar",
    org: "ChainSafe",
    url: "https://github.com/ChainSafe/lodestar",
    layer: "Consensus layer",
    language: "TypeScript",
    prs: [
      {
        number: 9585,
        title: "era: rename shortHistoricalRoot to shortEraRoot",
        url: "https://github.com/ChainSafe/lodestar/pull/9585",
        merged: "2026-07",
        note: "keeps era handling aligned with the e2store spec",
      },
    ],
  },
  {
    repo: "lodestar-z",
    org: "ChainSafe",
    url: "https://github.com/ChainSafe/lodestar-z",
    layer: "Consensus layer",
    language: "Zig",
    prs: [
      {
        number: 473,
        title: "era: rename shortHistoricalRoot to shortEraRoot",
        url: "https://github.com/ChainSafe/lodestar-z/pull/473",
        merged: "2026-07",
        note: "same fix carried across both Lodestar implementations",
      },
    ],
  },
  {
    repo: "e2store-format-specs",
    org: "eth-clients",
    url: "https://github.com/eth-clients/e2store-format-specs",
    layer: "Client specs",
    language: "Spec",
    prs: [
      {
        number: 20,
        title: "fix invalid optional fields, typos, broken links",
        url: "https://github.com/eth-clients/e2store-format-specs/pull/20",
        merged: "2026-06",
        note: "corrections to the era/e2store format spec itself",
      },
    ],
  },
];

export const draftWork = {
  text: "I also drafted EIP-8141, native account abstraction, in go-ethereum. I left it unmerged because the point was to understand the client work and inform the discussion.",
  prLabel: "PR #33954",
  prUrl: "https://github.com/ethereum/go-ethereum/pull/33954",
};

export const experience: ExperienceEntry[] = [
  {
    org: "Ethereum - open source",
    role: "Core contributor",
    period: "2025 - present",
    location: "Remote",
    summary:
      "Top 100 of roughly 1,400 all-time go-ethereum contributors. Geth is Ethereum's primary execution client and secures more than $300B in assets.",
    groups: [
      {
        bullets: [
          "Merged work in four repositories on either side of Ethereum's merge boundary. They are go-ethereum, Lodestar, lodestar-z, and the e2store format specs.",
          "Recent work has focused on era files and history expiry. That includes .ere support in Geth, Prague pruning points for Hoodi, and matching fixes in Lodestar and the spec.",
          "I implemented EIP-7954, which raises the contract-size limit, against execution-specs tests. I also drafted EIP-8141 to understand the client-side cost of native account abstraction.",
        ],
      },
    ],
  },
  {
    org: "Vlinder Labs",
    role: "Software Engineer",
    period: "2023 - present",
    location: "Bangalore, India",
    groups: [
      {
        heading: "Protocol engineering",
        bullets: [
          "Built a post-quantum blockchain for a client, swapping ECDSA for SLH-DSA signatures and reworking the transaction format, mempool and propagation to carry much larger signatures.",
          "Cut signature verification from 30 ms to 3 ms with O3 compiler settings, which raised block throughput fivefold. The chain reached mainnet after 200K+ testnet transactions in two months.",
        ],
      },
      {
        heading: "Blockchain infrastructure",
        bullets: [
          "Built Monarcha, a chain-agnostic blockchain orchestration engine (Ethereum, Polygon, LacChain) as microservices: a transaction core, a queue-based broadcaster, a deduplicating block listener and a safety net that recovers stuck transactions.",
          "Built the backend and blockchain side of a parametric insurance product on Monarcha, with over $2M in policies recorded on chain.",
        ],
      },
      {
        heading: "Backend systems",
        bullets: [
          "Built a modular NestJS backend in hexagonal architecture, Temporal.io durable workflows for long-running jobs, and a planning engine using DAGs and the critical path method.",
          "Own authentication and authorization. That includes OAuth 2.0 with PKCE, JWT-based SSO, and RBAC and ABAC policies.",
        ],
      },
    ],
  },
  {
    org: "National Engineering College / tech summits",
    role: "Visiting mentor & speaker",
    period: "2024 - present",
    location: "India",
    groups: [
      {
        bullets: [
          "Designed a three-credit university course for 100+ students and personally mentored 50+ students in backend engineering and Web3.",
          "Spoke on consensus and distributed systems to 500+ attendees at regional tech summits.",
        ],
      },
    ],
  },
];

export const skills: { label: string; items: string }[] = [
  {
    label: "Protocol",
    items:
      "Go · go-ethereum internals · EVM · devp2p · era / e2store · EIP authoring · post-quantum cryptography (SLH-DSA)",
  },
  {
    label: "Backend",
    items:
      "TypeScript · NestJS · Temporal.io · GraphQL · MongoDB · TypeORM · hexagonal architecture · OAuth 2.0 / PKCE · RBAC & ABAC",
  },
  {
    label: "Elsewhere",
    items: "Solidity · Hardhat · Mocha / Chai · React",
  },
];

export const education = {
  degree: "B.E. Computer Science & Engineering",
  school: "Anna University - National Engineering College",
  period: "2020 - 2024",
  detail: "9.1/10 CGPA, honors, top 5% of cohort",
};

export const recognition = [
  {
    title: "STRAT-EX - Chainlink hackathon",
    detail:
      "Automated decentralized trading agent on Chainlink + Uniswap, built with a five-person team across four countries.",
    url: "https://devpost.com/software/unibot-cr9myz",
  },
  {
    title: "GeeksforGeeks - institution rank 1",
    detail: "3,000+ data-structures and algorithms problems solved across platforms.",
  },
];
