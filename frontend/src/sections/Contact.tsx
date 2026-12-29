import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Linkedin, Github, Send, CheckCircle2, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: "some" });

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
          initial={{ y: 16 }}
          animate={inView ? { y: 0 } : undefined}
          transition={{ duration: 0.45 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--emerald-accent)] font-bold uppercase tracking-widest mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald-accent)] pulse-indicator-emerald" aria-hidden="true" />
            <span>DIRECT CHANNELS</span>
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
            initial={{ x: -16 }}
            animate={inView ? { x: 0 } : undefined}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Terminal Window Card */}
            <div className="relative rounded-3xl metallic-card-emerald p-6 overflow-hidden font-mono-tech">
              <div className="absolute top-0 inset-x-0 h-px specular-top-emerald pointer-events-none" />
              {/* Window Controls */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--bright-silver-border)] text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--emerald-accent)] opacity-85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--cyan)] opacity-80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--bright-silver)] opacity-70" />
                </div>
                <span className="text-[11px] text-muted-foreground inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald-accent)] pulse-indicator-emerald" aria-hidden="true" />
                  <span className="text-[var(--emerald-accent)] font-semibold">OPEN TO OPPORTUNITIES</span>
                </span>
              </div>

              {/* Verified Comms links */}
              <div className="space-y-3">
                {[
                  { icon: Mail, label: "EMAIL", value: "ashutoshgupta16966@gmail.com", href: "mailto:ashutoshgupta16966@gmail.com" },
                  { icon: Linkedin, label: "LINKEDIN", value: "ashutosh-gupta", href: "https://www.linkedin.com/in/ashutosh-gupta-910148381" },
                  { icon: Github, label: "GITHUB", value: "@ashutoshgupta16966-creator", href: "https://github.com/ashutoshgupta16966-creator" },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    data-testid={`link-contact-${label.toLowerCase()}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[var(--elevated)] border border-[var(--bright-silver-border)] hover:border-[var(--cyan-border)] hover:bg-[var(--cyan-soft)]/40 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[var(--cyan-soft)] border border-[var(--cyan-border)] flex items-center justify-center text-[var(--cyan)] group-hover:scale-105 transition-transform">
                        <Icon size={14} />
                      </div>
                      <div>
                        <div className="text-[10px] text-muted-foreground uppercase">{label}</div>
                        <div className="text-xs font-bold text-foreground group-hover:text-[var(--cyan)] transition-colors truncate max-w-[200px] sm:max-w-none">
                          {value}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight size={13} className="text-muted-foreground group-hover:text-[var(--cyan)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Transmission Form */}
          <motion.div
            initial={{ x: 16 }}
            animate={inView ? { x: 0 } : undefined}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="lg:col-span-7"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl metallic-card-emerald p-10 text-center font-mono-tech relative overflow-hidden"
                data-testid="div-success-message"
              >
                <div className="absolute top-0 inset-x-0 h-px specular-top-emerald pointer-events-none" />
                <div className="w-16 h-16 rounded-2xl bg-[var(--emerald-soft)] border border-[var(--emerald-border)] flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 size={30} className="text-[var(--emerald-accent)]" />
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
                  className="px-5 py-2.5 rounded-xl border border-[var(--bright-silver-border)] bg-secondary hover:border-[var(--cyan-border)] hover:text-[var(--cyan)] text-xs font-bold uppercase tracking-wider text-foreground transition-colors"
                >
                  &larr; Dispatch Another Payload
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="relative rounded-3xl metallic-card-emerald p-7 sm:p-9 space-y-5 overflow-hidden"
                data-testid="form-contact"
              >
                <div className="absolute top-0 inset-x-0 h-px specular-top-emerald pointer-events-none" />
                <div className="flex items-center justify-between pb-3 border-b border-[var(--bright-silver-border)] font-mono-tech text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald-accent)]" aria-hidden="true" />
                    <span className="text-[var(--emerald-accent)] font-semibold">OPEN TO OPPORTUNITIES</span>
                  </span>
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
                      className="w-full rounded-xl border border-border/80 bg-secondary/50 px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-[var(--cyan)]/30 focus:border-[var(--cyan)]/50 transition-[border-color,box-shadow,background-color] font-sans"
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
                      className="w-full rounded-xl border border-border/80 bg-secondary/50 px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-[var(--cyan)]/30 focus:border-[var(--cyan)]/50 transition-[border-color,box-shadow,background-color] font-sans"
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
                    className="w-full rounded-xl border border-border/80 bg-secondary/50 px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-[var(--cyan)]/30 focus:border-[var(--cyan)]/50 transition-[border-color,box-shadow,background-color] resize-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  data-testid="button-submit-contact"
                  className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-mono-tech font-bold text-xs uppercase tracking-wider metallic-btn-emerald disabled:opacity-60 hover:-translate-y-0.5 active:scale-[0.98]"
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
