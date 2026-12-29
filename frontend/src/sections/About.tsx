import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Coffee, Globe, Rocket } from "lucide-react";

const highlights = [
  { icon: Code2, label: "B.Tech CSE", sub: "Computer Science & Engg." },
  { icon: Rocket, label: "3+ Projects", sub: "Built & Deployed" },
  { icon: Globe, label: "Mathura, India", sub: "Based in" },
  { icon: Coffee, label: "Open to", sub: "Opportunities" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: "some" });

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ y: 16 }}
          animate={inView ? { y: 0 } : undefined}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 font-mono-tech text-xs text-primary font-bold uppercase tracking-widest mb-2">
            <span className="text-muted-foreground font-normal">ABOUT DEVELOPER</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground">
            The Story Behind the Code
          </h2>
        </motion.div>

        {/* Video-inspired Card Frame */}
        <motion.div
          initial={{ y: 20 }}
          animate={inView ? { y: 0 } : undefined}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="rounded-3xl metallic-card p-6 sm:p-8 md:p-10 relative overflow-hidden mb-8"
        >
          {/* Subtle top specular brushed gold/silver hairline */}
          <div className="absolute top-0 left-0 right-0 h-px specular-top-rule" />

          <div className="grid lg:grid-cols-12 gap-8 md:gap-10 items-center">
            {/* Left: Framed Photo Card (Frame 00:03 style) */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="relative w-full max-w-[280px] rounded-2xl p-2.5 bg-secondary/50 border border-border/80 shadow-xl overflow-hidden group">
                <div className="relative aspect-square rounded-xl overflow-hidden bg-background/50">
                  <img
                    src="/assets/story-portrait.jpg"
                    alt="Ashutosh Gupta portrait in a light blue formal shirt, maroon tie, and GL Bajaj lanyard against a dark tech background"
                    className="w-full h-full object-cover object-top filter contrast-[1.05] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60" />
                </div>

                <div className="mt-3 flex items-center justify-center gap-2 py-1.5 px-3 rounded-xl bg-background/85 border border-[var(--border-gold)] font-mono-tech text-xs text-[var(--gold-text)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--gold)] pulse-indicator" />
                  <span className="font-bold tracking-wider text-[11px]">OPEN TO OPPORTUNITIES</span>
                </div>
              </div>
            </div>

            {/* Right: Technical Bio */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-foreground mb-4">
                  Hello, I'm <span className="gradient-text">Ashutosh Gupta</span>
                </h3>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
                  I am a B.Tech Computer Science and Engineering student at GL Bajaj Group of Institutions, Mathura. Passionate about exploring Python, Data Analytics, and Intelligent Systems, I love turning raw data into clear, actionable insights.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  I focus on building analytical pipelines, data visualizations, and deploying functional web applications. From cleaning messy datasets to crafting dashboards that surface real patterns, I enjoy every step of the data journey.
                </p>
              </div>

              <div className="pt-3 border-t border-border/40 flex items-center justify-between">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  data-testid="link-about-contact"
                  className="font-mono-tech text-xs font-bold text-[var(--gold-text)] hover:underline transition-colors inline-flex items-center gap-1.5"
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
              initial={{ y: 16 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ duration: 0.45, delay: 0.18 + i * 0.06 }}
              data-testid={`card-highlight-${i}`}
              className="relative overflow-hidden rounded-2xl metallic-card p-5 hover:-translate-y-1 transition-transform duration-300 group"
            >
              <div className="metallic-sheen" />
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-[var(--border-gold)] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <Icon size={18} className="text-[var(--gold-text)]" />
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
