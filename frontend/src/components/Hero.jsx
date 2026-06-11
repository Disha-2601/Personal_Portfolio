import { ArrowDownRight, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Magnetic } from "@/components/Interactive";

export const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative pt-36 pb-32 px-6 sm:px-10 overflow-hidden"
    >
      <div className="glow" style={{ width: 480, height: 480, background: "rgba(255,77,141,0.18)", top: -120, right: -120 }} />
      <div className="glow" style={{ width: 360, height: 360, background: "rgba(120,80,255,0.10)", bottom: -120, left: -80 }} />

      <div className="relative max-w-[1320px] mx-auto z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <div className="reveal section-tag mb-8">
              <span className="eyebrow">Portfolio · 2026</span>
            </div>

            <h1
              data-testid="hero-headline"
              className="reveal reveal-d1 font-display text-[clamp(3rem,9vw,9rem)] leading-[0.92] uppercase"
            >
              Disha
              <br />
              <span className="text-[color:var(--accent)]">Gupta</span>
              <span className="caret" />
            </h1>

            <p
              data-testid="hero-tagline"
              className="reveal reveal-d2 mt-8 max-w-[640px] text-base sm:text-lg text-[color:var(--ink-dim)] leading-relaxed"
            >
              {PROFILE.heroLine}
            </p>

            <div className="reveal reveal-d3 mt-10 flex flex-wrap items-center gap-4">
              <Magnetic strength={0.3}>
                <button
                  data-testid="hero-cta-work"
                  onClick={() => scrollTo("work")}
                  className="btn-solid"
                >
                  See selected work <ArrowDownRight size={18} />
                </button>
              </Magnetic>
              <Magnetic strength={0.25}>
                <button
                  data-testid="hero-cta-contact"
                  onClick={() => scrollTo("contact")}
                  className="btn-ghost"
                >
                  Get in touch
                </button>
              </Magnetic>
            </div>
          </div>

          <div className="lg:col-span-4 reveal reveal-d4">
            <div className="flex lg:flex-col items-start lg:items-end gap-6">
              <div className="flex flex-col gap-3 text-sm">
                <a
                  data-testid="hero-email"
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center gap-3 text-[color:var(--ink-dim)] hover:text-[color:var(--ink)] transition-colors"
                >
                  <Mail size={16} className="text-[color:var(--accent)]" /> {PROFILE.email}
                </a>
                <a
                  data-testid="hero-github"
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 text-[color:var(--ink-dim)] hover:text-[color:var(--ink)] transition-colors"
                >
                  <Github size={16} className="text-[color:var(--accent)]" /> github.com/Disha-2601
                </a>
                <a
                  data-testid="hero-linkedin"
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 text-[color:var(--ink-dim)] hover:text-[color:var(--ink)] transition-colors"
                >
                  <Linkedin size={16} className="text-[color:var(--accent)]" /> in/disha-gupta26
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* marquee strip */}
        <div className="reveal reveal-d5 mt-24 border-t border-b border-white/5 py-5 overflow-hidden">
          <div className="marquee-track">
            {[...Array(2)].flatMap((_, i) =>
              [
                "Artificial Intelligence",
                "Machine Learning",
                "Full Stack Development",
                "Data Analytics",
                "Product Thinking",
                "AI Integrations",
                "Problem Solving",
              ].map((t, j) => (
                <span
                  key={`${i}-${j}`}
                  className="font-display text-2xl sm:text-3xl uppercase text-[color:var(--ink-mute)] flex items-center gap-12"
                >
                  {t}
                  <span className="w-2 h-2 rounded-full bg-[color:var(--accent)]" />
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
