export const site = {
  // The address the site is served from. Change it here when the site moves.
  url: "https://dolal1.github.io",
  name: "Olal David Holifield",
  /** Another name people may search for. Only search engines see it. */
  alternateName: "David Olal",
  role: "Full-stack engineer and technical lead",
  location: "Kampala, Uganda",
  intro: "I build web and mobile applications, mostly for fintech and field-operations companies, and keep them running once they're live.",
  description:
    "Olal David Holifield, full-stack engineer and technical lead in Kampala, Uganda. Django, Laravel, Next.js, PostgreSQL, DevOps and LLM integration.",
  email: "olaldavidh@gmail.com",
  github: "https://github.com/dolal1",
  linkedin: "https://www.linkedin.com/in/david-olal",
};

export const about = [
  "I've spent six years building and running production web and mobile applications for fintech and field-operations companies in Kampala. I'm the founding backend developer and Head of Product at Centro Access, where I lead developers.",
  "I build across the stack (Django, Laravel, Next.js, React, React Native, PostgreSQL) and run what I ship (Linux, Docker, GitHub Actions, nginx, monitoring). I add LLM features with validated output, fallbacks, and logged latency and cost. I work with AI coding agents every day, with tests, CI and my own review before anything is committed.",
];

type Job = { title: string; company: string; dates: string; note?: string; points: string[] };

export const jobs: Job[] = [
  {
    title: "Head of Product and Founding Backend Developer",
    company: "Centro Access",
    dates: "Dec 2024 – present",
    note: "Head of Product since Apr 2026",
    points: [
      "Built the Django back end of a multi-tenant field-operations platform for telecom and fibre companies, and wrote about two thirds of the project's 2,500 commits.",
      "Led the recovery when lost queue messages stopped background synchronisation: replayed the backlog in production with zero errors, then wrote the runbook and prevention plan.",
      "Run releases through GitHub Actions and Docker, with rollback tags, health checks, Grafana monitoring and security scanning in CI.",
      "Lead three developers: set goals, write acceptance criteria, review pull requests and onboard new developers.",
    ],
  },
  {
    title: "Contract Full-Stack and QA Developer",
    company: "Client work",
    dates: "2024 – present",
    points: [
      "Reviewed an external team's e-commerce delivery before release (client confidential), found critical payment and authorisation flaws, and fixed payment handling.",
      "Moved a client's spreadsheet workflow into a Laravel application with n8n automations.",
    ],
  },
  {
    title: "Junior Full-Stack Developer, then IT and Operations Support",
    company: "Thiqa Digital Finance",
    dates: "May 2022 – Dec 2024",
    points: [
      "Built the GraphQL API behind the field agents' mobile app, and integrated national ID verification and SMS providers.",
      "Built Laravel back-office screens for loans and a weekly scorecard of about 30 metrics per field agent.",
    ],
  },
];

export const skills = [
  ["Backend", "Python (Django, DRF, Celery), PHP (Laravel), Node.js, Java (Spring Boot); REST and GraphQL APIs"],
  ["Frontend", "TypeScript, React, Next.js, React Native / Expo, Tailwind CSS"],
  ["Data", "PostgreSQL (PostGIS, full-text search), MySQL, Redis"],
  ["DevOps", "Linux, Docker, GitHub Actions, nginx, Grafana, AWS"],
  ["AI", "Claude API with structured output and schema validation, record-and-replay evals, n8n"],
] as const;

export const education = "BSc Software Engineering, Makerere University, Kampala (2018–2023)";
