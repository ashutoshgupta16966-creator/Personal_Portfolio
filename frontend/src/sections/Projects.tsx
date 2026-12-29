import { motion, AnimatePresence, useReducedMotion, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Gamepad2,
  BarChart3,
  Globe,
  Layers,
  HelpCircle,
  Stethoscope,
} from "lucide-react";

interface Project {
  id: string;
  categoryTag: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  tags: string[];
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
    githubUrl: "https://github.com/ashutoshgupta16966-creator/Smart_Bharat---Civic-Companion",
    liveUrl: "https://smart-bharat-civic-companion-1.onrender.com/",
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
    githubUrl: "https://github.com/ashutoshgupta16966-creator/QuizFunnel",
    liveUrl: "https://quiz-funnel-6xzg.onrender.com",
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
    githubUrl: "https://github.com/ashutoshgupta16966-creator/Medical_Assistant",
    liveUrl: "https://medical-assistant-lfky.onrender.com",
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
    githubUrl: "https://github.com/ashutoshgupta16966-creator/Exploratory_Data_Analysis",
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

interface RingDims {
  cardW: number;
  cardH: number;
  radiusX: number;
  radiusZ: number;
  stageH: number;
}

function getRingDims(width: number): RingDims {
  if (width < 430) {
    return { cardW: 306, cardH: 376, radiusX: 165, radiusZ: 155, stageH: 416 };
  }
  if (width < 640) {
    return { cardW: 344, cardH: 376, radiusX: 225, radiusZ: 185, stageH: 418 };
  }
  if (width < 1024) {
    return { cardW: 396, cardH: 374, radiusX: 315, radiusZ: 225, stageH: 422 };
  }
  return { cardW: 432, cardH: 378, radiusX: 410, radiusZ: 275, stageH: 428 };
}

function ProjectModal({
  project,
  index,
  onClose,
}: {
  project: Project;
  index: number;
  onClose: () => void;
}) {
  const Icon = project.icon;
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
      <motion.div
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl metallic-card-active"
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 16 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-7 border-b border-[var(--border-silver)] relative">
          <div className="absolute top-0 inset-x-0 h-px specular-top-rule pointer-events-none" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full metallic-btn-silver inline-flex items-center justify-center"
            aria-label="Close modal"
          >
            <X size={15} />
          </button>

          <div className="flex items-start gap-4 pr-10">
            <div className="w-13 h-13 rounded-2xl bg-[var(--elevated)] border border-[var(--border-gold)] flex items-center justify-center shrink-0">
              <Icon size={23} className="text-[var(--gold-text)]" />
            </div>
            <div className="min-w-0">
              <p className="font-mono-tech text-[11px] text-[var(--gold-text)] font-bold uppercase tracking-wider mb-1 tabular-nums">
                Project {String(index + 1).padStart(2, "0")} — {project.categoryTag}
              </p>
              <h3 id="project-modal-title" className="text-xl font-black text-foreground text-balance">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-0.5">{project.tagline}</p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-7 space-y-6">
          <div>
            <h4 className="font-mono-tech font-bold mb-2 text-foreground text-xs uppercase tracking-wider">
              Overview
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{project.longDescription}</p>
          </div>

          <div>
            <h4 className="font-mono-tech font-bold mb-3 text-foreground text-xs uppercase tracking-wider">
              Key Features
            </h4>
            <ul className="space-y-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0 bg-[var(--gold)]" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {project.structure && (
            <div>
              <h4 className="font-mono-tech font-bold mb-3 text-foreground text-xs uppercase tracking-wider">
                Project Structure
              </h4>
              <div className="rounded-xl border border-[var(--border-silver)] bg-[var(--elevated)] overflow-hidden font-mono-tech text-xs">
                {project.structure.map(({ path, desc }, i) => (
                  <div
                    key={path}
                    className={`flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 px-4 py-2.5 ${
                      i !== 0 ? "border-t border-[var(--border-silver)]" : ""
                    }`}
                  >
                    <span className="text-[var(--gold-text)] font-semibold shrink-0 sm:min-w-[180px]">{path}</span>
                    <span className="text-muted-foreground">{desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h4 className="font-mono-tech font-bold mb-2 text-foreground text-xs uppercase tracking-wider">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2 font-mono-tech">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-md bg-[var(--elevated)] text-foreground border border-[var(--border-silver)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2 border-t border-[var(--border-silver)]">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono-tech font-bold metallic-btn-silver"
            >
              <Github size={14} /> Git Code <ExternalLink size={11} />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono-tech font-bold metallic-btn"
              >
                Live Demo <ExternalLink size={11} />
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

  const [rotation, setRotation] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isSnapping, setIsSnapping] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [dims, setDims] = useState<RingDims>(() =>
    typeof window !== "undefined" ? getRingDims(window.innerWidth) : getRingDims(1280)
  );

  const dragStartRef = useRef<{ x: number; rot: number } | null>(null);
  const dragDistRef = useRef(0);
  const velRef = useRef(0);
  const lastXRef = useRef(0);
  const snapTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const count = projects.length;
  const step = 360 / count;

  useEffect(() => {
    const update = () => setDims(getRingDims(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const triggerSnapTransition = useCallback(() => {
    setIsSnapping(true);
    if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
    snapTimerRef.current = window.setTimeout(() => setIsSnapping(false), 680);
  }, []);

  useEffect(() => {
    return () => {
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
    };
  }, []);

  // Continuous smooth 3D horizontal ring auto-rotation (matching Certificates feel)
  useEffect(() => {
    if (reduce || paused || isHovered || isDragging || isSnapping || selectedIndex !== null) return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      setRotation((r) => r - dt * 0.0095);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [reduce, paused, isHovered, isDragging, isSnapping, selectedIndex]);

  const stepBy = useCallback(
    (dir: number) => {
      triggerSnapTransition();
      setRotation((r) => {
        const currentIndex = Math.round(-r / step);
        return -(currentIndex + dir) * step;
      });
    },
    [step, triggerSnapTransition]
  );

  const focusIndex = useCallback(
    (targetIdx: number) => {
      triggerSnapTransition();
      setRotation((r) => {
        const target = -targetIdx * step;
        const delta = ((((target - r) % 360) + 540) % 360) - 180;
        return r + delta;
      });
    },
    [step, triggerSnapTransition]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (selectedIndex !== null || e.button > 0) return;
    // Leave links and buttons free to click directly
    if ((e.target as HTMLElement).closest("a, button")) return;
    if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
    setIsSnapping(false);
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, rot: rotation };
    dragDistRef.current = 0;
    lastXRef.current = e.clientX;
    velRef.current = 0;
  };

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: PointerEvent) => {
      if (!dragStartRef.current) return;
      const dx = e.clientX - dragStartRef.current.x;
      dragDistRef.current = Math.max(dragDistRef.current, Math.abs(dx));
      velRef.current = e.clientX - lastXRef.current;
      lastXRef.current = e.clientX;
      setRotation(dragStartRef.current.rot + dx * 0.3);
    };
    const onUp = () => {
      setIsDragging(false);
      if (dragDistRef.current > 6) {
        triggerSnapTransition();
        setRotation((r) => {
          const next = r + velRef.current * 2;
          return Math.round(next / step) * step;
        });
      }
      dragStartRef.current = null;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [isDragging, step, triggerSnapTransition]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIndex]);

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (selectedIndex !== null) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    }
  };

  const normalized = ((-rotation % 360) + 360) % 360;
  const frontIndex = Math.round(normalized / step) % count;

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-20 md:py-24 relative"
      style={{ overflowX: "clip" }}
      aria-label="Projects showcase"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={reduce ? false : { y: 16 }}
          animate={inView ? { y: 0 } : undefined}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
          <p className="font-mono-tech text-xs text-muted-foreground uppercase tracking-[0.22em] mb-2.5">
            Selected builds
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground text-balance">
            Things I&apos;ve <span className="gradient-text">Built</span>
          </h2>
          <p className="mt-3 text-muted-foreground text-sm sm:text-base leading-relaxed text-balance">
            A continuously orbiting showcase of all {count} real builds. Hover to pause, drag to inspect, or open live demos and source code.
          </p>
        </motion.div>

        {/* Continuous 3D Horizontal Circular Ring Stage */}
        <div
          tabIndex={0}
          onKeyDown={handleStageKeyDown}
          onPointerDown={handlePointerDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="3D rotating projects ring"
          className="relative mx-auto w-full select-none rounded-3xl focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
          style={{
            height: `${dims.stageH}px`,
            perspective: "1450px",
            perspectiveOrigin: "50% 48%",
            cursor: isDragging ? "grabbing" : "grab",
            touchAction: "pan-y",
          }}
        >
          {/* Subtle brushed-gold orbital ring guide */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--border-gold)] opacity-45 pointer-events-none"
            style={{ width: `${Math.min(dims.radiusX * 2.25, 920)}px`, height: `${dims.cardH * 0.36}px` }}
            aria-hidden="true"
          />
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[54%] h-[56%] rounded-full bg-primary/[0.07] blur-[100px] pointer-events-none"
            aria-hidden="true"
          />

          <div className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
            {projects.map((project, i) => {
              const Icon = project.icon;
              const angleDeg = i * step;
              const relDeg = ((((angleDeg + rotation) % 360) + 540) % 360) - 180; // -180..180
              const rad = (relDeg * Math.PI) / 180;
              const sinA = Math.sin(rad);
              const cosA = Math.cos(rad);
              const depth = (cosA + 1) / 2; // 0 = rear, 1 = front

              const x = sinA * dims.radiusX;
              const z = (cosA - 1) * dims.radiusZ;
              // Cap tiltY so project typography stays forward-facing and never mirrors backwards
              const tiltY = reduce ? 0 : Math.max(-40, Math.min(40, sinA * -38));
              const scale = 0.68 + depth * 0.32;
              const opacity = 0.16 + depth * 0.84;
              const zIndex = Math.round(depth * 100);
              const isFront = Math.abs(relDeg) < step / 2;

              return (
                <article
                  key={project.id}
                  onClick={() => {
                    if (dragDistRef.current > 6) return;
                    if (!isFront) focusIndex(i);
                  }}
                  data-testid={`card-project-${project.id}`}
                  aria-hidden={depth < 0.25}
                  className={`group absolute rounded-3xl overflow-hidden flex flex-col justify-between ${
                    isFront ? "metallic-card-active" : "metallic-card"
                  }`}
                  style={{
                    width: `${dims.cardW}px`,
                    height: `${dims.cardH}px`,
                    transform: `translate3d(${x.toFixed(1)}px, 0, ${z.toFixed(1)}px) rotateY(${tiltY.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
                    opacity: Number(opacity.toFixed(3)),
                    zIndex,
                    transition: isSnapping
                      ? "transform 680ms cubic-bezier(0.16, 1, 0.3, 1), opacity 480ms ease, box-shadow 300ms ease"
                      : "box-shadow 300ms ease",
                    willChange: "transform, opacity",
                  }}
                >
                  {/* Specular top rim & hover sheen */}
                  <div className="absolute top-0 inset-x-0 h-px specular-top-rule pointer-events-none" />
                  <div className="metallic-sheen" />

                  <div className="relative p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                    <div className="space-y-3.5">
                      {/* Header bar: metallic index + category + status */}
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-silver)] font-mono-tech text-[11px]">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-bold text-[var(--gold-text)] tabular-nums shrink-0">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="text-border" aria-hidden="true">/</span>
                          <span className="text-muted-foreground truncate">{project.categoryTag}</span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-[var(--elevated)] border border-[var(--border-silver)] text-[10px] font-medium text-muted-foreground shrink-0 max-w-[140px] truncate">
                          {project.status}
                        </span>
                      </div>

                      {/* Icon plate + title block */}
                      <div className="flex items-start gap-3.5">
                        <div className="w-11 h-11 rounded-2xl border border-[var(--border-gold)] bg-[var(--elevated)] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                          <Icon size={20} className="text-[var(--gold-text)]" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-lg sm:text-[19px] font-black leading-tight text-foreground text-balance line-clamp-2">
                            {project.title}
                          </h3>
                          <p className="text-[11px] text-muted-foreground mt-1 font-mono-tech truncate">
                            {project.tagline}
                          </p>
                        </div>
                      </div>

                      {/* Concise description */}
                      <p className="text-[13px] sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {project.description}
                      </p>

                      {/* Refined metallic tech tags */}
                      <div className="flex flex-wrap gap-1.5 font-mono-tech">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] px-2.5 py-0.5 rounded-md bg-[var(--elevated)] border border-[var(--border-silver)] text-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 4 && (
                          <span className="text-[11px] px-2 py-0.5 rounded-md bg-[var(--elevated)] border border-[var(--border-silver)] text-muted-foreground tabular-nums">
                            +{project.tags.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Footer: Git Code + Live Demo + Specs */}
                    <div className="flex items-center justify-between gap-2 pt-3.5 border-t border-[var(--border-silver)] font-mono-tech text-[11px]">
                      <div className="flex items-center gap-2 min-w-0">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isFront ? 0 : -1}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full font-bold metallic-btn-silver whitespace-nowrap"
                        >
                          <Github size={13} />
                          Git Code
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isFront ? 0 : -1}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full font-bold metallic-btn whitespace-nowrap"
                          >
                            Live Demo
                            <ExternalLink size={11} />
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        tabIndex={isFront ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedIndex(i);
                        }}
                        className="inline-flex items-center gap-1 text-[var(--gold-text)] hover:underline font-semibold whitespace-nowrap shrink-0"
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
        </div>

        {/* Active Metadata + Orbit Controls (matching Certified ring) */}
        <div className="mt-5 flex flex-col items-center gap-4">
          <div className="text-center max-w-lg px-2">
            <p className="font-mono-tech text-xs text-muted-foreground tabular-nums mb-1">
              <span className="text-[var(--gold-text)] font-bold">{String(frontIndex + 1).padStart(2, "0")}</span>
              <span className="mx-1.5 text-border">/</span>
              <span>{String(count).padStart(2, "0")}</span>
              <span className="mx-2 text-border">|</span>
              <span>{projects[frontIndex].categoryTag}</span>
            </p>
            <h3 className="text-base sm:text-lg font-bold text-foreground text-balance">
              {projects[frontIndex].title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 font-mono-tech">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Previous project"
              className="w-10 h-10 rounded-full metallic-btn-silver inline-flex items-center justify-center"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused || reduce ? "Play project rotation" : "Pause project rotation"}
              className="px-4 h-10 rounded-full metallic-btn-silver text-xs font-semibold inline-flex items-center gap-2"
            >
              {paused || reduce ? <Play size={14} /> : <Pause size={14} />}
              <span>{paused || reduce ? "Play" : "Pause"}</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedIndex(frontIndex)}
              className="px-4 h-10 rounded-full metallic-btn text-xs font-bold inline-flex items-center gap-1.5"
            >
              View Specs
              <ArrowUpRight size={14} />
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Next project"
              className="w-10 h-10 rounded-full metallic-btn-silver inline-flex items-center justify-center"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Dot Indicators */}
          <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Select project">
            {projects.map((p, i) => {
              const active = i === frontIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Focus ${p.title}`}
                  onClick={() => focusIndex(i)}
                  className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                    active ? "w-7 bg-[var(--gold)]" : "w-2 bg-border hover:bg-muted-foreground/60"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <ProjectModal
            project={projects[selectedIndex]}
            index={selectedIndex}
            onClose={() => setSelectedIndex(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
