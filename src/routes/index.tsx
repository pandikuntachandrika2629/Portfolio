import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import portrait from "@/assets/chandrika.png";
import { Nav } from "@/components/Nav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CountUp, Reveal } from "@/components/motion";
import { PowerBILogo } from "@/components/PowerBILogo";
import iqviaClusterDashboard from "@/dashboards/iqvia_cluster_summary_dashboard.html?raw";
import submissionRejectionDashboard from "@/dashboards/submission_rejection_analytics_dashboard.html?raw";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */

const STATS = [
  { value: 4, suffix: "+", label: "Years of Experience" },
  { value: 3000, suffix: "+", label: "Users Supported" },
  { value: 50, suffix: "%", label: "Reduction in P1 Incidents" },
  { value: 1, suffix: "", label: "Microsoft PL-300 Certified" },
];

const CERTS = [
  "Microsoft Certified: Power BI Data Analyst Associate (PL-300)",
  "Microsoft Certified: Azure Fundamentals (AZ-900)",
];

const SKILL_GROUPS: { title: string; icon: string; items: string[] }[] = [
  {
    title: "Power BI & Visualization",
    icon: "📊",
    items: ["Power BI Desktop", "Power BI Service", "Report Builder", "Advanced Visualization", "Dashboard & Report Design"],
  },
  {
    title: "DAX & Data Modeling",
    icon: "🧮",
    items: ["Complex Measures", "Calculation Groups", "Time-Intelligence", "Star & Snowflake Schema", "Dimensional Modeling", "Performance Optimization"],
  },
  {
    title: "ETL & Data Engineering",
    icon: "⚙️",
    items: ["Power Query (M)", "SQL (Advanced)", "Stored Procedures", "Multi-Source Integration", "Data Cleansing"],
  },
  {
    title: "Platform Administration",
    icon: "🛠️",
    items: ["Tenant Management", "Microsoft Fabric Capacity Planning", "Gateway Architecture", "Deployment Pipelines", "Incremental Refresh"],
  },
  {
    title: "Security & Governance",
    icon: "🔐",
    items: ["Row-Level Security (RLS)", "Object-Level Security (OLS)", "Azure AD / Entra RBAC", "Workspace Governance", "Audit & Compliance"],
  },
  {
    title: "Connectivity & Infrastructure",
    icon: "🌐",
    items: ["SQL Server", "Excel", "SharePoint", "Azure", "REST APIs", "On-Prem & Cloud Databases"],
  },
];

const EXPERIENCE = [
  {
    company: "Hexaware Technologies Ltd",
    role: "Power BI Developer & Administrator",
    location: "Chennai, India",
    period: "Jul 2022 – Dec 2025",
    bullets: [
      "Designed, developed, and maintained enterprise-grade Power BI dashboards and reports serving executive and operational users.",
      "Engineered large-scale semantic models using star and snowflake schema best practices to improve query performance and scalability.",
      "Authored advanced DAX measures, calculation groups, and time-intelligence logic to power complex business KPIs.",
      "Transformed and modeled data using Power Query (M) and SQL to ensure accuracy and consistency across sources.",
      "Implemented incremental refresh, aggregation tables, and optimization techniques to reduce refresh times and model size.",
      "Partnered with business stakeholders to gather requirements and translate them into scalable, self-service BI solutions.",
      "Owned the Power BI platform for reliability, availability, and performance across dev, test, and production environments.",
      "Administered Power BI Service at the tenant level — capacities, workspaces, gateways, and deployment pipelines.",
      "Configured and maintained enterprise clustered gateways for secure, high-availability data connectivity.",
      "Monitored platform health via Admin Portal, audit logs, and refresh diagnostics to preempt issues.",
      "Delivered production support for business-critical reports and datasets under defined SLAs/SLOs.",
      "Led incident triage, RCA, and post-incident reviews, implementing preventive actions.",
      "Implemented RLS and OLS to enforce data access controls.",
      "Managed Azure AD / Entra integration, RBAC, and security groups aligned to least-privilege principles.",
      "Served as technical SME and mentored junior developers and support engineers.",
    ],
  },
  {
    company: "HCL Tech (NVIDIA Graphics India Pvt Ltd)",
    role: "Data Analyst Intern",
    location: "Bengaluru, India",
    period: "6 Months",
    bullets: [
      "Developed interactive Power BI dashboards using DAX, calculated columns, KPIs, drill-through, bookmarks, filters, and slicers.",
      "Published reports and datasets to Power BI Service and managed deployment and scheduled refreshes across environments.",
      "Configured and maintained On-Premises Data Gateways and managed workspaces, permissions, and RLS.",
      "Monitored report performance and capacity health; resolved refresh, gateway, and connectivity issues.",
      "Collaborated with developers and business users to resolve Power BI Service issues and provided end-user support.",
    ],
  },
];

const PROJECTS = [
  {
    title: "IQVIA — Celonis to Power BI Migration",
    domain: "Healthcare & Insurance",
    period: "Jul 2024 – Dec 2025",
    summary:
      "Migrated business-critical dashboards from Celonis to Microsoft Power BI, enhancing visualization, performance, and interactivity for enterprise stakeholders.",
    highlights: [
      "Migrated and rebuilt interactive dashboards, expanding reporting and analytics capabilities.",
      "Designed optimized data models and advanced DAX calculations to drive business decisions.",
      "Leveraged SQL Server and Power Query for extraction, transformation, and multi-source integration.",
      "Implemented RLS, workspace management, gateways, and scheduled refreshes for secure, reliable access.",
      "Executed BI platform testing, system testing, and UAT for functionality, accuracy, and performance.",
    ],
    stack: ["Power BI", "DAX", "SQL Server", "Power Query", "RLS"],
    dashboard: iqviaClusterDashboard,
    dashboardLabel: "Summary by Cluster — IQVIA EMEA",
  },
  {
    title: "PayPal — FinTech Fraud & Transaction Analytics",
    domain: "FinTech / Compliance",
    period: "Jan 2023 – May 2024",
    role: "Senior Power BI Administrator & L2 Support Lead",
    summary:
      "Developed and administered a FinTech analytics platform for fraud monitoring, transaction analysis, and compliance reporting, prioritizing high availability and governance.",
    highlights: [
      "Built real-time transaction and fraud-detection dashboards using DirectQuery and composite models.",
      "Designed dynamic RLS to enforce regional compliance boundaries across reporting teams.",
      "Administered an enterprise tenant serving 3,000+ users with clustered gateways for secure connectivity.",
      "Implemented automated audit-log monitoring, capacity planning, and load optimization.",
      "Provided L2/L3 support aligned with ITIL and ServiceNow; RCA reduced P1 incidents by 50%.",
    ],
    stack: ["Power BI Service", "DirectQuery", "Composite Models", "RLS", "Azure AD", "ServiceNow", "ITIL"],
    dashboard: submissionRejectionDashboard,
    dashboardLabel: "Submission & Rejection Analytics",
  },
];

const VISUALS = Array.from({ length: 6 }, (_, i) => ({
  title: `Dashboard Name ${i + 1}`,
  caption: "Brief description of what this report shows and the business problem it solves.",
}));

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */

function Portfolio() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Visuals />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* ------------------------------ Hero ------------------------------ */

function DataPulse() {
  const bars = Array.from({ length: 28 });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
      <div className="absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[color:var(--plum)]/25 blur-3xl" />

      {/* Bar chart pulse */}
      <div className="absolute inset-x-0 bottom-0 flex h-56 items-end justify-center gap-2 px-8 opacity-70">
        {bars.map((_, i) => (
          <span
            key={i}
            className="data-bar block w-2 rounded-t-md bg-accent-gradient"
            style={{
              height: `${20 + ((i * 13) % 80)}%`,
              animationDelay: `${(i % 12) * 0.12}s`,
              animationDuration: `${2 + (i % 5) * 0.25}s`,
            }}
          />
        ))}
      </div>

      {/* Faint grid */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <DataPulse />
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <Reveal className="fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Available for new opportunities
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
            Chandrika<br />
            <span className="text-gradient">Pandikunta</span>
          </h1>
          <p className="mt-5 font-display text-lg font-medium text-foreground/85 sm:text-xl">
            Power BI Developer &amp; BI Platform Administrator
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Turning raw data into decisions. 4+ years building enterprise BI solutions —
            from semantic models and DAX to tenant administration for thousands of users.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow"
            >
              View My Work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
              Download Resume
            </a>
          </div>
        </Reveal>

        <Reveal delay={200} className="fade-up">
          <div className="relative mx-auto aspect-square w-full max-w-md">
            {/* Decorative rings */}
            <div className="absolute inset-0 -rotate-6 rounded-[38%_62%_58%_42%/48%_42%_58%_52%] bg-hero-gradient opacity-90 blur-[2px]" />
            <div className="absolute inset-2 rotate-3 rounded-[46%_54%_60%_40%/52%_46%_54%_48%] border border-accent/40" />
            {/* Photo */}
            <div className="absolute inset-4 overflow-hidden rounded-[42%_58%_55%_45%/50%_44%_56%_50%] ring-2 ring-accent/50 shadow-soft">
              <img
                src={portrait}
                alt="Chandrika Pandikunta"
                className="h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent mix-blend-multiply dark:mix-blend-overlay" />
            </div>
            {/* Floating chip */}
            <div className="absolute -bottom-4 -left-4 flex items-center gap-3 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-soft backdrop-blur">
              <PowerBILogo className="h-8 w-8" />
              <div className="text-left">
                <div className="font-display text-sm font-bold">PL-300 Certified</div>
                <div className="text-xs text-muted-foreground">Power BI Data Analyst</div>
              </div>
            </div>
            <div className="absolute -top-3 -right-3 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold shadow-soft">
              <span className="text-gradient">4+ yrs</span> enterprise BI
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ About ----------------------------- */

function Section({ id, eyebrow, title, subtitle, children }: { id: string; eyebrow: string; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-28">
      <Reveal>
        <div className="mb-14 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-8 bg-accent" />
            {eyebrow}
          </div>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
        </div>
      </Reveal>
      {children}
    </section>
  );
}

function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Data with purpose, built to scale."
      subtitle="I build enterprise Power BI solutions end-to-end — from data models and DAX to tenant-level administration — with a focus on reliability, governance, and business impact."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 100}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:border-accent">
              <div className="font-display text-4xl font-bold text-gradient sm:text-5xl">
                <CountUp end={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-sm font-medium text-muted-foreground">{s.label}</div>
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/10 blur-2xl transition group-hover:bg-accent/25" />
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={300}>
        <div className="mt-10 flex flex-wrap gap-3">
          {CERTS.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-medium text-foreground"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
              {c}
            </span>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

/* ------------------------------ Skills ---------------------------- */

function Skills() {
  return (
    <Section id="skills" eyebrow="Capabilities" title="A full-stack BI toolkit." subtitle="Development, modeling, and platform administration — the layers that make BI reliable at scale.">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((g, i) => (
          <Reveal key={g.title} delay={i * 80}>
            <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-soft">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-hero-gradient text-xl shadow-soft">
                  {g.icon}
                </span>
                <h3 className="font-display text-lg font-bold leading-tight">{g.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li key={it} className="rounded-lg border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-foreground/85">
                    {it}
                  </li>
                ))}
              </ul>
              <div className="absolute inset-x-0 bottom-0 h-0.5 bg-accent-gradient opacity-0 transition group-hover:opacity-100" />
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* --------------------------- Experience --------------------------- */

function Experience() {
  return (
    <Section id="experience" eyebrow="Journey" title="Experience" subtitle="Enterprise BI delivery across healthcare, insurance, and fintech.">
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-primary to-transparent sm:left-6" />
        <div className="space-y-10">
          {EXPERIENCE.map((exp, idx) => (
            <Reveal key={exp.company} delay={idx * 120}>
              <article className="relative pl-14 sm:pl-20">
                <span className="absolute left-0 top-2 grid h-9 w-9 place-items-center rounded-full border-2 border-accent bg-background shadow-soft sm:left-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent-gradient" />
                </span>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-bold sm:text-2xl">{exp.role}</h3>
                    <span className="text-sm font-medium text-accent">{exp.period}</span>
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground/85">{exp.company}</span> · {exp.location}
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------- Projects ---------------------------- */

// useLayoutEffect on the client (measure before paint), useEffect on the server (no-op).
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Renders a self-contained Power BI report mock-up (its own HTML/CSS/JS) inside
 * an isolated iframe. The mock-ups are authored at a fixed desktop design width,
 * so we measure the available width and uniformly scale the frame to fit — the
 * report stays fully visible (never cut off) on phones, tablets, and desktops.
 *
 * The iframe is only mounted after the container is measured, so it can never
 * flash at its unscaled 700px width (which would appear cropped on a phone).
 */
function DashboardFrame({ html, label }: { html: string; label: string }) {
  const DESIGN_W = 700;
  const DESIGN_H = 560;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useIsomorphicLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = (w: number) => setScale(w > 0 ? w / DESIGN_W : 0);
    update(el.clientWidth);
    const ro = new ResizeObserver((entries) => update(entries[0].contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const srcDoc = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>:root{--font-sans:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}html,body{margin:0;padding:10px;background:transparent}</style></head><body>${html}</body></html>`;

  return (
    <div
      ref={wrapRef}
      className="w-full max-w-full overflow-hidden"
      style={{ height: scale > 0 ? DESIGN_H * scale : undefined, aspectRatio: scale > 0 ? undefined : `${DESIGN_W} / ${DESIGN_H}` }}
    >
      {scale > 0 ? (
        <iframe
          title={label}
          srcDoc={srcDoc}
          loading="lazy"
          sandbox="allow-scripts"
          scrolling="no"
          className="border-0 bg-transparent"
          style={{
            width: DESIGN_W,
            height: DESIGN_H,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-muted">
          <PowerBILogo className="h-12 w-12 opacity-70" />
        </div>
      )}
    </div>
  );
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Selected work" title="Projects" subtitle="Migrations, real-time analytics, and platform administration.">
      <div className="grid gap-8 lg:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.title} delay={i * 120} className="min-w-0">
            <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
              {/* Live Power BI report mock-up rendered in an isolated, scaled iframe */}
              <div className="relative w-full overflow-hidden bg-muted">
                {p.dashboard ? (
                  <DashboardFrame html={p.dashboard} label={p.dashboardLabel ?? p.title} />
                ) : (
                  <div className="relative aspect-[16/9] w-full">
                    <div className="absolute inset-0 bg-hero-gradient opacity-[0.08]" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground">
                      <PowerBILogo className="h-14 w-14 opacity-80" />
                      <span className="text-xs font-semibold uppercase tracking-[0.2em]">Preview Coming Soon</span>
                    </div>
                  </div>
                )}
                <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-full border border-border bg-background/90 px-3 py-1 text-xs font-semibold backdrop-blur">
                  {p.domain}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold leading-tight">{p.title}</h3>
                  <span className="text-xs font-medium text-accent">{p.period}</span>
                </div>
                {p.role && <div className="mt-1 text-sm text-muted-foreground">{p.role}</div>}
                <p className="mt-4 text-sm leading-relaxed text-foreground/85">{p.summary}</p>

                <ul className="mt-5 space-y-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-sm text-foreground/80">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                  {p.stack.map((t) => (
                    <span key={t} className="rounded-md bg-muted px-2.5 py-1 text-xs font-semibold text-foreground/80">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ----------------------------- Visuals ---------------------------- */

function Visuals() {
  return (
    <Section id="visuals" eyebrow="Gallery" title="Visuals & Reports" subtitle="A selection of dashboards and reports I have built.">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {VISUALS.map((v, i) => (
          <Reveal key={i} delay={(i % 3) * 100}>
            <figure className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition hover:-translate-y-1">
              {/*
                TO UPDATE: Replace the placeholder <div> below with your actual report screenshot:
                  <img src="/path/to/screenshot.png" alt="Report name" className="h-full w-full object-cover" />
                OR embed a live Power BI report:
                  <iframe src="YOUR_POWERBI_EMBED_URL" title="Report" className="h-full w-full" allowFullScreen />
              */}
              <div className="relative aspect-video w-full overflow-hidden bg-muted">
                <div className="absolute inset-0 bg-hero-gradient opacity-[0.06]" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground">
                  <PowerBILogo className="h-12 w-12 opacity-80" />
                  <span className="px-4 text-center text-[11px] font-semibold uppercase tracking-[0.18em]">
                    [ Insert Report Screenshot or Embed Here ]
                  </span>
                </div>
              </div>
              <figcaption className="p-5">
                <h4 className="font-display text-lg font-bold">{v.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{v.caption}</p>
                <a
                  href="#"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition hover:gap-2.5"
                >
                  View Live
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>
                </a>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------------- Education --------------------------- */

function Education() {
  return (
    <section id="education" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-8 sm:px-8">
      <Reveal>
        <div className="rounded-3xl border border-border bg-card p-8 shadow-soft sm:p-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-8 bg-accent" />
            Education
          </div>
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              Bachelor of Engineering, Computer Science &amp; Engineering
            </h3>
            <span className="text-sm font-medium text-accent">2022</span>
          </div>
          <p className="mt-2 text-muted-foreground">
            Bharath Institute of Higher Education &amp; Research, Chennai
          </p>
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------- Contact ---------------------------- */

function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title="Let's build something meaningful."
      subtitle="Open to new opportunities and collaborations. Let's connect."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="min-w-0">
          <div className="flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <ContactItem
              icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/></svg>}
              label="Email"
              value="chandrikareddy4324@gmail.com"
              href="mailto:chandrikareddy4324@gmail.com"
            />
            <ContactItem
              icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>}
              label="Phone"
              value="+91 63024 30378"
              href="tel:+916302430378"
            />
            <ContactItem
              icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.86 3.36-1.86 3.6 0 4.27 2.37 4.27 5.45v6.3zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>}
              label="LinkedIn"
              value="/in/chandrika-pandikunta"
              href="https://www.linkedin.com/in/chandrika-pandikunta"
              external
            />
            <div className="mt-auto rounded-2xl bg-hero-gradient p-6 text-primary-foreground">
              <div className="font-display text-lg font-semibold">Currently open to</div>
              <div className="mt-1 text-sm opacity-90">
                Power BI Developer · BI Platform Admin · Analytics Engineer roles
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150} className="min-w-0">
          <form
            className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8"
            onSubmit={(e) => { e.preventDefault(); alert("Thanks! Your message UI is wired — connect Formspree or an email service to deliver it."); }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name">
                <input required type="text" placeholder="Your name" className="input" />
              </Field>
              <Field label="Email">
                <input required type="email" placeholder="you@company.com" className="input" />
              </Field>
            </div>
            <div className="mt-5">
              <Field label="Message">
                <textarea required rows={6} placeholder="Tell me about your project or role…" className="input resize-none" />
              </Field>
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow sm:w-auto"
            >
              Send Message
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
            </button>
          </form>
        </Reveal>
      </div>

      <style>{`
        .input {
          box-sizing: border-box;
          width: 100%;
          max-width: 100%;
          min-width: 0;
          border-radius: 12px;
          border: 1px solid var(--color-border);
          background: color-mix(in oklab, var(--color-muted) 60%, transparent);
          padding: 0.7rem 0.95rem;
          font-size: 0.9rem;
          color: var(--color-foreground);
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .input:focus {
          outline: none;
          border-color: var(--color-accent);
          box-shadow: 0 0 0 3px color-mix(in oklab, var(--color-accent) 25%, transparent);
        }
        .input::placeholder { color: var(--color-muted-foreground); }
      `}</style>
    </Section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

function ContactItem({ icon, label, value, href, external }: { icon: React.ReactNode; label: string; value: string; href: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className="group flex items-center gap-4 rounded-2xl border border-border bg-background/60 p-4 transition hover:border-accent hover:bg-background"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-hero-gradient text-primary-foreground shadow-soft">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
        <span className="block truncate font-medium text-foreground">{value}</span>
      </span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-accent"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
    </a>
  );
}

/* ----------------------------- Footer ----------------------------- */

function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <p className="text-center text-sm text-muted-foreground sm:text-left">
          Chandrika Pandikunta © 2025. Built with passion for data.
        </p>
        <div className="flex items-center gap-2">
          <a href="mailto:chandrikareddy4324@gmail.com" aria-label="Email" className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition hover:text-accent">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/></svg>
          </a>
          <a href="https://www.linkedin.com/in/chandrika-pandikunta" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition hover:text-accent">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.86 3.36-1.86 3.6 0 4.27 2.37 4.27 5.45v6.3zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>
          </a>
          <a href="tel:+916302430378" aria-label="Phone" className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition hover:text-accent">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </a>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}
