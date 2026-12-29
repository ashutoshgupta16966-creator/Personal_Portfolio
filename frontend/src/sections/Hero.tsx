import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useRef } from "react";

function WaveGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduce = useReducedMotion();
  const pointer = useRef({ x: 0.5, y: 0.5, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const readPrimary = () => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--primary")
        .trim();
      return raw ? raw.split(/\s+/).join(", ") : "245, 85%, 68%";
    };

    let primaryHsl = readPrimary();
    let isDark = document.documentElement.classList.contains("dark");

    const observer = new MutationObserver(() => {
      primaryHsl = readPrimary();
      isDark = document.documentElement.classList.contains("dark");
      if (reduce) draw(0);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const spacing = w < 640 ? 32 : 30;
      const cols = Math.ceil(w / spacing) + 2;
      const rows = Math.ceil(h / spacing) + 2;
      const time = t * 0.001;
      const px = pointer.current.x * w;
      const py = pointer.current.y * h;
      const baseAlpha = isDark ? 0.16 : 0.14;
      const boostAlpha = isDark ? 0.42 : 0.34;
      for (let iy = 0; iy < rows; iy++) {
        for (let ix = 0; ix < cols; ix++) {
          const baseX = ix * spacing;
          const baseY = iy * spacing;
          const dx = baseX - px;
          const dy = baseY - py;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const influence = !reduce && pointer.current.active ? Math.max(0, 1 - dist / 260) : 0;
          const wave = reduce
            ? 0
            : Math.sin(baseX * 0.018 + time * 1.1) * Math.cos(baseY * 0.018 + time * 0.85) * 2.8;
          const repel = influence * 9;
          const ox = (dx / (dist || 1)) * repel;
          const oy = (dy / (dist || 1)) * repel;
          const x = baseX + wave + ox;
          const y = baseY + wave * 0.6 + oy;
          const shimmer = reduce ? 0 : (Math.sin(time + ix * 0.3 + iy * 0.2) + 1) * 0.03;
          const alpha = baseAlpha + influence * boostAlpha + shimmer;
          const size = 1.15 + influence * 1.6;
          ctx.beginPath();
          ctx.fillStyle = `hsla(${primaryHsl}, ${alpha.toFixed(3)})`;
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (!reduce) {
        raf = requestAnimationFrame(draw);
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, active: true };
    };
    const onLeave = () => {
      pointer.current.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerleave", onLeave);
      raf = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center overflow-hidden pt-24 pb-10 md:py-24"
    >
      <div className="absolute inset-0 pointer-events-none">
        <WaveGrid />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />
      </div>
      <div className="absolute top-1/4 left-1/10 w-[420px] h-[420px] bg-primary/[0.08] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-[380px] h-[380px] bg-accent/[0.08] rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <motion.div
          className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-border/40 font-mono-tech text-xs"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground hidden sm:inline">CSE B.TECH &apos;29</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-[var(--gold-text)] border border-[var(--border-gold)] text-[11px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] pulse-indicator" />
              OPEN TO OPPORTUNITIES
            </span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-left">
            <motion.p
              className="font-mono-tech text-xs sm:text-sm text-muted-foreground tracking-[0.18em] uppercase mb-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              Ashutosh Gupta · Portfolio
            </motion.p>
            <motion.h1
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.04] mb-6 uppercase tracking-tight text-foreground text-balance"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              Build The{" "}
              <span className="text-[var(--gold-text)] dark:text-[var(--gold-hi)] drop-shadow-[0_0_24px_rgba(212,175,55,0.22)]">
                Future
              </span>
              <br />
              <span className="text-foreground">with</span>{" "}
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

            <motion.div
              className="flex flex-wrap gap-2.5 mb-9 font-mono-tech text-xs"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              {[
                { label: "3+ Deployed Projects", color: "text-[var(--gold-text)] border-[var(--border-gold)] bg-primary/[0.08]" },
                { label: "5+ Certifications", color: "text-foreground border-[var(--border-silver)] bg-secondary/80" },
                { label: "Python · SQL", color: "text-[var(--gold-text)] border-[var(--border-gold)] bg-primary/[0.06]" },
              ].map(({ label, color }) => (
                <span
                  key={label}
                  className={`px-3 py-1.5 rounded-lg border backdrop-blur-sm font-medium ${color}`}
                >
                  {label}
                </span>
              ))}
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-3.5 mb-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                data-testid="button-view-work"
                className="px-7 py-3.5 rounded-xl font-mono-tech font-bold text-xs uppercase tracking-wider metallic-btn hover:-translate-y-0.5 active:scale-[0.98]"
              >
                Explore Projects &rarr;
              </button>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                data-testid="button-get-in-touch"
                className="px-7 py-3.5 rounded-xl font-mono-tech font-bold text-xs uppercase tracking-wider metallic-btn-silver hover:-translate-y-0.5 active:scale-[0.98]"
              >
                Initiate Contact
              </button>
            </motion.div>

            <motion.div
              className="flex items-center gap-4 font-mono-tech text-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              <span className="text-muted-foreground tracking-wider text-[11px]">Connect:</span>
              {[
                { icon: Github, label: "GitHub", href: "https://github.com/ashutoshgupta16966-creator" },
                { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/ashutosh-gupta-910148381" },
                { icon: Mail, label: "Email", href: "mailto:ashutoshgupta16966@gmail.com" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  data-testid={`link-hero-${label.toLowerCase()}`}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all group"
                  aria-label={label}
                >
                  <span className="p-2 rounded-lg bg-secondary/50 border border-border/50 group-hover:border-primary/40 group-hover:bg-primary/10 transition-colors">
                    <Icon size={15} />
                  </span>
                  <span className="hidden sm:inline">{label}</span>
                </a>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              className="relative w-full max-w-md"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
            >
              <div className="relative rounded-3xl metallic-card p-4 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-px specular-top-rule pointer-events-none" />
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-background/50 border border-[var(--border-silver)]">
                  <img
                    src="/assets/hero-portrait.jpg"
                    alt="Ashutosh Gupta portrait in a dark blue shirt surrounded by glowing sky-blue, purple, and pink light ribbons"
                    className="w-full h-full object-cover object-top filter contrast-[1.04] hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-card/90 backdrop-blur-md border border-[var(--border-gold)]">
                    <div className="flex items-center justify-between text-xs font-mono-tech">
                      <span className="text-foreground font-bold flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[var(--gold)] pulse-indicator" />
                        AVAILABLE FOR ROLES
                      </span>
                      <span className="text-muted-foreground text-[10px]">MATHURA, IN</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-[var(--border-silver)] font-mono-tech text-center">
                  <div className="p-2 rounded-xl bg-[var(--elevated)] border border-[var(--border-silver)]">
                    <div className="text-[11px] text-muted-foreground">DEGREE</div>
                    <div className="text-xs font-bold text-foreground mt-0.5">B.Tech CSE</div>
                  </div>
                  <div className="p-2 rounded-xl bg-[var(--elevated)] border border-[var(--border-silver)]">
                    <div className="text-[11px] text-muted-foreground">PROJECTS</div>
                    <div className="text-xs font-bold text-[var(--gold-text)] mt-0.5">3+ Built</div>
                  </div>
                  <div className="p-2 rounded-xl bg-[var(--elevated)] border border-[var(--border-silver)]">
                    <div className="text-[11px] text-muted-foreground">DOMAIN</div>
                    <div className="text-xs font-bold text-foreground mt-0.5">AI &amp; Data</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="mt-14 pt-6 border-t border-border/30 flex items-center justify-end text-xs font-mono-tech text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <button
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-1.5 hover:text-foreground transition-colors group"
            aria-label="Scroll down"
          >
            <span>Scroll to profile</span>
            <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
