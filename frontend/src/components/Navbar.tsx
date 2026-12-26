import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Profile", href: "#about" },
  { label: "Academics", href: "#education" },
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

      const sections = ["home", "about", "education", "skills", "projects", "contact"];
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) current = id;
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
    <header className="fixed top-0 left-0 right-0 z-50 pt-3 md:pt-4 px-4 transition-all duration-300">
      <div
        className={`max-w-5xl mx-auto rounded-full px-5 h-14 flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "bg-card/80 backdrop-blur-xl border border-border/80 shadow-2xl shadow-black/30"
            : "bg-card/50 backdrop-blur-md border border-border/40"
        }`}
      >
        {/* Brand / Name with Live Status */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="flex items-center gap-2.5 font-bold text-sm tracking-tight text-foreground hover:opacity-90 transition-opacity"
        >
          <span className="relative flex h-2 w-2">
            <span className="pulse-indicator absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-mono-tech tracking-wider uppercase text-xs font-semibold text-muted-foreground hidden sm:inline">
            SYS:
          </span>
          <span className="font-extrabold text-foreground">Ashutosh Gupta</span>
        </a>

        {/* Center Nav items */}
        <nav className="hidden md:flex items-center gap-1 font-mono-tech text-xs">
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
                className={`px-3 py-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? "text-primary bg-primary/10 border border-primary/20 font-semibold shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Theme Toggle + CTA */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleDark}
            data-testid="button-theme-toggle"
            className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/70 border border-border/50 transition-colors"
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
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono-tech font-bold bg-primary text-primary-foreground hover:opacity-90 transition-all shadow-md shadow-primary/20 hover:scale-105 active:scale-95"
          >
            Projects
            <ArrowUpRight size={13} />
          </a>

          <button
            className="md:hidden w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/70 border border-border/50 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden mt-2 max-w-5xl mx-auto rounded-3xl border border-border/80 bg-card/95 backdrop-blur-2xl p-4 shadow-2xl shadow-black/50">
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
                      ? "text-primary bg-primary/10 border border-primary/20 font-bold"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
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
