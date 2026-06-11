import { ArrowUpRight, FileText } from "lucide-react";
import { PROFILE, ABOUT_PARAGRAPHS, SKILL_GROUPS } from "@/data/portfolio";
import { Counter } from "@/components/Interactive";

const INTERESTS = [
  "AI & Machine Learning",
  "Full Stack Development",
  "Product Thinking",
  "Data-Driven Problem Solving",
];

export const About = () => {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative px-6 sm:px-10 pt-20 pb-16 overflow-hidden"
    >
      <div aria-hidden className="grid-bg" />
      <div
        className="glow"
        style={{
          width: 420,
          height: 420,
          background: "rgba(255,77,141,0.10)",
          top: "30%",
          left: "-160px",
        }}
      />

      <div className="relative max-w-[1320px] mx-auto z-10">
        {/* tag header */}
        <div className="flex items-center gap-4 mb-8">
          <span className="font-mono text-sm text-[color:var(--accent)]">/about</span>
          <span className="flex-1 h-px bg-gradient-to-r from-[color:var(--accent)]/40 to-transparent" />
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Photo card */}
          <div className="lg:col-span-5">
            <div className="photo-card group" data-testid="about-photo">
              <div className="absolute inset-x-0 top-0 z-10 px-6 pt-5">
                <h3 className="font-display text-2xl sm:text-3xl uppercase text-[color:var(--accent)] leading-none">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-[color:var(--ink-dim)] tracking-wider">
                  AI / ML Student
                </p>
              </div>

              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: "55% 30%", transform: "scale(1.05)" }}
              />
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0a0a0c]/90 via-[#0a0a0c]/40 to-transparent z-[2]" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0c]/85 z-[2]" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-[24px] z-[3]" />

              {/* bottom info chip */}
              <div className="absolute left-4 right-4 bottom-4 z-10 flex items-center gap-3 p-2.5 rounded-xl backdrop-blur-xl bg-black/55 border border-white/10">
                <div className="w-9 h-9 rounded-full bg-[color:var(--accent)] flex items-center justify-center font-display text-sm text-[#0a0a0c]">
                  DG
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-[11px] text-[color:var(--accent)] truncate">
                    @disha-gupta26
                  </div>
                  <div className="text-[10px] text-[color:var(--ink-mute)] font-mono">
                    From India
                  </div>
                </div>
                <a
                  href="#contact"
                  data-testid="about-connect-btn"
                  className="px-3 py-1.5 rounded-lg border border-[color:var(--accent)]/60 text-[color:var(--accent)] text-[11px] font-medium hover:bg-[color:var(--accent)] hover:text-[#0a0a0c] transition whitespace-nowrap"
                >
                  Let&apos;s Connect
                </a>
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="lg:col-span-7">
            {/* Italic quote box */}
            <div className="card-soft p-5 sm:p-6 italic" data-testid="about-quote">
              <p className="text-sm sm:text-base leading-relaxed text-[color:var(--ink-dim)]">
                &ldquo;Curiosity drives how I approach technology — from solving coding
                problems to developing intuitive, useful software. I enjoy transforming
                abstract ideas into tangible, usable solutions.&rdquo;
              </p>
            </div>

            {/* About paragraphs (restored from earlier) */}
            <div className="mt-6 space-y-4 text-[color:var(--ink-dim)] text-sm sm:text-base leading-relaxed">
              {ABOUT_PARAGRAPHS.map((p, i) => (
                <p key={i} data-testid={`about-paragraph-${i}`}>
                  {p}
                </p>
              ))}
            </div>

            {/* Interests */}
            <div className="mt-6">
              <h4 className="text-base font-mono uppercase tracking-[0.2em] text-[color:var(--ink-dim)] mb-3">
                Interests
              </h4>
              <ul
                className="grid grid-cols-2 gap-x-6 gap-y-2"
                data-testid="about-interests"
              >
                {INTERESTS.map((it) => (
                  <li
                    key={it}
                    className="flex items-center gap-3 text-sm text-[color:var(--ink-dim)]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--accent)] shrink-0" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stats + Resume row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="card-soft px-4 py-2.5 flex items-center gap-3" data-reveal>
                <div className="font-display text-xl text-[color:var(--accent)]">
                  <Counter to={3} suffix="+" />
                </div>
                <div className="text-[11px] text-[color:var(--ink-dim)] font-mono uppercase tracking-wider">
                  Years <br /> coding
                </div>
              </div>
              <div
                className="card-soft px-4 py-2.5 flex items-center gap-3"
                data-reveal
                style={{ "--reveal-delay": "120ms" }}
              >
                <div className="font-display text-xl text-[color:var(--accent)]">
                  <Counter to={10} suffix="+" />
                </div>
                <div className="text-[11px] text-[color:var(--ink-dim)] font-mono uppercase tracking-wider">
                  Projects <br /> shipped
                </div>
              </div>
              <div
                className="card-soft px-4 py-2.5 flex items-center gap-3"
                data-reveal
                style={{ "--reveal-delay": "240ms" }}
              >
                <div className="font-display text-xl text-[color:var(--accent)]">∞</div>
                <div className="text-[11px] text-[color:var(--ink-dim)] font-mono uppercase tracking-wider">
                  Curiosity
                </div>
              </div>
              <a
                href="#contact"
                data-testid="about-resume-btn"
                className="ml-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[color:var(--accent)]/40 text-[color:var(--ink)] text-sm hover:bg-[color:var(--accent)] hover:text-[#0a0a0c] transition-all"
              >
                <FileText size={14} /> Full Resume <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Skills section — original simple layout */}
        <div className="mt-32" id="skills">
          <div className="section-tag mb-8">
            <span className="eyebrow">Technical Strengths</span>
          </div>
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <h3
              className="lg:col-span-7 font-display text-5xl sm:text-6xl uppercase leading-[0.95]"
              data-testid="skills-headline"
            >
              Skills & <br />
              <span className="text-[color:var(--accent)]">Technologies</span>
            </h3>
            <p className="lg:col-span-5 text-[color:var(--ink-dim)] text-base leading-relaxed max-w-[420px]">
              A growing toolkit built through coursework, projects, internships, and
              continuous learning.
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILL_GROUPS.map((group, i) => (
              <div
                key={group.title}
                data-testid={`skill-group-${i}`}
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` }}
                className="card-soft p-7 tilt-card"
              >
                <div className="flex items-center justify-between mb-5">
                  <h4 className="text-lg font-semibold">{group.title}</h4>
                  <span className="text-xs font-mono text-[color:var(--ink-mute)]">
                    0{i + 1}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <span
                      key={s}
                      className="pill"
                      data-testid={`skill-${s.replace(/\s+/g, "-").toLowerCase()}`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
