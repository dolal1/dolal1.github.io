import type { StaticImageData } from "next/image";
import libraryCatalogue from "./screenshots/library-catalogue.webp";
import libraryDesk from "./screenshots/library-desk.webp";
import pharmacyBookings from "./screenshots/pharmacy-bookings.webp";
import pharmacyForm from "./screenshots/pharmacy-form.webp";
import pharmacyHome from "./screenshots/pharmacy-home.webp";
import libraryShare from "./share/myweblib3.jpg";
import setupShare from "./share/project-setup-scripts.jpg";
import pharmacyShare from "./share/treasure-pharmacy.jpg";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  /** Short title for browser tabs and search results, up to about 35 characters. */
  searchTitle: string;
  /** 1200×630 picture shown when the page is shared. */
  shareImage: StaticImageData;
  stack: string[];
  /** Shown on the home page and in search results. */
  summary: string;
  repo: string;
  status: string;
  background: string[];
  decisions: { title: string; text: string }[];
  testing: string[];
  screenshots: { image: StaticImageData; alt: string; caption: string }[];
};

export const projects: Project[] = [
  {
    slug: "myweblib3",
    name: "myweblib3",
    tagline: "A library system with plain-English search",
    searchTitle: "Library system with AI search",
    shareImage: libraryShare,
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Claude API"],
    summary:
      "A library catalogue and lending system. Members can search in plain English, and every failure falls back to ordinary keyword search.",
    repo: "https://github.com/dolal1/myweblib3",
    status: "Working locally, with CI on every push. Not deployed yet.",
    background: [
      "I first wrote a library app in 2020. Before rewriting it, I audited the old code and listed what was wrong: anyone who knew the address could edit or delete a book, the session secret was in the source, and one search filter had never worked because of a typo.",
      "myweblib3 is the rewrite. It covers books, physical copies, lending, hold queues, overdue fines and staff reports, and its main design choices answer something in that audit.",
    ],
    decisions: [
      {
        title: "The AI fills in a filter and nothing else",
        text: "Claude turns “available books by Achebe from the 1960s” into an author, a year range and an availability flag. Fixed SQL then runs the search. The model never sees the database, writes SQL or names a book, so it can't invent a title or leak a row.",
      },
      {
        title: "Every failure ends in a working search",
        text: "Timeouts, rate limits, refusals and invalid output all fall back to keyword search, with one line telling the member why. Output that fails validation is rejected, not repaired, because a guessed filter would hide books that exist.",
      },
      {
        title: "AI spending has a limit",
        text: "Each call records its latency, tokens and cost. Once the day's budget is used, search is keyword-only until midnight UTC. Each member also has an hourly allowance.",
      },
      {
        title: "The database enforces the lending rules",
        text: "A partial unique index makes it impossible to lend the same copy twice. A check in application code alone can't close that race.",
      },
    ],
    testing: [
      "283 unit and integration tests, run against a real PostgreSQL database, plus Playwright browser tests in CI.",
      "The AI failure paths run through the real SDK with only the network replaced, so its own retries and error handling are tested too.",
      "A 20-case evaluation for the AI search is written, including two prompt injections. It hasn't been run against the live model yet.",
    ],
    screenshots: [
      {
        image: libraryCatalogue,
        alt: "Book list with a search box and the number of copies available for each title",
        caption: "The catalogue counts physical copies, so members can see what they can borrow now.",
      },
      {
        image: libraryDesk,
        alt: "Circulation desk with check-out and return forms and a list of overdue books",
        caption: "The desk where librarians lend and return books. Fines and holds are handled on return.",
      },
    ],
  },
  {
    slug: "project-setup-scripts",
    name: "project-setup-scripts",
    tagline: "New projects that start with tests, CI and guardrails",
    searchTitle: "Project setup scripts",
    shareImage: setupShare,
    stack: ["Bash", "Docker", "GitHub Actions", "Laravel", "Django", "Node.js"],
    summary:
      "Scripts that create Laravel, Django and Node.js projects with tests and CI in place, and stop AI agents from committing without approval.",
    repo: "https://github.com/dolal1/project-setup-scripts",
    status: "Maintained, with CI covering every script.",
    background: [
      "Every new project needs the same groundwork: tests, CI, linting and sensible defaults. These scripts generate it, so a project starts from a known-good base.",
      "Three of them solve a second problem: selling one app as Basic, Standard and Premium without giving every client the Premium code.",
    ],
    decisions: [
      {
        title: "Unsold features are removed, not hidden",
        text: "Each tier above the first lives in its own folder. A client release deletes the tiers they haven't bought, so there is nothing to unlock by editing a setting.",
      },
      {
        title: "A release has to prove it's clean",
        text: "The release script searches what's left for traces of the removed tiers and fails if it finds any. It then runs the remaining app's own tests. The client gets a fresh repository with one commit, because the full history contains every tier.",
      },
      {
        title: "A person approves every commit",
        text: "AI agents propose a commit message, and a script shows the changes and asks for approval. It reads the answer from the terminal itself, so piping in a “yes” doesn't work.",
      },
      {
        title: "One contract across three frameworks",
        text: "Laravel, Django and Node.js follow the same written rules for tiers, permissions and releases. Knowing how one works means knowing how all three do.",
      },
    ],
    testing: [
      "CI generates a project with each of the three tiered scripts, runs its tests at every tier and builds the client releases.",
      "The commit approval script has its own tests, and the shell scripts are checked with ShellCheck.",
    ],
    screenshots: [],
  },
  {
    slug: "treasure-pharmacy",
    name: "treasure-pharmacy",
    tagline: "Clinic bookings for a Kampala pharmacy",
    searchTitle: "Clinic booking system",
    shareImage: pharmacyShare,
    stack: ["Django", "Django REST Framework", "PostgreSQL", "React", "TypeScript", "Docker"],
    summary:
      "A booking site for a Kampala pharmacy. Each booking becomes a branded PDF form, emailed to staff.",
    repo: "https://github.com/dolal1/treasure-pharmacy",
    status: "A portfolio rebuild of a real client project. It runs locally with demo data.",
    background: [
      "The pharmacy's clients book lab tests, consultations, home care and bedside nursing. Staff need each request in a form they can print and act on, and they need to manage stock, prices and page text themselves.",
      "I rebuilt the project from the original plan for my portfolio, using services with free tiers in place of the AWS setup it was designed for.",
    ],
    decisions: [
      {
        title: "A booking is saved before anything can fail",
        text: "The booking and its reference number go into the database first. Only then does the app create the PDF and send the emails. If either step fails, the error is logged and the booking is still there.",
      },
      {
        title: "Booking references are hard to misread",
        text: "Clients get a short reference such as TRP-7KX4MQ. It never uses characters that look alike, such as O and 0 or I and 1.",
      },
      {
        title: "Staff edit the site themselves",
        text: "The back office covers the booking queue, stock, prices and page text. Its address is set per deployment and isn't linked from the public site. Staff still have to log in.",
      },
      {
        title: "The booking endpoint is rate limited",
        text: "Anyone can book without an account, so the public endpoint limits how often it can be called.",
      },
    ],
    testing: [
      "The back-end tests cover the booking process, the API, rate limiting and the demo data.",
      "Nothing leaves the machine in development: a local mail catcher receives every email.",
    ],
    screenshots: [
      {
        image: pharmacyHome,
        alt: "Home page of the pharmacy site with links to lab tests, consultations, home care and nursing",
        caption: "The public site, where clients choose a service and book it.",
      },
      {
        image: pharmacyForm,
        alt: "Top of a PDF intake form showing the booking reference, client details and service",
        caption: "The top of the PDF form staff receive for each booking.",
      },
      {
        image: pharmacyBookings,
        alt: "Back-office table of three bookings with their references, services, dates and statuses",
        caption: "The booking queue in the back office, with made-up clients.",
      },
    ],
  },
];

export const otherProjects = [
  {
    name: "pso",
    stack: "Python",
    summary: "Particle Swarm Optimisation that finds the lowest-cost machine schedule under changing power tariffs.",
    repo: "https://github.com/dolal1/pso",
  },
  {
    name: "covid-19",
    stack: "Laravel",
    summary: "A hospital monitoring app that tracked patient and capacity data for reporting.",
    repo: "https://github.com/dolal1/covid-19",
  },
];
