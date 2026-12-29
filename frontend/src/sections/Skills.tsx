import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { Globe, Wrench, Code2, BarChart3 } from "lucide-react";

type SkillNode = { id: string; label: string; x: number; y: number; group: string; level?: number };
type SkillGroup = { id: string; label: string; color: string; icon: typeof Code2; description: string };

const groups: SkillGroup[] = [
  { id: "core", label: "Programming & Core", color: "var(--cyan)", icon: Code2, description: "Core languages and query fundamentals." },
  { id: "data", label: "Data Analytics", color: "var(--bright-silver)", icon: BarChart3, description: "Analysis and visualization foundations." },
  { id: "web", label: "Web Basics", color: "var(--sapphire)", icon: Globe, description: "Frontend and web building blocks." },
  { id: "tools", label: "Dev Tools", color: "var(--ice-platinum)", icon: Wrench, description: "Daily tools for building and shipping." },
];

const nodes: SkillNode[] = [
  { id: "python", label: "Python", x: 18, y: 24, group: "core", level: 70 },
  { id: "sql", label: "SQL", x: 30, y: 39, group: "core", level: 70 },

  { id: "pandas", label: "Pandas", x: 16, y: 66, group: "data" },
  { id: "numpy", label: "NumPy", x: 28, y: 80, group: "data" },
  { id: "matplotlib", label: "Matplotlib", x: 40, y: 66, group: "data" },

  { id: "html", label: "HTML5", x: 64, y: 18, group: "web" },
  { id: "css", label: "CSS3", x: 78, y: 29, group: "web" },
  { id: "js", label: "JavaScript", x: 84, y: 46, group: "web" },
  { id: "react", label: "React", x: 73, y: 59, group: "web" },
  { id: "tailwind", label: "Tailwind CSS", x: 84, y: 74, group: "web" },
  { id: "node", label: "Node.js", x: 64, y: 76, group: "web" },

  { id: "git", label: "Git", x: 48, y: 15, group: "tools", level: 70 },
  { id: "github", label: "GitHub", x: 49, y: 31, group: "tools" },
  { id: "vscode", label: "VS Code", x: 54, y: 88, group: "tools" },
  { id: "colab", label: "Google Colab", x: 35, y: 90, group: "tools" },
];

const edges: [string, string][] = [
  ["python", "sql"],
  ["python", "pandas"],
  ["sql", "pandas"],
  ["pandas", "numpy"],
  ["pandas", "matplotlib"],
  ["numpy", "matplotlib"],
  ["python", "git"],
  ["html", "css"],
  ["css", "js"],
  ["js", "react"],
  ["react", "tailwind"],
  ["js", "node"],
  ["git", "github"],
  ["github", "vscode"],
  ["sql", "colab"],
  ["react", "github"],
];

const proficiencies = [
  { name: "Git / GitHub", level: 70, barStyle: "linear-gradient(90deg, var(--bright-silver) 0%, var(--cyan) 100%)" },
  { name: "Python", level: 70, barStyle: "linear-gradient(90deg, var(--cyan) 0%, var(--sapphire) 100%)" },
  { name: "SQL", level: 70, barStyle: "linear-gradient(90deg, var(--sapphire) 0%, var(--cyan) 100%)" },
  { name: "HTML & CSS", level: 65, barStyle: "linear-gradient(90deg, var(--bright-silver) 0%, var(--sapphire) 100%)" },
];

export default function Skills() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduce = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState<string>("all");
  const [focusedNode, setFocusedNode] = useState<string | null>(null);

  const groupMap = Object.fromEntries(groups.map((g) => [g.id, g]));
  const nodeById = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const isNodeVisible = (id: string) => activeGroup === "all" || nodeById[id]?.group === activeGroup;

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={reduce ? false : { y: 18 }}
          animate={inView ? { y: 0 } : undefined}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <p className="font-mono-tech text-xs text-muted-foreground uppercase tracking-[0.22em] mb-3">
            Toolkit &amp; capabilities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground text-balance">
            Technologies I work with
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl text-sm sm:text-base leading-relaxed">
            An interactive mind-map of the tools I use across programming, data analytics, web basics, and dev workflows.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Interactive SVG Connected Graph */}
          <motion.div
            initial={reduce ? false : { y: 18 }}
            animate={inView ? { y: 0 } : undefined}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 rounded-3xl metallic-card-cyan p-4 sm:p-6 overflow-hidden relative"
          >
            <div className="absolute top-0 inset-x-0 h-px specular-top-cyan pointer-events-none" aria-hidden="true" />
            <div className="flex flex-wrap gap-2 mb-4 font-mono-tech">
              <button
                type="button"
                onClick={() => {
                  setActiveGroup("all");
                  setFocusedNode(null);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                  activeGroup === "all"
                    ? "bg-[var(--cyan-soft)] text-[var(--cyan)] border-[var(--cyan-border)]"
                    : "bg-secondary/60 text-muted-foreground border-[var(--bright-silver-border)] hover:text-foreground"
                }`}
              >
                All ({nodes.length})
              </button>
              {groups.map((g) => {
                const Icon = g.icon;
                const active = activeGroup === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      setActiveGroup(active ? "all" : g.id);
                      setFocusedNode(null);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                      active
                        ? "bg-[var(--cyan-soft)] text-foreground border-[var(--cyan-border)]"
                        : "bg-secondary/60 text-muted-foreground border-[var(--bright-silver-border)] hover:text-foreground hover:border-[var(--cyan-border)]"
                    }`}
                  >
                    <Icon size={12} style={{ color: g.color }} />
                    {g.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full" style={{ aspectRatio: "4 / 3" }}>
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full overflow-visible"
                role="img"
                aria-label="Interactive skills connection map"
              >
                <defs>
                  <filter id="skill-node-glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="1.1" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Connection edges */}
                {edges.map(([a, b]) => {
                  const na = nodeById[a];
                  const nb = nodeById[b];
                  const groupVisible = isNodeVisible(a) && isNodeVisible(b);
                  const hot = focusedNode === a || focusedNode === b;
                  return (
                    <line
                      key={`${a}-${b}`}
                      x1={na.x}
                      y1={na.y}
                      x2={nb.x}
                      y2={nb.y}
                      stroke={hot ? groupMap[na.group].color : "hsl(var(--border))"}
                      strokeWidth={hot ? 0.65 : 0.35}
                      strokeOpacity={groupVisible ? (hot ? 0.95 : 0.7) : 0.14}
                      strokeLinecap="round"
                      style={{ transition: "stroke-opacity 200ms ease, stroke-width 200ms ease" }}
                    />
                  );
                })}

                {/* Center anchor hub */}
                <g aria-hidden="true">
                  <circle
                    cx="50"
                    cy="51"
                    r="6.8"
                    fill="hsl(var(--card))"
                    stroke="var(--cyan)"
                    strokeOpacity="0.45"
                    strokeWidth="0.45"
                  />
                  <text
                    x="50"
                    y="50.4"
                    textAnchor="middle"
                    fontSize="2.35"
                    fontWeight="700"
                    fill="var(--cyan)"
                  >
                    Core
                  </text>
                  <text
                    x="50"
                    y="53.6"
                    textAnchor="middle"
                    fontSize="2"
                    fill="hsl(var(--muted-foreground))"
                  >
                    Stack
                  </text>
                </g>

                {/* Skill nodes */}
                {nodes.map((n) => {
                  const g = groupMap[n.group];
                  const visible = isNodeVisible(n.id);
                  const isConnected =
                    focusedNode === null
                      ? false
                      : focusedNode === n.id ||
                        edges.some(
                          ([a, b]) => (a === focusedNode && b === n.id) || (b === focusedNode && a === n.id)
                        );
                  const isHot = focusedNode === n.id || isConnected;
                  const dim = focusedNode ? !isHot : !visible;

                  return (
                    <g
                      key={n.id}
                      tabIndex={0}
                      role="button"
                      aria-label={`${n.label} — ${g.label}${n.level ? ` (${n.level}%)` : ""}`}
                      onMouseEnter={() => setFocusedNode(n.id)}
                      onMouseLeave={() => setFocusedNode(null)}
                      onFocus={() => setFocusedNode(n.id)}
                      onBlur={() => setFocusedNode(null)}
                      onClick={() => setFocusedNode((cur) => (cur === n.id ? null : n.id))}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setFocusedNode((cur) => (cur === n.id ? null : n.id));
                        }
                      }}
                      style={{
                        cursor: "pointer",
                        opacity: dim ? 0.22 : 1,
                        transition: "opacity 200ms ease",
                        outline: "none",
                      }}
                    >
                      <circle cx={n.x} cy={n.y} r={isHot ? 3.5 : 2.5} fill={g.color} fillOpacity={isHot ? 0.26 : 0.14} />
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={isHot ? 1.8 : 1.25}
                        fill={g.color}
                        filter={focusedNode === n.id ? "url(#skill-node-glow)" : undefined}
                      />
                      <text
                        x={n.x}
                        y={n.y - 3.3}
                        textAnchor="middle"
                        fontSize="2.6"
                        fontWeight={isHot ? "700" : "600"}
                        fill={isHot ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))"}
                        stroke="hsl(var(--card))"
                        strokeWidth="1.2"
                        style={{ paintOrder: "stroke fill" }}
                      >
                        {n.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-3 pt-3 border-t border-border/50 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tech text-muted-foreground">
              <span>
                {focusedNode
                  ? `${nodeById[focusedNode].label} · ${groupMap[nodeById[focusedNode].group].label}${
                      nodeById[focusedNode].level ? ` (${nodeById[focusedNode].level}%)` : ""
                    }`
                  : "Hover, tap, or focus any node to trace connections."}
              </span>
              {focusedNode && (
                <button
                  type="button"
                  onClick={() => setFocusedNode(null)}
                  className="text-[var(--cyan)] hover:underline"
                >
                  Clear focus
                </button>
              )}
            </div>
          </motion.div>

          {/* Right Column: Core Proficiency + Interactive Groups */}
          <motion.div
            initial={reduce ? false : { y: 18 }}
            animate={inView ? { y: 0 } : undefined}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="rounded-2xl metallic-card-cyan p-6 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-px specular-top-cyan pointer-events-none" aria-hidden="true" />
              <div className="flex items-center justify-between mb-5 font-mono-tech">
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">Core proficiency</span>
                <span className="text-[11px] text-muted-foreground">Self-assessed</span>
              </div>
              <div className="space-y-4">
                {proficiencies.map(({ name, level, barStyle }, i) => (
                  <div key={name}>
                    <div className="flex items-center justify-between mb-1.5 font-mono-tech">
                      <span className="text-xs font-semibold text-foreground">{name}</span>
                      <span className="text-xs text-[var(--cyan)] font-bold tabular-nums">{level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--elevated)] overflow-hidden border border-[var(--bright-silver-border)]">
                      <motion.div
                        className="h-full rounded-full origin-left"
                        style={{ background: barStyle }}
                        initial={reduce ? { scaleX: level / 100 } : { scaleX: 0.18 }}
                        animate={{ scaleX: inView ? level / 100 : level / 100 }}
                        transition={{ duration: reduce ? 0 : 0.85, delay: reduce ? 0 : 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {groups.map((g) => {
                const Icon = g.icon;
                const active = activeGroup === g.id;
                const count = nodes.filter((n) => n.group === g.id).length;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      setActiveGroup(active ? "all" : g.id);
                      setFocusedNode(null);
                    }}
                    className={`text-left rounded-2xl border p-4 transition-colors ${
                      active
                        ? "border-[var(--cyan-border)] bg-[var(--cyan-soft)]"
                        : "border-[var(--bright-silver-border)] bg-card/70 hover:border-[var(--cyan-border)]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-border/60 bg-background/80"
                        style={{ color: g.color }}
                      >
                        <Icon size={16} />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-foreground">{g.label}</span>
                          <span className="text-[10px] font-mono-tech px-1.5 py-0.5 rounded-full bg-secondary text-muted-foreground tabular-nums">
                            {count}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{g.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
