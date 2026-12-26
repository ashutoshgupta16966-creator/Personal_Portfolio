import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Shield, Cpu, Database } from "lucide-react";

const education = [
  {
    type: "education",
    degree: "Bachelor of Technology (B.Tech)",
    institution: "GL Bajaj Group of Institutions, Mathura",
    period: "Aug 2025 — Jun 2029",
    gpa: null,
    description:
      "Pursuing a degree in Computer Science and Engineering with a focus on Python, Data Analytics, AI/ML, and Intelligent Systems.",
    highlights: ["Python", "Data Analytics", "AI / ML", "Intelligent Systems", "React", "TypeScript"],
    icon: GraduationCap,
    accent: "from-primary/15 to-accent/5",
    accentBorder: "border-primary/25",
    iconBg: "bg-primary/10 border-primary/20",
    iconColor: "text-primary",
    badgeColor: "bg-primary/10 text-primary border-primary/20",
  },
];

const certifications = [
  {
    type: "cert",
    degree: "IBM Db2 TechX Summit",
    institution: "IBM | GL Bajaj Group of Institutions, Mathura",
    period: "Oct 2026",
    gpa: null,
    description:
      "Participated in the IBM Db2 TechX Summit, a day of IBM Db2, data and AI, held on 30 October 2026 at GL Bajaj Group of Institutions, Mathura.",
    subDetails: [
      { label: "IBM", icon: Shield },
      { label: "Participation Certificate", icon: Database },
    ],
    highlights: ["IBM Db2", "Data", "AI"],
    icon: Award,
    accent: "from-emerald-500/15 to-teal-500/5",
    accentBorder: "border-emerald-400/25",
    iconBg: "bg-emerald-500/10 border-emerald-400/20",
    iconColor: "text-emerald-400",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  {
    type: "cert",
    degree: "Apply AI & Update Your Resume",
    institution: "Cisco Networking Academy",
    period: "Jun 2026",
    gpa: null,
    description:
      "Certification focused on applying AI tools to real-world professional workflows. Covered modern AI fundamentals, AI-assisted career development, and resume enhancement using intelligent tools.",
    subDetails: [
      { label: "Cisco Networking Academy", icon: Shield },
      { label: "Introduction to Modern AI", icon: Cpu },
    ],
    highlights: ["Artificial Intelligence", "Modern AI", "Cisco", "Professional Workflows"],
    icon: Award,
    accent: "from-blue-500/15 to-cyan-500/5",
    accentBorder: "border-blue-400/25",
    iconBg: "bg-blue-500/10 border-blue-400/20",
    iconColor: "text-blue-400",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  {
    type: "cert",
    degree: "TCS iON Digital Learning Certifications",
    institution: "TCS iON (MPIT - CoE / TCS Foundation)",
    period: "Jun 2026",
    gpa: null,
    description:
      "Dual certification program under the TCS Foundation \"AI for All\" initiative covering foundational GenAI concepts and enterprise-grade cybersecurity awareness practices.",
    subDetails: [
      { label: "Cybersecurity Awareness", icon: Shield },
      { label: "GenAI Essentials", icon: Cpu },
    ],
    highlights: ["Generative AI", "Cybersecurity", "TCS iON", "AI for All"],
    icon: Award,
    accent: "from-violet-500/15 to-purple-500/5",
    accentBorder: "border-violet-400/25",
    iconBg: "bg-violet-500/10 border-violet-400/20",
    iconColor: "text-violet-400",
    badgeColor: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  },
];

type Entry = typeof education[0] | typeof certifications[0];

function TimelineCard({ entry, i, inView }: { entry: Entry; i: number; inView: boolean }) {
  const Icon = entry.icon;
  const hasSub = "subDetails" in entry && entry.subDetails;

  return (
    <motion.div
      key={entry.degree}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.1 + i * 0.12 }}
      data-testid={`card-education-${i}`}
      className="relative md:pl-20"
    >
      {/* Side icon */}
      <div className={`hidden md:flex absolute left-0 top-6 w-14 h-14 rounded-2xl border items-center justify-center ${entry.iconBg} backdrop-blur-md shadow-lg shadow-black/20`}>
        <Icon size={20} className={entry.iconColor} />
      </div>

      <div className={`rounded-2xl border ${entry.accentBorder} bg-card/75 backdrop-blur-md p-6 md:p-7 hover:shadow-xl hover:border-primary/40 transition-all relative overflow-hidden`}>
        {/* Subtle bg gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${entry.accent} opacity-40`} />

        <div className="relative">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
            <div>
              <h3 className="text-lg font-black leading-tight text-foreground">{entry.degree}</h3>
              <p className={`font-mono-tech font-semibold text-xs mt-1 ${entry.iconColor}`}>{entry.institution}</p>
            </div>
            <span className={`font-mono-tech text-xs font-bold px-3 py-1 rounded-full border shrink-0 ${entry.badgeColor}`}>
              {entry.period}
            </span>
          </div>

          {/* Sub-details pills for certs */}
          {hasSub && (
            <div className="flex flex-wrap gap-2 mb-3 font-mono-tech">
              {(entry as typeof certifications[0]).subDetails.map(({ label, icon: SubIcon }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg border border-border bg-background/70 text-muted-foreground font-medium"
                >
                  <SubIcon size={11} className={entry.iconColor} />
                  {label}
                </span>
              ))}
            </div>
          )}

          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{entry.description}</p>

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
        </div>
      </div>
    </motion.div>
  );
}

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="py-24 relative" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 font-mono-tech text-xs text-primary font-bold uppercase tracking-widest mb-2">
            <span className="text-muted-foreground font-normal">DEGREE &amp; CREDENTIALS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground">
            Academic Background
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl text-sm sm:text-base">
            B.Tech CSE degree in progress alongside industry certifications from Cisco Networking Academy and TCS iON.
          </p>
        </motion.div>

        {/* Education Item */}
        <div className="relative mb-12">
          <div className="absolute left-7 top-0 bottom-0 w-px bg-border/60 hidden md:block" />
          <div className="space-y-8">
            {education.map((entry, i) => (
              <TimelineCard key={entry.degree} entry={entry} i={i} inView={inView} />
            ))}
          </div>
        </div>

        {/* Certifications header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="flex-1 h-px bg-border/60" />
          <span className="font-mono-tech text-xs font-bold tracking-widest uppercase text-muted-foreground flex items-center gap-2">
            <Award size={13} className="text-primary" />
            Verified Industry Certifications
          </span>
          <div className="flex-1 h-px bg-border/60" />
        </motion.div>

        {/* Certifications Items */}
        <div className="relative">
          <div className="absolute left-7 top-0 bottom-0 w-px bg-border/60 hidden md:block" />
          <div className="space-y-8">
            {certifications.map((entry, i) => (
              <TimelineCard key={entry.degree} entry={entry} i={education.length + i} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
