import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Profile", href: "#about" },
  { label: "Journey", href: "#education" },
  { label: "Certified", href: "#certificates" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  dark: boolean;
  onToggleDark: () => void;
}

export default function Navbar({ dark, onToggleDark }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((l) => l.href.slice(1));
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-3 md:pt-4 px-3 sm:px-4 transition-all duration-300">
      <div
        className={`max-w-6xl mx-auto rounded-full px-4 sm:px-5 h-14 flex items-center justify-between gap-3 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "bg-card/90 backdrop-blur-xl border border-[var(--border-gold)] shadow-[0_12px_34px_-12px_rgba(0,0,0,0.35)]"
            : "bg-card/70 backdrop-blur-md border border-[var(--border-silver)]"
        }`}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="flex items-center gap-2.5 font-bold text-sm tracking-tight text-foreground hover:opacity-90 transition-opacity shrink-0"
        >
          <span className="relative flex h-2 w-2">
            <span className="pulse-indicator absolute inline-flex h-full w-full rounded-full bg-[var(--gold)] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--gold)]" />
          </span>
          <span className="font-extrabold text-foreground whitespace-nowrap">Ashutosh Gupta</span>
        </a>

        <nav className="hidden lg:flex items-center gap-1 font-mono-tech text-[11px] overflow-x-auto">
          {navLinks.map((link) => {
            const sectionId = link.href.slice(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                data-testid={`nav-link-${link.label.toLowerCase()}`}
                className={`px-3 py-1.5 rounded-full transition-[color,background-color,border-color] duration-200 whitespace-nowrap ${
                  isActive
                    ? "text-[var(--gold-text)] bg-primary/10 border border-[var(--border-gold)] font-semibold shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/70 border border-transparent"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onToggleDark}
            data-testid="button-theme-toggle"
            className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/70 border border-border/50 transition-colors"
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#projects");
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono-tech font-bold metallic-btn"
          >
            Projects
            <ArrowUpRight size={13} />
          </a>

          <button
            className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/70 border border-border/50 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden mt-2 max-w-6xl mx-auto rounded-3xl border border-border/80 bg-card/95 backdrop-blur-2xl p-4 shadow-2xl shadow-black/30">
          <nav className="flex flex-col gap-1 font-mono-tech text-xs">
            {navLinks.map((link) => {
              const sectionId = link.href.slice(1);
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`px-4 py-2.5 rounded-2xl transition-colors ${
                    isActive
                      ? "text-[var(--gold-text)] bg-primary/10 border border-[var(--border-gold)] font-bold"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary border border-transparent"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
