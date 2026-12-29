import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, Calendar, Shield, ArrowDown, Compass } from "lucide-react";

const milestones = [
  {
    eyebrow: "Current degree",
    title: "Bachelor of Technology (B.Tech)",
    subtitle: "Computer Science and Engineering",
    organization: "GL Bajaj Group of Institutions, Mathura",
    period: "Aug 2025 — Jun 2029",
    description:
      "Pursuing a degree in Computer Science and Engineering with a focus on Python, Data Analytics, AI/ML, and Intelligent Systems.",
    highlights: ["Python", "Data Analytics", "AI / ML", "Intelligent Systems", "React", "TypeScript"],
    icon: GraduationCap,
    accent: "from-[color:var(--sapphire-soft)] via-transparent to-transparent",
    iconWrap: "border-[var(--sapphire-border)] bg-[var(--sapphire-soft)] text-[var(--sapphire)]",
    badge: "bg-[var(--sapphire-soft)] text-[var(--sapphire)] border-[var(--sapphire-border)]",
    dotColor: "bg-[var(--sapphire)]",
    link: null,
  },
  {
    eyebrow: "Digital learning",
    title: "TCS iON Cybersecurity Awareness",
    subtitle: "TCS Foundation — AI for All Initiative",
    organization: "TCS iON (MPIT - CoE / TCS Foundation)",
    period: "Jun 2026",
    description:
      "Completed foundational enterprise-grade cybersecurity awareness training alongside the Generative AI Essentials track featured in the Certified showcase below.",
    highlights: ["Cybersecurity", "TCS iON", "AI for All"],
    icon: Shield,
    accent: "from-[color:var(--cyan-soft)] via-transparent to-transparent",
    iconWrap: "border-[var(--cyan-border)] bg-[var(--cyan-soft)] text-[var(--cyan)]",
    badge: "bg-[var(--cyan-soft)] text-[var(--cyan)] border-[var(--cyan-border)]",
    dotColor: "bg-[var(--cyan)]",
    link: { label: "View certificates below", href: "#certificates" },
  },
  {
    eyebrow: "Hands-on engineering",
    title: "Building & Shipping Web / Data Projects",
    subtitle: "Full-Stack Apps, AI Tools & Exploratory Data Analysis",
    organization: "Independent Developer · GitHub & Render",
    period: "2025 — Present",
    description:
      "Designed, built, and deployed projects spanning student collaboration (CampusSync), multiplayer game logic (RajaChess), civic tech (Smart Bharat), proctored quizzes (QuizFunnel), healthcare OCR (Medical Assistant), and retail sales EDA.",
    highlights: ["React", "Node.js", "Flask", "Pandas", "Render"],
    icon: Compass,
    accent: "from-[color:var(--sapphire-soft)] via-transparent to-transparent",
    iconWrap: "border-[var(--sapphire-border)] bg-[var(--sapphire-soft)] text-[var(--sapphire)]",
    badge: "bg-[var(--sapphire-soft)] text-[var(--sapphire)] border-[var(--sapphire-border)]",
    dotColor: "bg-[var(--bright-silver)]",
    link: { label: "Explore projects", href: "#projects" },
  },
];

export default function Education() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: "some" });
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.82", "end 0.55"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" className="py-24 relative" ref={sectionRef}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={reduce ? false : { y: 18 }}
          animate={inView ? { y: 0 } : undefined}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <p className="font-mono-tech text-xs text-muted-foreground uppercase tracking-[0.22em] mb-3">
            Degree &amp; journey
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground text-balance">
            Academic journey
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl text-sm sm:text-base leading-relaxed">
            B.Tech CSE in progress alongside practical learning, security foundations, and deployed software projects.
          </p>
        </motion.div>

        <div ref={timelineRef} className="relative">
          {/* Scroll-linked vertical progress rail */}
          <div
            className="absolute left-[27px] top-4 bottom-4 w-px bg-border/70 hidden md:block"
            aria-hidden="true"
          >
            <motion.div
              className="absolute top-0 left-0 w-full h-full origin-top"
              style={{
                ...(reduce ? { scaleY: 1 } : { scaleY: lineScale }),
                background: "linear-gradient(180deg, var(--cyan) 0%, var(--sapphire) 55%, var(--bright-silver) 100%)",
              }}
            />
          </div>

          <div className="space-y-8">
            {milestones.map((entry, i) => {
              const Icon = entry.icon;
              return (
                <motion.article
                  key={entry.title}
                  initial={reduce ? false : { x: -16, y: 10 }}
                  whileInView={{ x: 0, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  data-testid={`card-education-${i}`}
                  className="relative md:pl-20"
                >
                  <div
                    className={`hidden md:flex absolute left-0 top-6 w-14 h-14 rounded-2xl border backdrop-blur-md items-center justify-center shadow-lg shadow-black/10 ${entry.iconWrap}`}
                  >
                    <Icon size={21} />
                    <span
                      className={`absolute -right-1 -top-1 w-2.5 h-2.5 rounded-full border-2 border-background ${entry.dotColor}`}
                    />
                  </div>

                  <div className="rounded-2xl metallic-card-sapphire p-6 md:p-7 transition-transform duration-300 hover:-translate-y-0.5 relative overflow-hidden group">
                    <div className="metallic-sheen metallic-sheen-cool" />
                    <div className="absolute top-0 inset-x-0 h-px specular-top-blue pointer-events-none" />
                    <div className={`absolute inset-0 bg-gradient-to-br ${entry.accent} pointer-events-none`} />
                    <div className="relative">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                        <div className="min-w-0">
                          <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-1.5">
                            {entry.eyebrow}
                          </p>
                          <h3 className="text-xl font-black leading-tight text-foreground text-balance">
                            {entry.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">{entry.subtitle}</p>
                        </div>
                        <span
                          className={`font-mono-tech text-xs font-bold px-3 py-1.5 rounded-full border shrink-0 inline-flex items-center gap-1.5 tabular-nums ${entry.badge}`}
                        >
                          <Calendar size={12} />
                          {entry.period}
                        </span>
                      </div>

                      <p className="font-mono-tech text-xs text-muted-foreground mb-4 inline-flex items-center gap-2">
                        <MapPin size={13} className="text-[var(--sapphire)] shrink-0" />
                        <span>{entry.organization}</span>
                      </p>

                      <p className="text-sm text-muted-foreground leading-relaxed mb-5 max-w-2xl">
                        {entry.description}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5 font-mono-tech">
                          {entry.highlights.map((h) => (
                            <span
                              key={h}
                              className="text-xs px-2.5 py-1 rounded-md bg-secondary/80 text-secondary-foreground border border-border/80"
                            >
                              {h}
                            </span>
                          ))}
                        </div>

                        {entry.link && (
                          <a
                            href={entry.link.href}
                            onClick={(e) => {
                              e.preventDefault();
                              document.getElementById(entry.link!.href.slice(1))?.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--cyan)] hover:text-[var(--sapphire)] hover:underline shrink-0 transition-colors"
                          >
                            {entry.link.label}
                            <ArrowDown size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
