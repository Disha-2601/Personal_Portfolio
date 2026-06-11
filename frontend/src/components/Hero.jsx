import { useEffect, useState } from "react";
import { ArrowRight, Github, Linkedin, Mail, Quote, Code2 } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Magnetic } from "@/components/Interactive";

const TYPE_TEXT = "Building intelligent solutions.";

const Typewriter = ({ text, speed = 70, startDelay = 600 }) => {
  const [out, setOut] = useState("");
  useEffect(() => {
    let i = 0;
    let timer;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        i += 1;
        setOut(text.slice(0, i));
        if (i >= text.length) clearInterval(timer);
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [text, speed, startDelay]);
  return (
    <span data-testid="hero-typewriter">
      {out}
      <span className="caret" />
    </span>
  );
};

export const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative pt-32 pb-24 px-6 sm:px-10 overflow-hidden"
    >
      <div aria-hidden className="grid-bg" />
      <div className="glow" style={{ width: 520, height: 520, background: "rgba(255,77,141,0.16)", top: -160, right: -140 }} />
      <div className="glow" style={{ width: 360, height: 360, background: "rgba(180,80,255,0.07)", bottom: -120, left: -80 }} />

      {/* floating glyphs */}
      <div aria-hidden className="absolute inset-0 pointer-events-none z-[1] overflow-hidden">
        <span className="floating-glyph" style={{ top: "30%", left: "8%", fontSize: "8rem", animationDelay: "0s" }}>{"{ }"}</span>
        <span className="floating-glyph" style={{ top: "55%", left: "44%", fontSize: "9rem", animationDelay: "-3s" }}>&lt;/&gt;</span>
        <span className="floating-glyph" style={{ top: "20%", right: "32%", fontSize: "5rem", animationDelay: "-5s" }}>;</span>
        <span className="floating-glyph" style={{ bottom: "10%", left: "22%", fontSize: "6rem", animationDelay: "-7s" }}>( )</span>
      </div>

      <div className="relative max-w-[1320px] mx-auto z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* LEFT */}
          <div className="lg:col-span-8">
            {/* code line — slightly larger */}
            <div
              className="reveal font-mono text-base sm:text-lg lg:text-xl mb-7"
              data-testid="hero-code-line"
            >
              <span className="text-[color:var(--accent)]">const</span>{" "}
              <span className="text-[color:var(--ink)]">student</span>{" "}
              <span className="text-[color:var(--ink-mute)]">=</span>{" "}
              <span className="text-[color:var(--ink)]">&quot;{PROFILE.name}&quot;</span>
              <span className="text-[color:var(--ink-mute)]">;</span>
            </div>

            {/* Title — smaller, single line */}
            <h1
              data-testid="hero-headline"
              className="reveal reveal-d1 font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] uppercase tracking-tight whitespace-nowrap"
            >
              AI / ML Student
            </h1>

            {/* Typewriter sub-headline — single line, smaller */}
            <h2
              data-testid="hero-subheadline"
              className="reveal reveal-d2 mt-3 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1] tracking-tight whitespace-nowrap"
              style={{ color: "rgba(245,243,239,0.55)" }}
            >
              <Typewriter text={TYPE_TEXT} />
            </h2>

            <p
              data-testid="hero-tagline"
              className="reveal reveal-d3 mt-9 max-w-[620px] text-base sm:text-lg text-[color:var(--ink-dim)] leading-relaxed"
            >
              {PROFILE.heroLine}
            </p>

            <div className="reveal reveal-d4 mt-9 flex flex-wrap items-center gap-4">
              <Magnetic strength={0.3}>
                <button
                  data-testid="hero-cta-work"
                  onClick={() => scrollTo("work")}
                  className="btn-solid"
                >
                  View Projects <ArrowRight size={18} />
                </button>
              </Magnetic>
              <Magnetic strength={0.25}>
                <button
                  data-testid="hero-cta-contact"
                  onClick={() => scrollTo("contact")}
                  className="btn-ghost-outline"
                >
                  Get in Touch
                </button>
              </Magnetic>
              <span className="hidden sm:inline font-mono text-xs text-[color:var(--ink-mute)] ml-3 tracking-wider">
                // student &nbsp;//&nbsp; builder &nbsp;//&nbsp; problem-solver
              </span>
            </div>

            <div className="reveal reveal-d5 mt-12 flex flex-col gap-3 text-sm">
              <a
                data-testid="hero-email"
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-3 text-[color:var(--ink-dim)] hover:text-[color:var(--ink)] transition-colors w-fit"
              >
                <Mail size={16} className="text-[color:var(--accent)] shrink-0" />
                <span className="link-underline">{PROFILE.email}</span>
              </a>
              <a
                data-testid="hero-github"
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-[color:var(--ink-dim)] hover:text-[color:var(--ink)] transition-colors w-fit"
              >
                <Github size={16} className="text-[color:var(--accent)] shrink-0" />
                <span className="link-underline">github.com/Disha-2601</span>
              </a>
              <a
                data-testid="hero-linkedin"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-[color:var(--ink-dim)] hover:text-[color:var(--ink)] transition-colors w-fit"
              >
                <Linkedin size={16} className="text-[color:var(--accent)] shrink-0" />
                <span className="link-underline">/disha-gupta26</span>
              </a>
            </div>
          </div>

          {/* RIGHT - sticky note */}
          <div className="lg:col-span-4 reveal reveal-d3 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="sticky-note rotate-[3deg] hover:rotate-[1deg] transition-transform duration-300">
                <Quote size={22} className="text-[#0a0a0c] mb-3" />
                <p className="font-display text-3xl leading-tight uppercase text-[#0a0a0c]">Curiosity in.</p>
                <p className="font-display text-3xl leading-tight uppercase text-[#0a0a0c]">Products out.</p>
                <div className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[#0a0a0c]/70">
                  <span className="w-6 h-px bg-[#0a0a0c]/70" /> Coding Mantra
                </div>
                <div className="absolute -right-9 top-10 flex flex-col gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-[color:var(--accent)]" />
                  <span className="w-3 h-3 rounded-full bg-white/20" />
                  <span className="w-3 h-3 rounded-full bg-white/10" />
                </div>
              </div>
              <div className="absolute -left-6 -top-6 w-12 h-12 rounded-xl bg-[color:var(--bg-card)] border border-white/10 flex items-center justify-center rotate-[-12deg] shadow-xl">
                <Code2 size={20} className="text-[color:var(--accent)]" />
              </div>
            </div>
          </div>
        </div>

        {/* marquee */}
        <div className="reveal reveal-d5 mt-20 border-t border-b border-white/5 py-5 overflow-hidden">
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
