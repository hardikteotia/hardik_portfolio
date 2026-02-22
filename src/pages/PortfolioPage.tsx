import { useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  Download,
  ChevronDown,
  ChevronUp,
  Terminal,
  Server,
  Database,
  Cloud,
  Code2,
  Award,
  Briefcase,
} from "lucide-react";
import { motion } from "framer-motion";

/* ─── data ─── */

const skills = [
  {
    category: "Backend",
    icon: Server,
    items: ["Java", "Spring Boot", "Spring MVC", "Hibernate", "REST APIs", "RBAC Implementation"],
  },
  {
    category: "Frontend",
    icon: Code2,
    items: ["JavaScript", "HTML", "CSS"],
  },
  {
    category: "Database",
    icon: Database,
    items: ["MySQL"],
  },
  {
    category: "Cloud & DevOps",
    icon: Cloud,
    items: ["Azure Static Web Apps", "GitHub CI/CD", "Docker", "Git"],
  },
  {
    category: "Core CS",
    icon: Terminal,
    items: ["Data Structures & Algorithms", "Operating Systems", "Computer Networks", "Object-Oriented Programming"],
  },
];

const projects = [
  {
    title: "FitPro – Full Stack Gym Management System",
    tech: ["Java", "Spring Boot", "Hibernate", "MySQL", "REST APIs"],
    bullets: [
      "Engineered a full-stack application with optimized Hibernate queries reducing data retrieval latency by 30%.",
      "Implemented secure Role-Based Access Control (Admin, Trainer, Member) ensuring strict data isolation.",
      "Designed and documented RESTful APIs for attendance tracking, membership management, and user workflows.",
      "Managed version control using Git with structured branching.",
      "Backend integrated with cloud-hosted database.",
    ],
    github: "#",
    demo: "#",
  },
  {
    title: "Multi-Threaded Proxy Server",
    tech: ["Java", "HTTP", "ExecutorService", "Apache JMeter"],
    bullets: [
      "Migrated from blocking single-threaded model to Thread Pool architecture.",
      "Increased throughput by 400% under concurrency.",
      "Reduced CPU overhead by 60% using optimized thread management.",
      "Stress-tested with 1M+ requests achieving 99.9% success rate.",
      "Reduced latency by 85% compared to baseline.",
    ],
    github: "#",
  },
];

const deploymentItems = [
  "Deployed static applications using Azure Static Web Apps",
  "Configured GitHub Actions CI/CD pipelines",
  "Experience with Docker containerization",
  "Familiarity with cloud-based database hosting",
  "Understanding of DevOps workflow and automated deployment",
];

const achievements = [
  "Flipkart Grid 5.0 Participant",
  "900+ consecutive days of disciplined German language learning",
];

/* ─── helpers ─── */

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4 } }),
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-8 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
      {children}
    </h2>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded border border-border bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground">
      {children}
    </span>
  );
}

/* ─── project card ─── */

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/40">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
        <button
          onClick={() => setOpen(!open)}
          className="shrink-0 rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Toggle details"
        >
          {open ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <Pill key={t}>{t}</Pill>
        ))}
      </div>

      {open && (
        <motion.ul
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground"
        >
          {project.bullets.map((b, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {b}
            </li>
          ))}
        </motion.ul>
      )}

      <div className="mt-4 flex gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
        >
          <Github className="h-3.5 w-3.5" /> GitHub
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Live Demo
          </a>
        )}
      </div>
    </div>
  );
}

/* ─── main page ─── */

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <span className="font-mono text-sm font-semibold text-primary">HT</span>
          <nav className="hidden gap-6 sm:flex">
            {["About", "Skills", "Projects", "Experience", "Contact"].map((s) => (
              <a
                key={s}
                href={`#${s.toLowerCase()}`}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {s}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Contact
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4">
        {/* ── Hero ── */}
        <section className="py-20 sm:py-28">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <p className="mb-2 font-mono text-sm text-primary">Hi, I'm</p>
          </motion.div>
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
            className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Hardik Teotia
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={2}
            className="mt-3 font-mono text-sm text-muted-foreground sm:text-base"
          >
            Full Stack Developer · Java · Spring Boot · MySQL · REST APIs
          </motion.p>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={3}
            className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Building scalable backend systems, performance-optimized APIs, and production-ready full stack applications.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={4}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              View Projects
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Download className="h-4 w-4" /> Resume
            </a>
          </motion.div>
        </section>

        {/* ── About ── */}
        <section id="about" className="border-t border-border py-16">
          <SectionHeading>About</SectionHeading>
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              Full Stack Developer specializing in Java and Spring Boot with a strong focus on backend architecture,
              REST API design, concurrency handling, and performance optimization. Hands-on experience implementing
              Role-Based Access Control (RBAC), optimizing Hibernate queries, designing multi-threaded systems using
              ExecutorService, and deploying applications using CI/CD pipelines and cloud platforms.
            </p>
            <p>
              Focused on writing maintainable, scalable, production-ready code and applying core computer science
              fundamentals to real-world engineering problems.
            </p>
          </div>
        </section>

        {/* ── Skills ── */}
        <section id="skills" className="border-t border-border py-16">
          <SectionHeading>Technical Skills</SectionHeading>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <div key={group.category} className="rounded-lg border border-border bg-card p-5">
                <div className="mb-3 flex items-center gap-2 text-foreground">
                  <group.icon className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Pill key={item}>{item}</Pill>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Projects ── */}
        <section id="projects" className="border-t border-border py-16">
          <SectionHeading>Featured Projects</SectionHeading>
          <div className="space-y-6">
            {projects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </section>

        {/* ── Deployment ── */}
        <section className="border-t border-border py-16">
          <SectionHeading>Deployment & Production Experience</SectionHeading>
          <ul className="space-y-3 text-sm text-muted-foreground sm:text-base">
            {deploymentItems.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* ── Experience ── */}
        <section id="experience" className="border-t border-border py-16">
          <SectionHeading>Experience</SectionHeading>
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-start gap-3">
              <Briefcase className="mt-0.5 h-5 w-5 text-primary" />
              <div>
                <h3 className="text-base font-semibold text-foreground">SolveForge Private Limited</h3>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">Internship</p>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    Assisted in web application development
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    Participated in code reviews
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    Collaborated with team using Git-based workflows
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Achievements ── */}
        <section className="border-t border-border py-16">
          <SectionHeading>Achievements</SectionHeading>
          <div className="grid gap-4 sm:grid-cols-2">
            {achievements.map((a) => (
              <div key={a} className="flex items-start gap-3 rounded-lg border border-border bg-card p-5">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm text-foreground">{a}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Contact ── */}
        <section id="contact" className="border-t border-border py-16">
          <SectionHeading>Get in Touch</SectionHeading>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Mail, label: "Email", value: "hardik@example.com", href: "mailto:hardik@example.com" },
              { icon: Phone, label: "Phone", value: "+91 XXXXX XXXXX", href: "tel:+91" },
              { icon: Github, label: "GitHub", value: "github.com/hardikteotia", href: "https://github.com/hardikteotia" },
              { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/hardikteotia", href: "https://linkedin.com/in/hardikteotia" },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/40"
              >
                <c.icon className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">{c.label}</p>
                  <p className="text-sm font-medium text-foreground">{c.value}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © 2026 Hardik Teotia
      </footer>
    </div>
  );
}
