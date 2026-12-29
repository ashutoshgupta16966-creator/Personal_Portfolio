import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, Download, ExternalLink, ChevronLeft, ChevronRight, Pause, Play, Maximize2 } from "lucide-react";

interface CertEntry {
  id: string;
  title: string;
  subtitle: string;
  issuer: string;
  date: string;
  credentialId?: string;
  kind: "Participation" | "Certification" | "Appreciation";
  description: string;
  image: string;
  pdf: string;
  tags: string[];
}

const certificates: CertEntry[] = [
  {
    id: "ibm-db2-techx",
    title: "IBM Db2 TechX Summit",
    subtitle: "Certificate of Participation",
    issuer: "IBM | GL Bajaj Group of Institutions, Mathura",
    date: "30 Oct 2026",
    credentialId: "TX26-SUM-0076-DBE5",
    kind: "Participation",
    description:
      "Participated in the IBM Db2 TechX Summit, a day of IBM Db2, data and AI, held on 30 October 2026 at GL Bajaj Group of Institutions, Mathura.",
    image: "/certificates/ibm-db2-techx-2026-ashutosh-gupta.png",
    pdf: "/certificates/IBM-Db2-TechX-2026 Ashutosh-Gupta.pdf",
    tags: ["IBM Db2", "Data", "AI"],
  },
  {
    id: "cisco-apply-ai",
    title: "Apply AI: Update Your Resume",
    subtitle: "Course Completion Certificate",
    issuer: "Cisco Networking Academy · GL Bajaj ITM",
    date: "17 Jun 2026",
    credentialId: "ef18fad4-54bd-442a-a9dd-1e5b07941a01",
    kind: "Certification",
    description:
      "Completed Apply AI: Update Your Resume offered by G L Bajaj Institute of Technology and Management through the Cisco Networking Academy program.",
    image: "/certificates/apply-ai-update-your-resume.png",
    pdf: "/certificates/Apply_AI Update Your Resume.pdf",
    tags: ["Artificial Intelligence", "Modern AI", "Cisco"],
  },
  {
    id: "tcs-genai-essentials",
    title: "Generative AI Essentials",
    subtitle: "Certificate of Completion — AI for All",
    issuer: "TCS iON (MPIT – CoE / TCS Foundation)",
    date: "11 Jun 2026",
    credentialId: "1683-30943650-1016",
    kind: "Certification",
    description:
      "Completed Generative AI Essentials under the TCS Foundation \"AI for All\" program by MPIT – CoE in partnership with TCS iON (held in April 2026).",
    image: "/certificates/gen-ai-essentias.png",
    pdf: "/certificates/Gen AI Essentias.pdf",
    tags: ["Generative AI", "TCS iON", "AI for All"],
  },
  {
    id: "edvicon-summer-internship-genai",
    title: "Summer Internship Program – Generative AI",
    subtitle: "Certificate of Completion",
    issuer: "Edvicon EdTech Pvt. Ltd. · GL Bajaj Group of Institutions, Mathura",
    date: "01–06 Jun 2026",
    kind: "Certification",
    description:
      "Recipient: Ashutosh Gupta (GL Bajaj Group of Institutions, Mathura). Completed the summer internship program \"Generative AI\", demonstrating proficiency in AI Agents, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), Multi-Agent Systems, and Intelligent Automation. Signatories: Supriya Mittal (Director, Edvicon EdTech Pvt. Ltd.) and Dr. Santosh Chaurasia (Co-ordinator, GL Bajaj Group of Institutions).",
    image: "/certificates/summer-internship-generative-ai.png",
    pdf: "/certificates/Summer_Internship_Program_Generative_AI.pdf",
    tags: ["Generative AI", "AI Agents", "LLMs", "RAG", "Multi-Agent Systems", "Intelligent Automation"],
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
    return { cardW: 244, cardH: 172, radiusX: 120, radiusZ: 120, stageH: 250 };
  }
  if (width < 640) {
    return { cardW: 290, cardH: 204, radiusX: 165, radiusZ: 150, stageH: 280 };
  }
  if (width < 1024) {
    return { cardW: 344, cardH: 242, radiusX: 250, radiusZ: 185, stageH: 325 };
  }
  return { cardW: 392, cardH: 276, radiusX: 335, radiusZ: 220, stageH: 356 };
}

export default function Certificates() {
  const reduce = useReducedMotion();
  const [rotation, setRotation] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isSnapping, setIsSnapping] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [dims, setDims] = useState<RingDims>(() =>
    typeof window !== "undefined" ? getRingDims(window.innerWidth) : getRingDims(1280)
  );

  const stageRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const dragStartRef = useRef<{ x: number; rot: number } | null>(null);
  const dragDistRef = useRef(0);
  const velRef = useRef(0);
  const lastXRef = useRef(0);
  const snapTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const step = 360 / certificates.length;
  const activeCert = activeIndex !== null ? certificates[activeIndex] : null;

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

  // Continuous smooth auto-rotation paused on hover/touch/drag/modal/reduced-motion
  useEffect(() => {
    if (reduce || paused || isHovered || isDragging || isSnapping || activeIndex !== null) return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      setRotation((r) => r - dt * 0.011);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [reduce, paused, isHovered, isDragging, isSnapping, activeIndex]);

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

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeIndex !== null || e.button > 0) return;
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
      setRotation(dragStartRef.current.rot + dx * 0.34);
    };
    const onUp = () => {
      setIsDragging(false);
      if (dragDistRef.current > 6) {
        triggerSnapTransition();
        setRotation((r) => {
          const next = r + velRef.current * 2.2;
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

  // Lightbox keyboard handling & scroll lock
  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft")
        setActiveIndex((idx) => (idx === null ? null : (idx - 1 + certificates.length) % certificates.length));
      if (e.key === "ArrowRight")
        setActiveIndex((idx) => (idx === null ? null : (idx + 1) % certificates.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex]);

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    }
  };

  const normalized = ((-rotation % 360) + 360) % 360;
  const frontIndex = Math.round(normalized / step) % certificates.length;

  return (
    <section
      id="certificates"
      className="py-16 md:py-20 relative"
      style={{ overflowX: "clip" }}
      aria-label="Certified credentials"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-5">
          <p className="font-mono-tech text-xs text-muted-foreground uppercase tracking-[0.22em] mb-2">
            Verified credentials &amp; participation
          </p>
          <h2
            className="font-display font-black uppercase tracking-[-0.04em] text-foreground leading-[0.95] text-balance"
            style={{ fontSize: "clamp(2.4rem, 5.8vw, 4.5rem)" }}
          >
            Certified
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed text-balance">
            Drag to orbit, hover to pause, or click any credential to open the full PDF.
          </p>
        </div>

        {/* 3D Elliptical Orbit Ring Stage (always un-mirrored, readable side faces) */}
        <div
          ref={stageRef}
          tabIndex={0}
          onKeyDown={handleStageKeyDown}
          onPointerDown={handlePointerDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="3D rotating certificate ring"
          className="relative mx-auto w-full select-none rounded-3xl focus-visible:outline-2 focus-visible:outline-primary"
          style={{
            height: `${dims.stageH}px`,
            perspective: "1400px",
            perspectiveOrigin: "50% 48%",
            cursor: isDragging ? "grabbing" : "grab",
            touchAction: "pan-y",
          }}
        >
          {/* Subtle orbit guide & ambient glow matching theme */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--ice-platinum-border)] pointer-events-none"
            style={{ width: `${Math.min(dims.radiusX * 2.25, 820)}px`, height: `${dims.cardH * 0.42}px` }}
            aria-hidden="true"
          />
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[58%] h-[60%] rounded-full pointer-events-none"
            style={{ background: "radial-gradient(ellipse at center, var(--cyan-soft) 0%, transparent 45%, rgba(52,211,153,0.06) 70%, transparent 100%)", filter: "blur(70px)" }}
            aria-hidden="true"
          />
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--emerald-border)] pointer-events-none"
            style={{ width: `${Math.min(dims.radiusX * 1.45, 520)}px`, height: `${dims.cardH * 0.28}px`, opacity: 0.55 }}
            aria-hidden="true"
          />

          {/* Subtle watermark behind ring */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            <span
              className="font-display font-black uppercase tracking-[-0.05em] text-foreground/[0.04] dark:text-foreground/[0.06] whitespace-nowrap"
              style={{ fontSize: "clamp(3.6rem, 13vw, 9.5rem)", lineHeight: 1 }}
            >
              Certified
            </span>
          </div>

          <div className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
            {certificates.map((cert, i) => {
              const angleDeg = i * step;
              const relDeg = ((((angleDeg + rotation) % 360) + 540) % 360) - 180; // -180..180
              const rad = (relDeg * Math.PI) / 180;
              const sinA = Math.sin(rad);
              const cosA = Math.cos(rad);
              const depth = (cosA + 1) / 2; // 0 = rear, 1 = front

              const x = sinA * dims.radiusX;
              const z = (cosA - 1) * dims.radiusZ; // front sits at z = 0, rear goes back
              // Keep cards smoothly angled toward viewer so certificate artwork never mirrors backwards
              const tiltY = reduce ? 0 : Math.max(-44, Math.min(44, sinA * -42));
              const scale = 0.66 + depth * 0.34;
              const opacity = 0.24 + depth * 0.76;
              const zIndex = Math.round(depth * 100);
              const isFront = Math.abs(relDeg) < step / 2;

              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => {
                    if (dragDistRef.current > 6) return;
                    if (isFront) {
                      setActiveIndex(i);
                    } else {
                      triggerSnapTransition();
                      setRotation((r) => {
                        const target = -i * step;
                        const delta = ((((target - r) % 360) + 540) % 360) - 180;
                        return r + delta;
                      });
                    }
                  }}
                  className={`group absolute rounded-2xl overflow-hidden border bg-white text-left focus-visible:outline-2 focus-visible:outline-[var(--cyan)] ${
                    isFront
                      ? "border-[var(--ice-platinum)] shadow-[0_24px_56px_-12px_rgba(0,0,0,0.45)] ring-1 ring-[var(--cyan-border)]"
                      : "border-[var(--bright-silver-border)] shadow-[0_14px_32px_-12px_rgba(0,0,0,0.3)]"
                  }`}
                  style={{
                    width: `${dims.cardW}px`,
                    height: `${dims.cardH}px`,
                    transform: `translate3d(${x.toFixed(1)}px, 0, ${z.toFixed(1)}px) rotateY(${tiltY.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
                    opacity: Number(opacity.toFixed(3)),
                    zIndex,
                    transition: isSnapping
                      ? "transform 680ms cubic-bezier(0.16, 1, 0.3, 1), opacity 500ms ease, border-color 300ms ease"
                      : "border-color 300ms ease",
                    cursor: isDragging ? "grabbing" : "pointer",
                    willChange: "transform, opacity",
                  }}
                  aria-label={`${isFront ? "Open" : "Focus"} ${cert.title} (${cert.kind})`}
                >
                  {/* Clean unobstructed certificate preview */}
                  <img
                    src={cert.image}
                    alt={`${cert.title} — ${cert.subtitle}`}
                    className="w-full h-full object-contain bg-white"
                    loading={i === 0 ? "eager" : "lazy"}
                    draggable={false}
                  />
                  {/* Subtle hover affordance without blocking logos/text at rest */}
                  <div className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 flex items-end justify-end p-2.5">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--ice-platinum)] text-[var(--platinum-ink)] text-[10px] font-mono-tech font-bold shadow-md">
                      <Maximize2 size={10} />
                      Inspect
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Ground reflection */}
          <div
            className="absolute bottom-2 left-1/2 -translate-x-1/2 h-8 rounded-full blur-2xl pointer-events-none"
            style={{ width: `${Math.min(dims.radiusX * 1.9, 580)}px`, background: "linear-gradient(90deg, transparent, var(--cyan-soft), rgba(52,211,153,0.12), transparent)" }}
            aria-hidden="true"
          />
        </div>

        {/* Active Certificate Metadata + Controls (completely outside image frame) */}
        <div className="mt-5 flex flex-col items-center gap-4">
          <div className="text-center max-w-xl px-2">
            <p className="font-mono-tech text-xs text-muted-foreground tabular-nums mb-1">
              <span className="text-[var(--cyan)] font-bold">{String(frontIndex + 1).padStart(2, "0")}</span>
              <span className="mx-1.5 text-border">/</span>
              <span>{String(certificates.length).padStart(2, "0")}</span>
              <span className="mx-2 text-border">|</span>
              <span className="text-[var(--ice-platinum)]">{certificates[frontIndex].kind}</span>
              <span className="mx-2 text-border">|</span>
              <span>{certificates[frontIndex].date}</span>
            </p>
            <h3 className="text-base sm:text-lg font-bold text-foreground text-balance">
              {certificates[frontIndex].title}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              {certificates[frontIndex].issuer}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 font-mono-tech">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Previous certificate"
              className="w-10 h-10 rounded-full border border-[var(--bright-silver-border)] bg-card/80 backdrop-blur-md text-muted-foreground hover:text-[var(--cyan)] hover:border-[var(--cyan-border)] transition-colors inline-flex items-center justify-center"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused || reduce ? "Play rotation" : "Pause rotation"}
              className="px-4 h-10 rounded-full border border-[var(--bright-silver-border)] bg-card/80 backdrop-blur-md text-xs font-semibold text-foreground hover:text-[var(--cyan)] hover:border-[var(--cyan-border)] transition-colors inline-flex items-center gap-2"
            >
              {paused || reduce ? <Play size={14} /> : <Pause size={14} />}
              <span>{paused || reduce ? "Play" : "Pause"}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex(frontIndex)}
              className="px-4 h-10 rounded-full metallic-btn-platinum text-xs font-bold hover:brightness-110 transition-[filter] inline-flex items-center gap-1.5"
            >
              <Maximize2 size={13} />
              Open PDF
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Next certificate"
              className="w-10 h-10 rounded-full border border-[var(--bright-silver-border)] bg-card/80 backdrop-blur-md text-muted-foreground hover:text-[var(--cyan)] hover:border-[var(--cyan-border)] transition-colors inline-flex items-center justify-center"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Full-size Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
              aria-label="Close certificate preview"
              onClick={() => setActiveIndex(null)}
            />
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border/80 bg-card shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 p-4 sm:p-5 border-b border-border/70">
                <div className="min-w-0">
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--cyan)] font-semibold mb-1">
                    {activeCert.kind}
                  </p>
                  <h3 id="cert-modal-title" className="text-lg sm:text-xl font-black text-foreground text-balance">
                    {activeCert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1 font-mono-tech">
                    {activeCert.issuer}
                  </p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="w-9 h-9 rounded-full border border-[var(--bright-silver-border)] bg-secondary/70 text-muted-foreground hover:text-[var(--cyan)] hover:border-[var(--cyan-border)] transition-colors inline-flex items-center justify-center shrink-0"
                  aria-label="Close modal"
                >
                  <X size={17} />
                </button>
              </div>

              <div className="p-4 sm:p-5 bg-muted/40">
                <img
                  src={activeCert.image}
                  alt={`${activeCert.title} — full view`}
                  className="w-full h-auto rounded-xl border border-border/60 bg-white shadow-sm"
                />
              </div>

              <div className="p-4 sm:p-5 border-t border-border/70 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                <div className="space-y-2 max-w-xl">
                  <p className="text-sm text-muted-foreground leading-relaxed">{activeCert.description}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono-tech text-muted-foreground tabular-nums">
                    <span>Date: {activeCert.date}</span>
                    {activeCert.credentialId && <span>ID: {activeCert.credentialId}</span>}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1 font-mono-tech">
                    {activeCert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2.5 py-0.5 rounded-md bg-secondary text-secondary-foreground border border-border/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <a
                    href={encodeURI(activeCert.pdf)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl metallic-btn-platinum text-xs font-mono-tech font-bold hover:brightness-110 transition-[filter]"
                  >
                    <ExternalLink size={14} /> View PDF
                  </a>
                  <a
                    href={encodeURI(activeCert.pdf)}
                    download
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--bright-silver-border)] bg-secondary/70 text-foreground text-xs font-mono-tech font-bold hover:border-[var(--cyan-border)] hover:text-[var(--cyan)] transition-colors"
                  >
                    <Download size={14} /> Download
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
