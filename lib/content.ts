// Everything you'd want to edit lives here: words, colours, projects, services.

export const email = "nabiladib70@gmail.com";
export const github = "https://github.com/nebneb97";
export const linkedin = "https://linkedin.com/in/nabiladib";
export const cv = "/assets/RESUME_NABIL%20ADIB_.pdf";

export type Project = {
  id: "mcc" | "epibg" | "testing" | "equip";
  name: string;
  bg: string; // page colour while this project is on screen
  ink: string; // text colour on top of it
  shape: "wide" | "normal" | "phone"; // shape of the floating screen
  sketch?: boolean; // true = the screen is a drawing, not a real screenshot
  line: string; // short text on the home page
  lead: string; // longer text on the project page
  did: string[];
  stack: string;
  note: string;
};

export const projects: Project[] = [
  {
    id: "mcc",
    name: "Media Command Centre",
    bg: "#2B0B57",
    ink: "#F6ECFF",
    shape: "wide",
    line: "It reads the news so a whole team doesn't have to. I led planning and development.",
    lead: "A media intelligence platform that monitors, analyses and reports news coverage across many sources, with AI analysis and social listening.",
    did: [
      "Led planning and development",
      "Prisma schemas and REST APIs",
      "Sign-in and role-based access",
      "Social listening through Apify",
      "AWS deployment behind Cloudflare",
    ],
    stack: "Next.js, React, TypeScript, Node.js, Prisma, PostgreSQL, AWS",
    note: "My name was on the architecture decisions. That changes how carefully you think.",
  },
  {
    id: "epibg",
    name: "ePIBG school platform",
    bg: "#0A5C8F",
    ink: "#F0FAFF",
    shape: "wide",
    line: "School consent forms and payments, sorted from a parent's phone or laptop.",
    lead: "A digital school platform for parent engagement, administration, attendance, payments and activities. I led the Digital Consent and Treasurer modules.",
    did: [
      "Digital Consent module, end to end",
      "Treasurer module, end to end",
      "Planning through to deployment on AWS Amplify",
    ],
    stack: "Next.js, React, TypeScript, Node.js, Prisma, PostgreSQL, AWS",
    note: "Anything that touches money has more edge cases than you think.",
  },
  {
    id: "testing",
    name: "Cloud testing platform",
    bg: "#38BDF8",
    ink: "#060608",
    shape: "normal",
    sketch: true,
    line: "My first time inside a codebase I didn't write. I came out having fixed 30+ things.",
    lead: "A platform where software testers report their progress live: which stage each test has reached, and whether it passed or failed. Tests are requested, assigned and approved, with role-based access. Built during my internship at Al-Ain IT Consultants.",
    did: [
      "30+ frontend issues resolved",
      "Testing reliability up 25%",
      "Profile and account pages",
    ],
    stack: "Next.js, React, Prisma, Tailwind CSS, TypeScript",
    note: "Read other people's code before you touch anything.",
  },
  {
    id: "equip",
    name: "Equip&Go",
    bg: "#FFB627",
    ink: "#14261F",
    shape: "phone",
    sketch: true,
    line: "Find the nearest store and rent outdoor sports gear before the weekend. Built because the idea was fun.",
    lead: "A cross-platform app for renting outdoor sports equipment. It uses your location to find the nearest store and shows what gear is available there, with separate access for users, vendors and admins.",
    did: [
      "Nearest-store search with geolocation",
      "Google Maps integration",
      "Firebase real-time data",
      "Push notifications",
      "Access for users, vendors and admins",
    ],
    stack: "Flutter, Firebase",
    note: "One codebase, two platforms, and still a favourite to talk about.",
  },
];

export const tools = [
  "Next.js", "React", "TypeScript", "Node.js", "Prisma",
  "PostgreSQL", "Flutter", "Firebase", "AWS",
];

// The big line in About that lights up word by word as you scroll. Keep it to one sentence.
export const about = "I believe good software should make complicated things feel simple.";

// The paragraphs under it, in normal-size text. One string per paragraph.
export const aboutMore = [
  "That's what drew me to programming in the first place, and it's what keeps me interested in building things today.",
  "I'm fascinated by the craft of software engineering , not just writing code, but understanding problems, making thoughtful decisions, and creating solutions that are genuinely useful. I enjoy exploring how things work, learning new technologies, and finding better ways to build, improve, and connect systems.",
  "I'm still growing, still curious, and always looking to become a better engineer. Because beyond the code itself, what matters most to me is building something that makes a meaningful difference to the person using it.",
];

export const jobs = [
  { place: "EBH IT Solutions", what: "Full Stack Developer, Dec 2025 to now. Leading an enterprise media platform, from database to deployment." },
  { place: "Al-Ain IT Consultants", what: "Frontend Intern, Mar to Jul 2024. Resolved 30+ issues on a cloud testing platform." },
  { place: "Hezmedia Interactive", what: "Frontend Intern, Sep 2021 to Feb 2022. Built a facility app handling 100+ field records a day." },
  { place: "UiTM", what: "Computer Science degree in Netcentric Computing (CGPA 3.53), after a diploma (CGPA 3.71)." },
];

export const skills = [
  { group: "Frontend", items: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML, CSS" },
  { group: "Backend", items: "Node.js, Prisma, Laravel, PHP, Java" },
  { group: "Database", items: "PostgreSQL, MySQL, MongoDB, Firebase" },
  { group: "Mobile", items: "Flutter, Dart" },
  { group: "Cloud and tools", items: "AWS, Git, GitHub, Postman, Figma, Puppeteer" },
];

export const faqs = [
  { q: "Are you available for freelance work?", a: "Yes. I take freelance projects alongside my full-time role. Send me your scope and timeline and we'll see if it's a fit." },
  { q: "What kind of projects do you take on?", a: "Full stack web apps (Next.js, Node.js), mobile apps (Flutter), backend APIs, and cloud deployments on AWS or Vercel. I work best with defined requirements and a clear scope." },
  { q: "How do we get started?", a: "Fill in the form or email me directly. I'll reply, and we can book a call to go through your project in detail." },
  { q: "Do you work with clients outside Malaysia?", a: "Yes. I work fully remote and I'm comfortable with async communication across time zones." },
  { q: "Can you handle both design and development?", a: "I focus on development. I can work from your Figma files, or recommend a designer if you don't have one." },
  { q: "Why do some projects say 'demo on request'?", a: "Some of my projects are enterprise applications on private infrastructure. I can walk you through them live on a video call." },
];

// "screen" is the word shown on the floating screen, "art" picks its drawing,
// and "stack" is listed under the drawing and as tags in the list.
export const services = [
  { name: "Full stack web", screen: "Web app", art: "web", stack: ["Next.js", "React", "Node.js", "PostgreSQL"], text: "A product that ships and holds up under real use. Next.js in front, Node.js behind, with the APIs, database and login in between." },
  { name: "Backend and database", screen: "Backend", art: "backend", stack: ["Node.js", "Prisma", "PostgreSQL", "REST APIs"], text: "Schemas, auth and roles that won't become someone else's problem later. Node.js, Prisma and PostgreSQL." },
  { name: "Mobile apps", screen: "Mobile", art: "mobile", stack: ["Flutter", "Dart", "Firebase"], text: "iPhone and Android from one Flutter codebase, so you aren't paying to maintain two." },
  { name: "Cloud and deployment", screen: "Cloud", art: "cloud", stack: ["AWS", "Vercel", "Cloudflare", "CI/CD"], text: "Live, stable, and not waking you up at 2am. AWS and Vercel, with CI/CD set up properly." },
] as const;

// The code on the back of the floating screen.
export const code = {
  me: `const nabil = {
  does: "full stack",
  from: "Selangor",
  front: "Next.js, Flutter",
  back: "Node, Postgres",
}`,
  mcc: `const mediaCommandCentre = {
  role: "led planning and build",
  data: "Prisma + PostgreSQL",
  access: "sign-in, roles",
  listens: "Apify",
  runsOn: "AWS + Cloudflare",
}`,
  epibg: `const ePIBG = {
  modules: [
    "Digital Consent",
    "Treasurer",
  ],
  stack: "Next.js + Prisma",
  runsOn: "AWS Amplify",
}`,
  testing: `const testingPlatform = {
  role: "frontend intern",
  issuesResolved: 30, // and more
  reliability: "+25%",
}`,
  equip: `const equipAndGo = {
  rents: "outdoor sports gear",
  finds: "nearest store",
  app: "Flutter",
  live: "Firebase",
  maps: "Google",
  for: [
    "users",
    "vendors",
    "admins",
  ],
}`,
  about: `const nabil = {
  basedIn: "Selangor, MY",
  speaks: ["English", "Malay"],
  studied: "UiTM",
  mentors: 3,
  worksRemote: true,
  openTo: [
    "freelance",
    "select full-time",
  ],
}`,
  next: `const next = {
  idea: "yours",
  build: "both of us",
}`,
};