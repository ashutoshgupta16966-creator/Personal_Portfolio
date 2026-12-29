import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--bright-silver-border)] py-10 bg-card/40 backdrop-blur-md relative font-mono-tech text-xs">
      <div className="absolute top-0 inset-x-0 h-px specular-top-emerald pointer-events-none opacity-60" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-5">
        {/* Left: Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-muted-foreground text-center sm:text-left">
          <span>&copy; {new Date().getFullYear()} Ashutosh Gupta</span>
        </div>

        {/* Right: Comms Links + Back to Top */}
        <div className="flex items-center gap-3">
          {[
            { icon: Github, href: "https://github.com/ashutoshgupta16966-creator", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/ashutosh-gupta-910148381", label: "LinkedIn" },
            { icon: Mail, href: "mailto:ashutoshgupta16966@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              data-testid={`link-footer-${label.toLowerCase()}`}
              className="w-8 h-8 rounded-lg bg-[var(--elevated)] border border-[var(--bright-silver-border)] flex items-center justify-center text-muted-foreground hover:text-[var(--cyan)] hover:border-[var(--cyan-border)] transition-colors"
              aria-label={label}
            >
              <Icon size={14} />
            </a>
          ))}

          <button
            onClick={scrollToTop}
            className="w-8 h-8 rounded-lg bg-[var(--elevated)] border border-[var(--bright-silver-border)] flex items-center justify-center text-muted-foreground hover:text-[var(--emerald-accent)] hover:border-[var(--emerald-border)] transition-colors ml-2"
            aria-label="Back to top"
            title="Return to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
