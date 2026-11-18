import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { BarChart3, Globe, Wrench, Code2, Cpu, Terminal, ArrowUpRight, Sparkles, Layers } from "lucide-react";
import {
  SiPython,
  SiC,
  SiPandas,
  SiNumpy,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiGit,
  SiGithub,
  SiGooglecolab,
} from "react-icons/si";

const categories = [
  {
    id: "programming",
    label: "Programming & Core",
    icon: Code2,
    accent: "from-blue-500/15 to-indigo-500/5",
    border: "border-blue-400/25",
    iconColor: "text-blue-400",
    badgeBg: "bg-blue-500/10 text-blue-400",
    skills: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "C", icon: SiC, color: "#A8B9CC" },
    ],
  },
  {
    id: "data-analytics",
    label: "Data Analytics (Basics)",
    icon: BarChart3,
    accent: "from-emerald-500/15 to-teal-500/5",
    border: "border-emerald-400/25",
    iconColor: "text-emerald-400",
    badgeBg: "bg-emerald-500/10 text-emerald-400",
    skills: [
      { name: "Pandas", icon: SiPandas, color: "#150458" },
      { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
      { name: "Matplotlib", icon: BarChart3, color: "#11557C" },
    ],
  },
  {
    id: "web-basics",
    label: "Web Basics",
    icon: Globe,
    accent: "from-cyan-500/15 to-sky-500/5",
    border: "border-cyan-400/25",
    iconColor: "text-cyan-400",
    badgeBg: "bg-cyan-500/10 text-cyan-400",
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
    ],
  },
  {
    id: "dev-tools",
    label: "Dev Tools",
    icon: Wrench,
    accent: "from-orange-500/15 to-amber-500/5",
    border: "border-orange-400/25",
    iconColor: "text-orange-400",
    badgeBg: "bg-orange-500/10 text-orange-400",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#ffffff" },
      { name: "VS Code", icon: Code2, color: "#007ACC" },
      { name: "Google Colab", icon: SiGooglecolab, color: "#F9AB00" },
    ],
  },
];

// Flat skill bar data - EXACT 3 items preserved
const topSkills = [
  { name: "Git / GitHub", level: 80, color: "bg-orange-500" },
  { name: "Python", level: 70, color: "bg-blue-500" },
  { name: "HTML & CSS", level: 65, color: "bg-emerald-500" },
];

// Video's "CORE EXECUTION ROOT MAP" Cards
const rootMaps = [
  {
    rootId: "01 ROOT",
    title: "Frontend & Web Architecture",
    description: "Developing responsive, interactive web applications using React, Tailwind CSS, and modern JavaScript with micro-interactions and smooth performance.",
    tag: "UI / UX & SPAs",
    border: "border-blue-500/30",
    badge: "bg-blue-500/10 text-blue-400",
  },
  {
    rootId: "02 ROOT",
    title: "Data Analytics & Python Pipelines",
    description: "Automated data ingestion, cleansing, feature aggregation, exploratory analysis, and statistical visualization using Python, Pandas, and NumPy.",
    tag: "ETL & Analytics",
    border: "border-emerald-500/30",
    badge: "bg-emerald-500/10 text-emerald-400",
  },
  {
    rootId: "03 ROOT",
    title: "AI, Gemini Vision & Cloud Systems",
    description: "Integrating intelligent models, multimodal vision workflows (Gemini Vision), Node.js backend endpoints, and deployment on modern cloud platforms.",
    tag: "AI & Full-Stack",
    border: "border-violet-500/30",
    badge: "bg-violet-500/10 text-violet-400",
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeTab, setActiveTab] = useState("programming");

  const active = categories.find((c) => c.id === activeTab) ?? categories[0];

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header matching video // TECHNICAL SKILLS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 font-mono-tech text-xs text-primary font-bold uppercase tracking-widest mb-2">
            <span>// TECHNICAL SKILLS</span>
            <span className="text-border">/</span>
            <span className="text-muted-foreground font-normal">TOOLKIT &amp; CAPABILITIES</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground">
            Technologies I Work With
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl text-sm sm:text-base">
            Full-stack expertise across modern technologies, data pipelines, and developer tooling.
          </p>
        </motion.div>

        {/* Video Frame 00:05 - Flowing tech marquee/badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="p-4 sm:p-5 rounded-2xl border border-white/10 bg-card/50 backdrop-blur-md mb-12 overflow-hidden"
        >
          <div className="flex flex-wrap gap-2.5 items-center justify-center font-mono-tech text-xs">
            {[
              { name: "Python", icon: SiPython, color: "#3776AB" },
              { name: "React", icon: SiReact, color: "#61DAFB" },
              { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
              { name: "TypeScript", icon: Code2, color: "#3178C6" },
              { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
              { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
              { name: "Pandas", icon: SiPandas, color: "#150458" },
              { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
              { name: "HTML5 & CSS3", icon: SiHtml5, color: "#E34F26" },
              { name: "Git & GitHub", icon: SiGithub, color: "#ffffff" },
              { name: "Google Colab", icon: SiGooglecolab, color: "#F9AB00" },
              { name: "VS Code", icon: Code2, color: "#007ACC" },
            ].map(({ name, icon: TechIcon, color }) => (
              <span
                key={name}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-secondary/60 border border-border/80 text-foreground hover:border-primary/50 hover:bg-card transition-all cursor-default"
              >
                <TechIcon size={15} style={{ color }} />
                <span className="font-semibold text-xs">{name}</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* Video Frame 00:06: CORE EXECUTION ROOT MAP */}
        <div className="mb-16">
          <div className="flex items-center gap-2 font-mono-tech text-xs text-muted-foreground uppercase tracking-widest mb-6">
            <span className="text-primary font-bold">// CORE EXECUTION ROOT MAP</span>
            <span className="text-border">/</span>
            <span>DOMAIN FOCUS</span>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {rootMaps.map((item, i) => (
              <motion.div
                key={item.rootId}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.15 + i * 0.1 }}
                className={`rounded-2xl border ${item.border} bg-card/70 backdrop-blur-md p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-tech text-xs font-bold text-muted-foreground">
                    {item.rootId}
                  </span>
                  <span className={`px-2.5 py-1 rounded-md text-[11px] font-mono-tech font-bold ${item.badge}`}>
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-lg font-black text-foreground mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Proficiency Bars + Interactive Category Tabs */}
        <div className="grid lg:grid-cols-5 gap-8 mb-12">
          {/* Left: Core Proficiency bars */}
          <motion.div
            className="lg:col-span-2 space-y-5 rounded-2xl border border-white/10 bg-card/60 backdrop-blur-md p-6"
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="flex items-center justify-between mb-4 font-mono-tech">
              <div className="flex items-center gap-2">
                <Code2 size={16} className="text-primary" />
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Core Proficiency
                </span>
              </div>
              <span className="text-[11px] text-muted-foreground">METRICS</span>
            </div>

            {topSkills.map(({ name, level, color }, si) => (
              <div key={name}>
                <div className="flex items-center justify-between mb-1.5 font-mono-tech">
                  <span className="text-xs font-semibold text-foreground">{name}</span>
                  <span className="text-xs text-primary font-bold">{level}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary/80 overflow-hidden border border-border/40">
                  <motion.div
                    className={`h-full rounded-full ${color}`}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${level}%` } : {}}
                    transition={{ duration: 1.1, delay: 0.3 + si * 0.12, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right: Tabbed Skill Details */}
          <motion.div
            className="lg:col-span-3 rounded-2xl border border-white/10 bg-card/60 backdrop-blur-md p-6"
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Tab buttons */}
            <div className="flex flex-wrap gap-2 mb-6 font-mono-tech">
              {categories.map(({ id, label, icon: CatIcon, badgeBg }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                    activeTab === id
                      ? `${badgeBg} border-transparent shadow-sm`
                      : "bg-background border-border text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  <CatIcon size={12} />
                  {label}
                </button>
              ))}
            </div>

            {/* Active category skills */}
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={`rounded-xl border ${active.border} bg-gradient-to-br ${active.accent} p-5 min-h-[140px] flex items-center`}
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full font-mono-tech">
                {active.skills.map(({ name, icon: SkillIcon, color }) => (
                  <div
                    key={name}
                    data-testid={`skill-item-${name.toLowerCase().replace(/[\s/.]+/g, "-")}`}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl bg-background/80 border border-border/70 hover:border-primary/50 hover:bg-background transition-all cursor-default group"
                  >
                    <SkillIcon
                      size={24}
                      style={{ color }}
                      className="group-hover:scale-110 transition-transform duration-200"
                    />
                    <span className="text-[11px] font-semibold text-center leading-tight text-muted-foreground group-hover:text-foreground transition-colors">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Category overview cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map(({ id, label, icon: CatIcon, accent, border, iconColor, badgeBg, skills }, ci) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + ci * 0.08 }}
              data-testid={`card-skill-${id}`}
              className={`rounded-2xl border ${border} bg-gradient-to-br ${accent} bg-card/60 p-5 hover:-translate-y-1 transition-all duration-300 font-mono-tech`}
            >
              <div className="mb-4">
                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${badgeBg}`}>
                  <CatIcon size={12} className={iconColor} />
                  {label}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {skills.map(({ name, icon: SkillIcon, color }) => (
                  <div
                    key={name}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-background/80 border border-border/70 hover:border-primary/40 transition-all cursor-default group"
                  >
                    <SkillIcon size={18} style={{ color }} className="group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-[10px] font-medium text-center text-muted-foreground group-hover:text-foreground">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
