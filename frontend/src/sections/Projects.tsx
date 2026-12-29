import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { Github, ExternalLink, ArrowUpRight, X, ChevronLeft, ChevronRight, Gamepad2, BarChart3, Globe, Layers, HelpCircle, Stethoscope } from "lucide-react";

interface Project {
  id: string;
  categoryTag: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  tags: string[];
  accent: string;
  accentBorder: string;
  accentIcon: string;
  githubUrl: string;
  liveUrl?: string;
  status: string;
  icon: React.ElementType;
  features: string[];
  structure?: { path: string; desc: string }[];
}

const projects: Project[] = [
  {
    id: "campussync",
    categoryTag: "Workspace & AI",
    title: "CampusSync — Smart Student Workspace",
    tagline: "Semester Workspace & Student Collaboration Hub",
    description:
      "One workspace for your notes, hackathon squad, and resume matching — featuring AI summarizer, campus activity feed, and teammate matcher.",
    longDescription:
      "CampusSync is an all-in-one smart student workspace built for semester productivity and campus team formation. It brings class notes, hackathon squad assembly, AI-driven notes summarization, live campus activity feeds, and automated skill-to-resume matching into a unified dashboard.",
    tags: ["React", "JavaScript", "Tailwind CSS", "Node.js"],
    accent: "from-indigo-500/20 to-cyan-500/10",
    accentBorder: "border-indigo-400/25",
    accentIcon: "text-indigo-400",
    githubUrl: "https://github.com/ashutoshgupta16966-creator/Campus-Sync",
    liveUrl: "https://campus-sync-2d0n.onrender.com",
    status: "Full-Stack / Web Application",
    icon: Layers,
    features: [
      "Semester note-taking workspace & AI notes summarizer",
      "Hackathon squad finder & teammate skill matcher",
      "Real-time campus activity feed & announcement board",
      "Automated resume-to-opportunity skill alignment",
      "Responsive UI built with React, Tailwind CSS & Node.js",
    ],
    structure: [
      { path: "src/App.jsx", desc: "Main student workspace shell" },
      { path: "src/components/Feed.jsx", desc: "Campus activity & squad feed" },
      { path: "src/services/ai.js", desc: "Notes summarizer engine" },
      { path: "server/", desc: "Node.js backend API & collaboration handlers" },
    ],
  },
  {
    id: "rajachess",
    categoryTag: "Game Dev & Audio API",
    title: "RajaChess — Multiplayer Chess",
    tagline: "Framework-Free 2P, 3P & 4P Chess Engine",
    description:
      "A feature-packed, gamified web chess app supporting 2-Player, 3-Player, and 4-Player variants on a single board.",
    longDescription:
      "RajaChess is a framework-free browser chess game built with HTML5, CSS3, and JavaScript (ES6+). It features 2-player, 3-player, and 4-player chess variants on an adaptive board, powered by a custom Smart Multi-King AI engine across 3 difficulty levels with anti-loop resolution. Includes a \"Shahi Khazana\" virtual economy (localStorage) and real-time Web Audio API sound synthesis.",
    tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "Web Audio API", "Smart AI", "LocalStorage"],
    accent: "from-amber-500/20 to-yellow-500/10",
    accentBorder: "border-amber-400/25",
    accentIcon: "text-amber-400",
    githubUrl: "https://github.com/ashutoshgupta16966-creator/Multiplayer_Chess",
    liveUrl: "https://multiplayer-chess-nldn.onrender.com",
    status: "Game Dev / Web App",
    icon: Gamepad2,
    features: [
      "2P, 3P, 4P chess on a single adaptive board",
      "Smart Multi-King AI engine (Easy, Medium, Hard with anti-loop resolution)",
      "\"Shahi Khazana\" virtual economy (coins, trophies, streaks in localStorage)",
      "Pure JS Web Audio API sound synthesis — 0 external audio files",
      "Move history, turn indicators, and check/checkmate detection",
      "100% framework-free Vanilla JS architecture",
    ],
    structure: [
      { path: "index.html", desc: "Main entry point and adaptive board layout" },
      { path: "style.css", desc: "Custom theme & piece styling" },
      { path: "chess.js", desc: "Core game engine, move validation, AI logic" },
      { path: "economy.js", desc: "Shahi Khazana virtual economy module" },
      { path: "audio.js", desc: "Web Audio API sound generator" },
    ],
  },
  {
    id: "smart-bharat",
    categoryTag: "Civic Tech & Platform",
    title: "Smart Bharat — Civic Companion",
    tagline: "AI-Powered Civic Issue Tracker & Assistant",
    description:
      "A civic-tech web application featuring an AI Companion, real-time civic issue tracker, and document assistant.",
    longDescription:
      "Smart Bharat is a full-stack civic tech platform that empowers Indian citizens to resolve everyday issues with AI-assisted guidance. It combines an intelligent chatbot companion, a real-time civic issue tracker, and a smart document assistant to simplify government and civic processes.",
    tags: ["Node.js", "Express.js", "EJS", "JavaScript", "CSS3"],
    accent: "from-orange-500/20 to-red-500/10",
    accentBorder: "border-orange-400/25",
    accentIcon: "text-orange-400",
    githubUrl: "https://github.com/ashutoshgupta16966-creator/smart-bharat",
    liveUrl: "https://smart-bharat-q3xr.onrender.com",
    status: "Web Application",
    icon: Globe,
    features: [
      "AI-powered civic companion chatbot",
      "Real-time civic issue tracking and reporting",
      "Document assistant for common civic procedures",
      "Node.js + Express backend with EJS templating",
      "Clean, accessible citizen-first UI",
    ],
    structure: [
      { path: "server.js", desc: "Express server entry point" },
      { path: "views/", desc: "EJS templates for all pages" },
      { path: "public/", desc: "CSS, JS, and static assets" },
      { path: "routes/", desc: "API and page routing" },
    ],
  },
  {
    id: "quizfunnel",
    categoryTag: "Assessment & Real-Time",
    title: "QuizFunnel — Online Quiz Platform",
    tagline: "Anti-Cheat Assessment Platform for Assessments",
    description:
      "A browser-based MCQ quiz application with an anti-cheat test engine, tab-switch detection, and real-time webcam proctoring.",
    longDescription:
      "QuizFunnel is a full-stack online quiz platform engineered for fair and secure assessments. Built with vanilla JavaScript on the frontend and a lightweight Node.js backend, it features randomized question pools, instant scoring, and a responsive interface. It deploys a strict Test Mode that integrates real-time face-tracking via WebRTC and auto-submits on violations.",
    tags: ["HTML5", "CSS3", "JavaScript", "Node.js", "WebRTC"],
    accent: "from-violet-500/20 to-purple-500/10",
    accentBorder: "border-violet-400/25",
    accentIcon: "text-violet-400",
    githubUrl: "https://github.com/ashutoshgupta16966-creator/QuizFunnel",
    liveUrl: "https://quizfunnel.onrender.com",
    status: "Full-Stack Web App",
    icon: HelpCircle,
    features: [
      "Multiple-choice question engine with instant feedback",
      "Randomized question selection and score tracking",
      "Anti-cheat: Tab-switch detection & auto-submission",
      "Live webcam proctoring with face-tracking warnings",
      "Secure Admin Panel & student result dashboard",
    ],
    structure: [
      { path: "server.js", desc: "Node.js Express server" },
      { path: "public/index.html", desc: "Main quiz interface" },
      { path: "public/script.js", desc: "Quiz logic & anti-cheat engine" },
      { path: "public/style.css", desc: "Styles & responsive layout" },
      { path: "public/questions.json", desc: "Question bank data" },
    ],
  },
  {
    id: "medical-assistant",
    categoryTag: "Healthcare & AI",
    title: "AI-Powered Medical Assistant",
    tagline: "Prescription Analysis & Medicine Comparison Tool",
    description:
      "A full-stack healthcare web application designed to help users understand prescriptions using OCR, AI alternatives, and price comparison.",
    longDescription:
      "The AI-Powered Medical Assistant is a functional healthcare tool. It uses Optical Character Recognition (OCR) to parse prescription images, matches them against a local dataset of medicines, and leverages AI to suggest generic alternatives and compare market prices, including a store locator feature.",
    tags: ["Flask", "Python", "JavaScript", "Tesseract OCR", "Pandas"],
    accent: "from-rose-500/20 to-pink-500/10",
    accentBorder: "border-rose-400/25",
    accentIcon: "text-rose-400",
    githubUrl: "https://github.com/ashutoshgupta16966-creator/AI-Powered-Medical-Assistant",
    liveUrl: "https://ai-powered-medical-assistant-7ra9.onrender.com/",
    status: "AI & Healthcare Tool",
    icon: Stethoscope,
    features: [
      "Prescription image scanning using OCR (Tesseract)",
      "AI-based alternative medicine suggestions",
      "Medicine price comparison across brands",
      "Nearby medical store locator interface",
      "Clean Flask backend + responsive JS frontend",
    ],
    structure: [
      { path: "app.py", desc: "Main Flask application routing" },
      { path: "ocr.py", desc: "Tesseract OCR extraction logic" },
      { path: "ai_engine.py", desc: "AI alternatives and matching engine" },
      { path: "templates/", desc: "Frontend HTML/CSS/JS templates" },
    ],
  },
  {
    id: "eda-tool",
    categoryTag: "Data Analytics",
    title: "Exploratory Data Analysis Tool",
    tagline: "Retail Sales Analytics — Python & Pandas",
    description:
      "A structured EDA project analyzing retail sales data. Covers data cleaning, univariate/bivariate analysis, and trend visualization.",
    longDescription:
      "A comprehensive data analytics project built in Python that demonstrates a full exploratory data analysis workflow on retail sales data. The project covers data loading and inspection, missing value handling, univariate and bivariate analysis, and time-based trend visualizations.",
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter"],
    accent: "from-emerald-500/20 to-teal-500/10",
    accentBorder: "border-emerald-400/25",
    accentIcon: "text-emerald-400",
    githubUrl: "https://github.com/ashutoshgupta16966-creator/exploratory-data-analysis-tool",
    status: "Data Analytics Project",
    icon: BarChart3,
    features: [
      "Data loading, inspection, and quality assessment",
      "Missing value detection and data cleaning pipeline",
      "Univariate analysis: distributions and summary statistics",
      "Bivariate analysis: category vs. sales, correlations",
      "Time-based sales trend visualization with Matplotlib",
    ],
    structure: [
      { path: "eda_analysis.ipynb", desc: "Main Jupyter notebook" },
      { path: "data/retail_sales.csv", desc: "Raw dataset" },
      { path: "images/", desc: "Exported plot images" },
    ],
  },
];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const Icon = project.icon;
  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <motion.div
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 bg-card shadow-2xl"
        initial={{ scale: 0.94, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 24 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`p-7 rounded-t-3xl bg-gradient-to-br ${project.accent} border-b border-border/40 relative overflow-hidden`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-background/70 border border-border/80 flex items-center justify-center text-muted-foreground hover:text-foreground transition-all z-10"
            aria-label="Close modal"
          >
            <X size={15} />
          </button>
          <div className="flex items-center gap-4 relative">
            <div className="w-14 h-14 rounded-2xl bg-background/70 border border-border/60 flex items-center justify-center shrink-0">
              <Icon size={24} className={project.accentIcon} />
            </div>
            <div>
              <p className="font-mono-tech text-[10px] text-muted-foreground mb-1 uppercase tracking-wider">{project.categoryTag}</p>
              <h3 className="text-xl font-black text-foreground">{project.title}</h3>
              <p className="text-sm text-muted-foreground">{project.tagline}</p>
            </div>
          </div>
        </div>

        <div className="p-7 space-y-6">
          <div>
            <h4 className="font-mono-tech font-bold mb-2 text-foreground text-xs uppercase tracking-wider">Overview</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{project.longDescription}</p>
          </div>
          <div>
            <h4 className="font-mono-tech font-bold mb-3 text-foreground text-xs uppercase tracking-wider">Key Features</h4>
            <ul className="space-y-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${project.accentIcon.replace("text-", "bg-")}`} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          {project.structure && (
            <div>
              <h4 className="font-mono-tech font-bold mb-3 text-foreground text-xs uppercase tracking-wider">Project Structure</h4>
              <div className="rounded-xl border border-border bg-secondary/30 overflow-hidden font-mono-tech text-xs">
                {project.structure.map(({ path, desc }, i) => (
                  <div key={path} className={`flex items-start gap-4 px-4 py-2.5 ${i !== 0 ? "border-t border-border/70" : ""}`}>
                    <span className="text-primary shrink-0 min-w-[180px]">{path}</span>
                    <span className="text-muted-foreground">{desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div>
            <h4 className="font-mono-tech font-bold mb-2 text-foreground text-xs uppercase tracking-wider">Tech Stack</h4>
            <div className="flex flex-wrap gap-2 font-mono-tech">
              {project.tags.map((tag) => (
                <span key={tag} className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border/80">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-mono-tech font-bold hover:opacity-90 transition-opacity">
              <Github size={14} /> Source Code <ExternalLink size={11} />
            </a>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono-tech font-bold hover:bg-emerald-500/20 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-indicator" /> Live Demo <ExternalLink size={11} />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: "some" });
  const reduce = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState<Project | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const dragDist = useRef(0);

  const count = projects.length;

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(((index % count) + count) % count);
    },
    [count]
  );

  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (selected) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow direct clicks on links/buttons inside cards without hijacking drag
    if ((e.target as HTMLElement).closest("a, button")) return;
    if (e.button > 0) return;
    dragStartX.current = e.clientX;
    dragDist.current = 0;
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: PointerEvent) => {
      if (dragStartX.current === null) return;
      const dx = e.clientX - dragStartX.current;
      dragDist.current = Math.max(dragDist.current, Math.abs(dx));
      setDragOffset(Math.max(-140, Math.min(140, dx)));
    };
    const onUp = (e: PointerEvent) => {
      if (dragStartX.current !== null) {
        const dx = e.clientX - dragStartX.current;
        if (dx > 50) prev();
        else if (dx < -50) next();
      }
      dragStartX.current = null;
      setDragOffset(0);
      setIsDragging(false);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [isDragging, prev, next]);

  // Signed shortest offset from active index for circular coverflow
  const getOffset = (i: number) => {
    let diff = i - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 relative"
      style={{ overflowX: "clip" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={reduce ? false : { y: 16 }}
          animate={inView ? { y: 0 } : undefined}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8 sm:mb-12"
        >
          <div>
            <p className="font-mono-tech text-xs text-muted-foreground uppercase tracking-[0.22em] mb-3">
              Selected builds
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground text-balance">
              Things I&apos;ve Built
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl text-sm sm:text-base leading-relaxed">
              Swipe, drag, or use arrow keys to browse all {count} shipped projects and open full specs.
            </p>
          </div>

          <div className="flex items-center gap-2.5 font-mono-tech shrink-0">
            <span className="text-xs text-muted-foreground tabular-nums mr-1">
              <span className="text-primary font-bold">{String(activeIndex + 1).padStart(2, "0")}</span>
              <span className="mx-1.5 text-border">/</span>
              <span>{String(count).padStart(2, "0")}</span>
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous project"
              className="w-10 h-10 rounded-full border border-border/80 bg-card/80 backdrop-blur-md text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors inline-flex items-center justify-center"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next project"
              className="w-10 h-10 rounded-full border border-border/80 bg-card/80 backdrop-blur-md text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors inline-flex items-center justify-center"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* 3D Depth Coverflow Stage */}
        <div
          tabIndex={0}
          onKeyDown={handleStageKeyDown}
          onPointerDown={handlePointerDown}
          role="region"
          aria-roledescription="carousel"
          aria-label="Projects coverflow slider"
          className="relative mx-auto w-full min-h-[410px] sm:min-h-[440px] flex items-center justify-center select-none rounded-3xl focus-visible:outline-2 focus-visible:outline-primary"
          style={{
            perspective: "1300px",
            touchAction: "pan-y",
            cursor: isDragging ? "grabbing" : "grab",
          }}
        >
          {projects.map((project, i) => {
            const Icon = project.icon;
            const offset = getOffset(i);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = absOffset <= 2;

            // Responsive GPU-only transform values (no layout thrashing)
            const xBase = offset * 62; // percentage shift
            const dragPct = isDragging ? (dragOffset / 420) * 18 : 0;
            const translateZ = -absOffset * 130;
            const rotateY = reduce ? 0 : offset * -20;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.86 : 0.72;
            const opacity = !isVisible ? 0 : isCenter ? 1 : absOffset === 1 ? 0.62 : 0.25;
            const zIndex = 30 - absOffset * 10;

            return (
              <article
                key={project.id}
                onClick={() => {
                  if (dragDist.current > 8) return;
                  if (!isCenter) goTo(i);
                }}
                aria-hidden={!isVisible}
                data-testid={`card-project-${project.id}`}
                className={`group project-card absolute w-[min(92vw,540px)] rounded-3xl border bg-card/90 backdrop-blur-xl overflow-hidden flex flex-col justify-between ${
                  isCenter
                    ? "border-primary/40 shadow-2xl shadow-black/25 dark:shadow-black/65"
                    : "border-border/70 shadow-xl shadow-black/15 dark:shadow-black/45"
                } ${!isVisible ? "pointer-events-none" : ""}`}
                style={{
                  minHeight: "360px",
                  transform: `translate3d(${xBase + dragPct}%, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  transition: isDragging
                    ? "none"
                    : reduce
                      ? "opacity 200ms ease"
                      : "transform 580ms cubic-bezier(0.16, 1, 0.3, 1), opacity 420ms ease, border-color 300ms ease",
                  willChange: "transform, opacity",
                }}
              >
                {/* Theme-matched subtle tint */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-45 pointer-events-none`} />
                <div className="project-card-shimmer absolute inset-0 rounded-3xl pointer-events-none" />

                <div className="relative p-5 sm:p-8 flex flex-col flex-1 justify-between gap-5 sm:gap-6">
                  <div>
                    {/* Top metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-border/60 font-mono-tech text-xs">
                      <span className="text-muted-foreground">{project.categoryTag}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary/90 border border-border/80 text-[10px] font-bold text-muted-foreground">
                        {project.status}
                      </span>
                    </div>

                    {/* Title block */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-2xl border border-border/70 bg-background/80 flex items-center justify-center shrink-0">
                        <Icon size={21} className={project.accentIcon} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xl sm:text-2xl font-black leading-tight text-foreground text-balance">
                          {project.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1 font-mono-tech">
                          {project.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Tech stack tags */}
                    <div className="flex flex-wrap gap-1.5 font-mono-tech">
                      {project.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-1 rounded-md bg-background/80 border border-border/80 text-foreground/90"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 5 && (
                        <span className="text-xs px-2.5 py-1 rounded-md bg-background/80 border border-border/80 text-muted-foreground">
                          +{project.tags.length - 5}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Footer: Always preserve Git Code & Live Demo links */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border/60 font-mono-tech text-xs">
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isCenter ? 0 : -1}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline"
                      >
                        <Github size={14} />
                        Git Code
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isCenter ? 0 : -1}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-indicator" />
                          Live Demo
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      tabIndex={isCenter ? 0 : -1}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelected(project);
                      }}
                      className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors font-semibold"
                    >
                      Specs
                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dot Indicators */}
        <div className="mt-8 flex items-center justify-center gap-2" role="tablist" aria-label="Choose project">
          {projects.map((p, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show ${p.title}`}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                  active ? "w-7 bg-primary" : "w-2 bg-border hover:bg-muted-foreground/60"
                }`}
              />
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
