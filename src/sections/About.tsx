import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Coffee, Globe, Rocket, Terminal, Cpu, Database, Layers } from "lucide-react";

const highlights = [
  { icon: Code2, label: "B.Tech CSE", sub: "Computer Science & Engg." },
  { icon: Rocket, label: "3+ Projects", sub: "Built & Deployed" },
  { icon: Globe, label: "Mathura, India", sub: "Based in" },
  { icon: Coffee, label: "Open to", sub: "Opportunities" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header with Video's // 0.1 TECH PROFILE tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 font-mono-tech text-xs text-primary font-bold uppercase tracking-widest mb-2">
            <span>// 0.1 TECH PROFILE</span>
            <span className="text-border">/</span>
            <span className="text-muted-foreground font-normal">ABOUT DEVELOPER</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground">
            The Story Behind the Code
          </h2>
        </motion.div>

        {/* Video-inspired Card Frame */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="rounded-3xl border border-white/10 bg-card/70 backdrop-blur-xl p-6 sm:p-8 md:p-10 shadow-2xl shadow-black/50 relative overflow-hidden mb-8"
        >
          {/* Subtle top accent gradient line */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-emerald-400 opacity-70" />

          <div className="grid lg:grid-cols-12 gap-8 md:gap-10 items-center">
            {/* Left: Framed Photo Card (Frame 00:03 style) */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="relative w-full max-w-[280px] rounded-2xl p-2.5 bg-secondary/50 border border-border/80 shadow-xl overflow-hidden group">
                <div className="relative aspect-square rounded-xl overflow-hidden bg-background/50">
                  <img
                    src="/assets/profile.jpeg"
                    alt="Ashutosh Gupta"
                    className="w-full h-full object-cover object-top filter contrast-[1.05] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60" />
                </div>

                <div className="mt-3 flex items-center justify-center gap-2 py-1.5 px-3 rounded-xl bg-background/80 border border-border font-mono-tech text-xs text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-indicator" />
                  <span className="font-bold tracking-wider text-[11px]">OPEN TO OPPORTUNITIES</span>
                </div>
              </div>
            </div>

            {/* Right: Technical Bio & Pillars */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div>
                <div className="font-mono-tech text-xs text-muted-foreground uppercase tracking-widest mb-1">
                  // VERIFIED IDENTITY
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-foreground mb-4">
                  Hello, I'm <span className="gradient-text">Ashutosh Gupta</span>
                </h3>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
                  I am a B.Tech Computer Science and Engineering student at GL Bajaj Group of Institutions, Mathura. Passionate about exploring Python, Data Analytics, and Intelligent Systems, I love turning raw data into clear, actionable insights.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  I focus on building analytical pipelines, data visualizations, and deploying functional web applications. From cleaning messy datasets to crafting dashboards that surface real patterns, I enjoy every step of the data journey.
                </p>

                {/* Video-style Capability Pills */}
                <div className="grid sm:grid-cols-3 gap-3 mb-6 font-mono-tech text-xs">
                  <div className="p-3.5 rounded-xl border border-primary/20 bg-primary/5 hover:border-primary/40 transition-colors">
                    <div className="flex items-center gap-2 text-primary font-bold mb-1">
                      <Layers size={14} />
                      Full-Stack
                    </div>
                    <div className="text-[11px] text-muted-foreground">React, Node.js &amp; Modern Web</div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-violet-400/20 bg-violet-500/5 hover:border-violet-400/40 transition-colors">
                    <div className="flex items-center gap-2 text-violet-400 font-bold mb-1">
                      <Database size={14} />
                      Data Analytics
                    </div>
                    <div className="text-[11px] text-muted-foreground">Python, Pandas &amp; Pipelines</div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-emerald-400/20 bg-emerald-500/5 hover:border-emerald-400/40 transition-colors">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold mb-1">
                      <Cpu size={14} />
                      Intelligent AI
                    </div>
                    <div className="text-[11px] text-muted-foreground">Gemini API &amp; Smart Agents</div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-border/40 flex items-center justify-between">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  data-testid="link-about-contact"
                  className="font-mono-tech text-xs font-bold text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>LET'S WORK TOGETHER</span>
                  <span>&rarr;</span>
                </a>

                <span className="font-mono-tech text-xs text-muted-foreground">
                  STATUS: 2025-2029
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 4 Technical Highlight Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {highlights.map(({ icon: Icon, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.08 }}
              data-testid={`card-highlight-${i}`}
              className="rounded-2xl border border-border/70 bg-card/60 backdrop-blur-md p-5 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-primary/15 transition-all">
                <Icon size={18} className="text-primary" />
              </div>
              <div className="text-lg font-black text-foreground mb-0.5">{label}</div>
              <div className="text-xs font-mono-tech text-muted-foreground">{sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
