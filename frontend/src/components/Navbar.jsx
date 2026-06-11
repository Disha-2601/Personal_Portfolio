import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

const sections = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

export const Navbar = () => {
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const offsets = sections.map((s) => {
        const el = document.getElementById(s.id);
        return { id: s.id, top: el ? el.getBoundingClientRect().top : Infinity };
      });
      const current = offsets
        .filter((o) => o.top - 120 <= 0)
        .sort((a, b) => b.top - a.top)[0];
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-[rgba(10,10,12,0.7)] border-b border-white/5" : ""
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">
        <button
          data-testid="brand-mark"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 group"
        >
          <span className="font-display text-2xl tracking-tight" style={{ color: "var(--ink)" }}>
            {PROFILE.initials}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--accent)] group-hover:scale-125 transition-transform" />
        </button>

        <div className="hidden md:flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/5 bg-white/[0.02]">
          <span className="w-2 h-2 rounded-full bg-[color:var(--accent)] animate-pulse" />
          <span className="text-xs text-[color:var(--ink-dim)]" data-testid="status-indicator">
            {PROFILE.status}
          </span>
        </div>

        <nav className="flex items-center gap-7">
          {sections.map((s) => (
            <button
              key={s.id}
              data-testid={`nav-link-${s.id}`}
              onClick={() => scrollTo(s.id)}
              className={`nav-link ${active === s.id ? "active" : ""}`}
            >
              {s.label}
            </button>
          ))}
          <button
            data-testid="nav-resume-btn"
            onClick={() => scrollTo("contact")}
            className="btn-ghost hidden sm:inline-flex"
          >
            Resume
          </button>
        </nav>
      </div>
    </header>
  );
};
