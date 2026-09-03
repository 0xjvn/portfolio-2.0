/**
 * Forward Deployed Engineering track.
 *
 * This page is grounded in SupplyIQ, the LLM-powered B2B product I lead at
 * Vlinder. It describes work I have done while staying precise about the
 * environments and infrastructure I have not yet operated.
 */

export const fdeIntro = {
  kicker: "Forward Deployed Engineering · AI product & deployment",
  headline: "Turn an AI proof of concept into a product people can use.",
  supplyIqLine: {
    before: "I lead development of ",
    after:
      " at Vlinder. It began as an LLM proof of concept and became a product we deploy for B2B customers. Calling a model was the easy part. The real work was fitting it to a customer's workflow and making it dependable enough to use.",
  },
  lede: [
    "I build the product, adapt it for customer needs, and run technical demos with enterprise prospects. I want to keep doing work that stays this close to the user and the code.",
  ],
};

export const supplyIq = {
  label: "Current work · Vlinder",
  heading: "SupplyIQ, from POC to production",
  url: "https://supplyiq.vlinder.io/",
  body: [
    "I led the early build, taking an LLM-powered idea from zero to a production platform. That meant more than implementation. I had to deal with deployment, guardrails, policy gates, and the ordinary ways software fails once people rely on it.",
    "The product changes for each customer's workflow. I work directly in that loop. I hear the requirement, build the change, demo it to prospective B2B customers, and use what I learn to make the product better for the next deployment.",
  ],
  proof: [
    {
      label: "Product ownership",
      detail: "Led the early 0-to-1 build and carried the product past the proof of concept stage into production.",
    },
    {
      label: "Production AI",
      detail: "Built guardrails and policy gates into the product so customers can use it for real work, not only a demo.",
    },
    {
      label: "Customer deployment",
      detail: "Customize the platform for B2B customer needs and run technical demos with enterprise prospects across the US, Spain, Australia, and beyond.",
    },
    {
      label: "Commercial fluency",
      detail: "Explain the technical case to prospects and help move an initial demo toward adoption.",
    },
  ],
};

export interface FdeBlock {
  heading: string;
  body: string[];
}

export const thesis: FdeBlock[] = [
  {
    heading: "Intelligence is commoditizing",
    body: [
      "Everyone can call the same models. That does not mean everyone has a useful product. The difference is whether it fits the work and still earns trust after the demo ends.",
      "A pilot often fails because nobody shaped it around the real workflow. Customization is the deployment work, not a final polish.",
    ],
  },
  {
    heading: "The best system is a combination",
    body: [
      "An agent should not do everything. Use normal software when rules and inputs are predictable. Use an agent when the goal is clear but the route changes. Keep a person in charge when the decision is ambiguous or hard to undo.",
      "Choosing between those options is a big part of the job.",
    ],
  },
];

export interface JobPart {
  label: string;
  title: string;
  body: string;
}

export const jobParts: JobPart[] = [
  {
    label: "01",
    title: "Audit",
    body: "Find the workflow worth rebuilding. Follow the work as people actually do it. Then decide what belongs in normal software, what needs an agent, and what a person should keep owning.",
  },
  {
    label: "02",
    title: "Evals",
    body: "Treat non-determinism as something to measure. If nine of fifty runs fail, find the cause. It may be missing data, the wrong record, or a bad tool call. Fix it and run the test again. This is where the work gets real.",
  },
  {
    label: "03",
    title: "Deployment",
    body: "Make it work inside the business. Integrate with what already exists. Test against the company's real setup. Give the system more autonomy only after it earns trust, then keep an eye on the metrics and the failure cases.",
  },
];

export const bothSides = {
  heading: "Business and engineering",
  body: [
    "An FDE has to understand the business well enough to write the software it needs.",
    "That means workflows, cost, incentives, risk, adoption, and internal politics. It also means models, systems, APIs, data, code, and reliability.",
    "The goal is to choose the right model for the task. That starts with learning one provider properly, not pretending every model is interchangeable.",
  ],
};

export interface BuildWeek {
  week: string;
  title: string;
  detail: string;
}

export const building = {
  heading: "How I work",
  intro:
    "This is how I approach a workflow that is worth automating.",
  weeks: [
    {
      week: "01",
      title: "Close one real loop",
      detail:
        "Learn the target domain well enough to build an agent that completes one end-to-end task. Log what it does. Leave an audit trail.",
    },
    {
      week: "02",
      title: "Handle the unhappy path",
      detail:
        "Constrain outputs with a JSON schema. List the failure modes and handle them. Most of the value lives in the unhappy path.",
    },
    {
      week: "03",
      title: "Measure the cost and quality",
      detail:
        "Add retries and a golden dataset for evals. Use cheaper models when they do the job. Track time saved, cost, revenue, and risk.",
    },
    {
      week: "04",
      title: "Make the case for it",
      detail:
        "Explain the pain point, why AI belongs there, the architecture, the accuracy, and the economics. If the numbers do not support it, it should not ship.",
    },
  ] as BuildWeek[],
};
