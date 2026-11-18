import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Sparkles, Terminal, Code2, Database } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center overflow-hidden pt-24 pb-16 md:py-32"
    >
      {/* Background ambient light orbs */}
      <div className="absolute top-1/4 left-1/10 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-[450px] h-[450px] bg-accent/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        {/* Top Technical Metadata Bar */}
        <motion.div
          className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-border/40 font-mono-tech text-xs"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <span className="text-primary font-bold">// 01 ARCHITECTURE</span>
            <span className="text-border">|</span>
            <span className="text-muted-foreground hidden sm:inline">CSE B.TECH '29</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-indicator" />
              OPEN TO OPPORTUNITIES
            </span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Big Statement & Intro */}
          <div className="lg:col-span-7 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 font-mono-tech text-xs text-muted-foreground uppercase tracking-widest mb-3"
            >
              <Terminal size={14} className="text-primary" />
              HI, I'M ASHUTOSH GUPTA
            </motion.div>

            <motion.h1
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.04] mb-6 uppercase tracking-tight text-foreground"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              Building{" "}
              <span className="text-primary drop-shadow-[0_0_24px_hsl(var(--primary)/0.35)]">
                Scalable
              </span>
              <br />
              <span className="text-foreground">Systems with</span>
              <br />
              <span className="gradient-text">Code &amp; Data.</span>
            </motion.h1>

            <motion.p
              className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl font-normal"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              B.Tech CSE Student at GL Bajaj Group of Institutions, Mathura | Python | Exploring AI/ML, Data Analytics &amp; Software Development.
            </motion.p>

            {/* Spec / Tag pills */}
            <motion.div
              className="flex flex-wrap gap-2.5 mb-9 font-mono-tech text-xs"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              {[
                { label: "3+ Deployed Projects", color: "text-primary border-primary/30 bg-primary/10" },
                { label: "5+ Certifications", color: "text-violet-400 border-violet-400/30 bg-violet-500/10" },
                { label: "Python · React · AI/ML", color: "text-emerald-400 border-emerald-400/30 bg-emerald-500/10" },
              ].map(({ label, color }) => (
                <span
                  key={label}
                  className={`px-3 py-1.5 rounded-lg border backdrop-blur-sm font-medium ${color}`}
                >
                  {label}
                </span>
              ))}
            </motion.div>

            {/* Call to action buttons */}
            <motion.div
              className="flex flex-wrap gap-3.5 mb-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                data-testid="button-view-work"
                className="px-7 py-3.5 bg-primary text-primary-foreground rounded-xl font-mono-tech font-bold text-xs uppercase tracking-wider hover:opacity-95 transition-all shadow-xl shadow-primary/25 hover:shadow-primary/45 hover:-translate-y-0.5 active:scale-95"
              >
                Explore Projects &rarr;
              </button>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                data-testid="button-get-in-touch"
                className="px-7 py-3.5 bg-card/70 backdrop-blur-md text-foreground rounded-xl font-mono-tech font-bold text-xs uppercase tracking-wider hover:bg-card transition-all border border-border/80 hover:border-primary/50 hover:-translate-y-0.5 active:scale-95"
              >
                Initiate Contact
              </button>
            </motion.div>

            {/* Comms links */}
            <motion.div
              className="flex items-center gap-4 font-mono-tech text-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              {[
                { icon: Github, label: "GitHub", href: "https://github.com/ashutoshgupta16966-creator" },
                { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/ashutosh-gupta-9a8b07347" },
                { icon: Mail, label: "Email", href: "mailto:ashutoshgupta16966@gmail.com" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`link-social-${label.toLowerCase()}`}
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all group"
                >
                  <span className="w-8 h-8 rounded-lg bg-card/80 border border-border/70 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/10 transition-all">
                    <Icon size={14} className="group-hover:text-primary transition-colors" />
                  </span>
                  <span className="hidden sm:inline">{label}</span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Hero Profile Frame Inspired by Video */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              className="relative w-full max-w-md"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
            >
              {/* Futuristic card frame */}
              <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-card/80 to-card/40 backdrop-blur-2xl p-4 shadow-2xl shadow-black/60 overflow-hidden">
                {/* Glow backlight behind profile */}
                <div className="absolute inset-0 bg-radial-gradient from-primary/15 via-transparent to-transparent pointer-events-none" />

                {/* Corner accent marks */}
                <span className="absolute top-3 left-3 text-[10px] font-mono-tech text-primary/70">┌─</span>
                <span className="absolute top-3 right-3 text-[10px] font-mono-tech text-primary/70">─┐</span>
                <span className="absolute bottom-3 left-3 text-[10px] font-mono-tech text-primary/70">└─</span>
                <span className="absolute bottom-3 right-3 text-[10px] font-mono-tech text-primary/70">─┘</span>

                {/* Profile Image with subtle lighting */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-background/50 border border-border/60">
                  <img
                    src="/assets/profile.jpeg"
                    alt="Ashutosh Gupta"
                    className="w-full h-full object-cover object-top filter contrast-[1.05] brightness-95 hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle gradient vignette at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />

                  {/* Floating spec pill on image */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-card/85 backdrop-blur-md border border-border/80">
                    <div className="flex items-center justify-between text-xs font-mono-tech">
                      <span className="text-foreground font-bold flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-indicator" />
                        AVAILABLE FOR ROLES
                      </span>
                      <span className="text-muted-foreground text-[10px]">MATHURA, IN</span>
                    </div>
                  </div>
                </div>

                {/* Bottom stats row */}
                <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-border/40 font-mono-tech text-center">
                  <div className="p-2 rounded-xl bg-secondary/40 border border-border/40">
                    <div className="text-xs text-muted-foreground">DEGREE</div>
                    <div className="text-xs font-bold text-foreground mt-0.5">B.Tech CSE</div>
                  </div>
                  <div className="p-2 rounded-xl bg-secondary/40 border border-border/40">
                    <div className="text-xs text-muted-foreground">PROJECTS</div>
                    <div className="text-xs font-bold text-primary mt-0.5">3+ Built</div>
                  </div>
                  <div className="p-2 rounded-xl bg-secondary/40 border border-border/40">
                    <div className="text-xs text-muted-foreground">DOMAIN</div>
                    <div className="text-xs font-bold text-emerald-400 mt-0.5">AI &amp; Data</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="mt-14 pt-6 border-t border-border/30 flex items-center justify-between text-xs font-mono-tech text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span className="flex items-center gap-2">
            <span className="text-primary">//</span> SCROLL TO DEBUG TIMELINE
          </span>
          <button
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-1.5 hover:text-foreground transition-colors group"
            aria-label="Scroll down"
          >
            <span>[0.1 TECH PROFILE]</span>
            <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
