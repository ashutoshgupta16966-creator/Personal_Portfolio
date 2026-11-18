import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border/50 py-10 bg-card/40 backdrop-blur-md relative font-mono-tech text-xs">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-5">
        {/* Left: System Status & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-muted-foreground text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-indicator" />
            SYS: OPERATIONAL
          </div>
          <span>&copy; {new Date().getFullYear()} Ashutosh Gupta. All Rights Reserved.</span>
        </div>

        {/* Right: Comms Links + Back to Top */}
        <div className="flex items-center gap-3">
          {[
            { icon: Github, href: "https://github.com/ashutoshgupta16966-creator", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com/in/ashutosh-gupta-9a8b07347", label: "LinkedIn" },
            { icon: Mail, href: "mailto:ashutoshgupta16966@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={`link-footer-${label.toLowerCase()}`}
              className="w-8 h-8 rounded-lg bg-secondary/80 border border-border/70 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-secondary transition-all"
              aria-label={label}
            >
              <Icon size={14} />
            </a>
          ))}

          <button
            onClick={scrollToTop}
            className="w-8 h-8 rounded-lg bg-secondary/80 border border-border/70 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all ml-2"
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
