export const company = {
  name: "NEXURA",
  legalName: "NEXURA K.K. (株式会社ネクサラ)",
  tagline: "Global AI engineering, delivered from Tokyo.",
  description:
    "NEXURA is a Tokyo-based company building AI and software products with a distributed global team of senior engineers. We ship production-grade systems on milestone-based contracts.",
  founded: "2026",
  location: "Tokyo, Japan",
  email: "hello@nexura.jp",
  careersEmail: "talent@nexura.jp",
  phone: "+81 3-0000-0000",
  address: {
    line1: "Marunouchi, Chiyoda-ku",
    line2: "Tokyo 100-0005, Japan",
  },
  socials: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
    x: "https://x.com/",
  },
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "AI Development", href: "/services/ai-development" },
  { label: "Software", href: "/services/software-development" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
] as const;

export const stats = [
  { value: "40+", label: "Engineers across 18 countries" },
  { value: "120+", label: "Projects delivered" },
  { value: "98%", label: "On-time milestone rate" },
  { value: "24/7", label: "Follow-the-sun coverage" },
] as const;

export type Service = {
  slug: string;
  icon: string;
  title: string;
  summary: string;
  points: string[];
};

export const services: Service[] = [
  {
    slug: "ai-development",
    icon: "BrainCircuit",
    title: "AI System Development",
    summary:
      "LLM applications, RAG pipelines, computer vision and predictive models — from prototype to production.",
    points: [
      "LLM & RAG applications",
      "Model fine-tuning & evaluation",
      "MLOps & inference infrastructure",
    ],
  },
  {
    slug: "software-development",
    icon: "Code2",
    title: "Software Development",
    summary:
      "Robust web platforms, APIs and back-end systems engineered for scale and reliability.",
    points: ["Web platforms & APIs", "System architecture", "Legacy modernization"],
  },
  {
    slug: "saas",
    icon: "Layers",
    title: "SaaS Product Engineering",
    summary:
      "Multi-tenant SaaS from architecture to launch, including billing, auth and analytics.",
    points: ["Multi-tenant architecture", "Subscriptions & billing", "Product analytics"],
  },
  {
    slug: "mobile",
    icon: "Smartphone",
    title: "Mobile Applications",
    summary:
      "Cross-platform iOS and Android apps with native performance and clean UX.",
    points: ["React Native & Flutter", "Native modules", "App store delivery"],
  },
  {
    slug: "cloud",
    icon: "Cloud",
    title: "Cloud & DevOps",
    summary:
      "Infrastructure as code, CI/CD and observability on AWS, GCP and Azure.",
    points: ["Kubernetes & IaC", "CI/CD automation", "Monitoring & cost control"],
  },
  {
    slug: "consulting",
    icon: "Compass",
    title: "IT & AI Consulting",
    summary:
      "Technical strategy, architecture reviews and AI adoption roadmaps for your business.",
    points: ["AI adoption strategy", "Architecture audits", "Team augmentation"],
  },
];

export const values = [
  {
    icon: "Target",
    title: "Milestone-driven delivery",
    body: "Every engagement is broken into approved milestones. You pay for outcomes, and our engineers are compensated on completed, reviewed work.",
  },
  {
    icon: "Globe2",
    title: "Borderless talent",
    body: "We recruit senior engineers worldwide and operate follow-the-sun, so your project keeps moving across every time zone.",
  },
  {
    icon: "ShieldCheck",
    title: "Transparent & compliant",
    body: "Japanese corporate governance, signed NDAs and IP assignment, and complete records for every contract, invoice and payment.",
  },
  {
    icon: "Sparkles",
    title: "AI-native by default",
    body: "We build with modern AI tooling in the loop — accelerating delivery without compromising engineering rigor.",
  },
];

export const process = [
  {
    step: "01",
    title: "Discovery & proposal",
    body: "We run a requirements workshop, then deliver a clear proposal, quotation and timeline.",
  },
  {
    step: "02",
    title: "Contract & kickoff",
    body: "We sign the development agreement and NDA, collect the initial payment and assign a matched team.",
  },
  {
    step: "03",
    title: "Build in milestones",
    body: "Work is delivered in reviewable increments with a shared board, weekly demos and testing checklists.",
  },
  {
    step: "04",
    title: "Review & approval",
    body: "You approve each milestone. Developers are paid only for completed, accepted deliverables.",
  },
  {
    step: "05",
    title: "Deliver & support",
    body: "We ship the final product, hand over documentation, and offer ongoing maintenance contracts.",
  },
];

export const techStack = [
  "TypeScript",
  "Python",
  "Next.js",
  "NestJS",
  "React",
  "PostgreSQL",
  "Kubernetes",
  "AWS",
  "PyTorch",
  "LangChain",
  "Terraform",
  "Redis",
];

export type Project = {
  title: string;
  client: string;
  category: "AI" | "SaaS" | "Mobile" | "Cloud" | "Web";
  image: string;
  summary: string;
  results: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    title: "Multilingual Support Copilot",
    client: "Global e-commerce group",
    category: "AI",
    image: "/images/ai-matrix.jpg",
    summary:
      "A RAG-based assistant that resolves customer tickets across 12 languages using the client's own knowledge base.",
    results: ["-52% first-response time", "38% tickets auto-resolved", "12 languages"],
    stack: ["Python", "LangChain", "PostgreSQL", "Next.js"],
  },
  {
    title: "Realtime Logistics Dashboard",
    client: "Regional freight operator",
    category: "SaaS",
    image: "/images/dashboard-dark.jpg",
    summary:
      "A multi-tenant control tower giving dispatchers live fleet visibility and predictive ETAs.",
    results: ["99.98% uptime", "1.2M events/day", "Sub-second updates"],
    stack: ["NestJS", "PostgreSQL", "Redis", "React"],
  },
  {
    title: "Vision QA for Manufacturing",
    client: "Precision parts manufacturer",
    category: "AI",
    image: "/images/ai-circuit.jpg",
    summary:
      "Computer-vision defect detection deployed at the edge on the production line.",
    results: ["+31% defect recall", "80ms inference", "24/7 line coverage"],
    stack: ["PyTorch", "Python", "Kubernetes"],
  },
  {
    title: "Cross-border Payments App",
    client: "Fintech startup",
    category: "Mobile",
    image: "/images/dev-woman.jpg",
    summary:
      "A cross-platform mobile wallet with KYC, multi-currency ledgers and instant transfers.",
    results: ["4.8★ store rating", "6-week MVP", "3 markets at launch"],
    stack: ["React Native", "NestJS", "PostgreSQL"],
  },
  {
    title: "Cloud Migration & Platform",
    client: "Enterprise SaaS vendor",
    category: "Cloud",
    image: "/images/analytics.jpg",
    summary:
      "Re-platformed a monolith to Kubernetes with full IaC, CI/CD and observability.",
    results: ["-43% infra cost", "10x faster deploys", "Zero-downtime cutover"],
    stack: ["Terraform", "Kubernetes", "AWS"],
  },
  {
    title: "Developer Marketplace Portal",
    client: "HR technology company",
    category: "Web",
    image: "/images/code-web.jpg",
    summary:
      "A talent portal matching vetted engineers to projects with contracts and payouts built in.",
    results: ["7k+ profiles", "Automated payouts", "SSO & RBAC"],
    stack: ["Next.js", "NestJS", "PostgreSQL"],
  },
];

export type Job = {
  title: string;
  team: string;
  location: string;
  type: string;
  summary: string;
};

export const jobs: Job[] = [
  {
    title: "Senior AI / ML Engineer",
    team: "AI",
    location: "Remote (Global)",
    type: "Contract",
    summary:
      "Design and ship LLM and RAG systems, from data pipelines to evaluation and production inference.",
  },
  {
    title: "Senior Full-Stack Engineer",
    team: "Software",
    location: "Remote (Global)",
    type: "Contract",
    summary:
      "Build multi-tenant products end to end with TypeScript, Next.js, NestJS and PostgreSQL.",
  },
  {
    title: "DevOps / Platform Engineer",
    team: "Cloud",
    location: "Remote (Global)",
    type: "Contract",
    summary:
      "Own Kubernetes, IaC and CI/CD for client platforms with a focus on reliability and cost.",
  },
  {
    title: "Product Designer (UI/UX)",
    team: "Design",
    location: "Remote (Global)",
    type: "Contract",
    summary:
      "Craft clean, accessible interfaces for AI and SaaS products alongside our engineering teams.",
  },
  {
    title: "Technical Project Manager",
    team: "Delivery",
    location: "Tokyo / Remote",
    type: "Full-time",
    summary:
      "Coordinate distributed teams, manage milestones and keep clients and engineers aligned.",
  },
];

export const perks = [
  "100% remote, work from anywhere",
  "Milestone-based pay in your preferred currency",
  "Long-term contracts with repeat projects",
  "Modern stack and AI tooling",
  "Direct access to clients and product decisions",
  "Fast, transparent invoicing and payouts",
];

export const faqs = [
  {
    q: "How do you engage clients?",
    a: "We start with a discovery workshop, then provide a fixed proposal and quotation. After signing the development agreement and NDA, we collect an initial payment (typically 50%) and assign a matched team.",
  },
  {
    q: "How are developers paid?",
    a: "Developers are independent contractors paid on approved milestones. Once a milestone is reviewed and accepted by the client, the contractor submits an invoice and we release payment via bank transfer or, where agreed, cryptocurrency with full documentation.",
  },
  {
    q: "Who owns the intellectual property?",
    a: "You do. Every engagement includes an IP assignment agreement so that all deliverables and source code transfer to the client on payment.",
  },
  {
    q: "Which time zones do you cover?",
    a: "Our distributed team operates follow-the-sun. We align working hours to your primary time zone and maintain overlap for live collaboration.",
  },
];
