import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Linkedin, Github, Send, CheckCircle2, Terminal, ArrowUpRight, ShieldCheck } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header styled like video: Let's Build Something Exceptional. */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 font-mono-tech text-xs text-primary font-bold uppercase tracking-widest mb-2">
            <span>// TRANSMISSION PROTOCOL</span>
            <span className="text-border">/</span>
            <span className="text-muted-foreground font-normal">DIRECT CHANNELS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground">
            Let's Build Something <span className="gradient-text">Exceptional.</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl text-sm sm:text-base">
            Fill out the transmission form or prioritize your kick-off session across verified comms.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Video-inspired Terminal & Comms Hub */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Terminal Window Card */}
            <div className="rounded-3xl border border-white/10 bg-card/75 backdrop-blur-xl p-6 shadow-2xl shadow-black/50 overflow-hidden font-mono-tech">
              {/* Window Controls */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-border/50 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[11px] text-muted-foreground">node --session active</span>
              </div>

              {/* Console log simulation */}
              <div className="space-y-2 text-xs mb-6 text-muted-foreground">
                <p className="text-emerald-400 flex items-center gap-2">
                  <span className="text-muted-foreground">&gt;</span> [01 Initializing Node] — OK
                </p>
                <p className="text-cyan-400 flex items-center gap-2">
                  <span className="text-muted-foreground">&gt;</span> [02 Verifying Comms] — SECURE
                </p>
                <p className="text-foreground flex items-center gap-2">
                  <span className="text-muted-foreground">&gt;</span> [03 Ready for Transmission]
                </p>
              </div>

              {/* Verified Comms links */}
              <div className="space-y-3 pt-3 border-t border-border/40">
                {[
                  { icon: Mail, label: "EMAIL", value: "ashutoshgupta16966@gmail.com", href: "mailto:ashutoshgupta16966@gmail.com" },
                  { icon: Linkedin, label: "LINKEDIN", value: "ashutosh-gupta", href: "https://linkedin.com/in/ashutosh-gupta-9a8b07347" },
                  { icon: Github, label: "GITHUB", value: "@ashutoshgupta16966-creator", href: "https://github.com/ashutoshgupta16966-creator" },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`link-contact-${label.toLowerCase()}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 border border-border/70 hover:border-primary/50 hover:bg-secondary transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                        <Icon size={14} />
                      </div>
                      <div>
                        <div className="text-[10px] text-muted-foreground uppercase">{label}</div>
                        <div className="text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate max-w-[200px] sm:max-w-none">
                          {value}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight size={13} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ))}
              </div>

              {/* Video Bottom Spec Badges */}
              <div className="mt-5 pt-4 border-t border-border/40 flex flex-wrap gap-1.5 text-[10px]">
                <span className="px-2 py-1 rounded bg-secondary/80 border border-border/70 text-muted-foreground">
                  // System Architecture
                </span>
                <span className="px-2 py-1 rounded bg-secondary/80 border border-border/70 text-muted-foreground">
                  // Full-Stack Engineering
                </span>
                <span className="px-2 py-1 rounded bg-secondary/80 border border-border/70 text-muted-foreground">
                  // AI &amp; ML Solutions
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Transmission Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="lg:col-span-7"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl border border-white/10 bg-card/75 backdrop-blur-xl p-10 text-center shadow-2xl font-mono-tech"
                data-testid="div-success-message"
              >
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 size={30} className="text-emerald-400" />
                </div>
                <h3 className="font-bold text-xl text-foreground mb-2">[TRANSMISSION RECEIVED]</h3>
                <p className="text-muted-foreground text-sm max-w-md mx-auto mb-6">
                  Message successfully relayed. I will process your inquiry and establish contact within 24–48 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", message: "" });
                  }}
                  data-testid="button-send-another"
                  className="px-5 py-2.5 rounded-xl border border-border bg-secondary hover:bg-secondary/80 text-xs font-bold uppercase tracking-wider text-foreground transition-all"
                >
                  &larr; Dispatch Another Payload
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-white/10 bg-card/75 backdrop-blur-xl p-7 sm:p-9 space-y-5 shadow-2xl shadow-black/50"
                data-testid="form-contact"
              >
                <div className="flex items-center justify-between pb-3 border-b border-border/50 font-mono-tech text-xs text-muted-foreground">
                  <span className="text-primary font-bold">// SECURE TRANSMISSION DISPATCH</span>
                  <span>ENCRYPTED</span>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono-tech uppercase text-muted-foreground mb-2">
                      Your Identity / Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      data-testid="input-contact-name"
                      placeholder="e.g. John Doe"
                      className="w-full rounded-xl border border-border/80 bg-secondary/50 px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all font-sans"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-mono-tech uppercase text-muted-foreground mb-2">
                      Comms Return / Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      data-testid="input-contact-email"
                      placeholder="e.g. john@organization.com"
                      className="w-full rounded-xl border border-border/80 bg-secondary/50 px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono-tech uppercase text-muted-foreground mb-2">
                    Transmission Payload / Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    data-testid="textarea-contact-message"
                    placeholder="Briefly describe project requirements, opportunities, or mission scope..."
                    className="w-full rounded-xl border border-border/80 bg-secondary/50 px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all resize-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  data-testid="button-submit-contact"
                  className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 bg-primary text-primary-foreground rounded-xl font-mono-tech font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-all disabled:opacity-60 shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 active:scale-95"
                >
                  {loading ? (
                    <span className="inline-block w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                  ) : (
                    <Send size={14} />
                  )}
                  {loading ? "Transmitting Packet..." : "Dispatch Message →"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
