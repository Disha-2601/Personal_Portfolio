import { ArrowUpRight, FileText } from "lucide-react";
import { PROFILE, SKILL_GROUPS } from "@/data/portfolio";
import { Counter } from "@/components/Interactive";
import { SkillIcon } from "@/components/SkillIcon";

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
      className="relative px-6 sm:px-10 pt-24 pb-20 overflow-hidden"
    >
      <div className="glow" style={{ width: 520, height: 520, background: "rgba(94, 234, 212,0.10)", top: "-10%", left: "-160px" }} />
      <div className="glow" style={{ width: 420, height: 420, background: "rgba(56, 189, 248,0.06)", top: "50%", right: "-140px" }} />
      <div className="glow" style={{ width: 480, height: 480, background: "rgba(94, 234, 212,0.08)", bottom: "-80px", left: "30%" }} />

      <div className="relative max-w-[1320px] mx-auto z-10">
        {/* Section header — single line */}
        <div className="section-tag mb-6">
          <span className="eyebrow">About Me</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <h2
            className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase leading-none whitespace-nowrap"
            data-testid="about-headline"
          >
            About <span className="text-[color:var(--accent)]">Me</span>
          </h2>
          <p className="text-[color:var(--ink-dim)] text-base leading-relaxed max-w-[420px]">
            Builder at heart — exploring AI, software and product design to ship work that
            feels effortless to use.
          </p>
        </div>

        {/* Main row */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Photo card (smaller, compact) */}
          <div className="lg:col-span-4">
            <div className="photo-card group" data-testid="about-photo">
              <div className="absolute inset-x-0 top-0 z-10 px-5 pt-4">
                <h3 className="font-display text-xl sm:text-2xl uppercase text-[color:var(--accent)] leading-none">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[color:var(--ink-dim)] tracking-wider">
                  AI / ML Student
                </p>
              </div>

              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: "55% 38%", transform: "scale(1.15)", transformOrigin: "55% 38%" }}
              />
              <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0a0a0c]/90 via-[#0a0a0c]/40 to-transparent z-[2]" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0c]/85 z-[2]" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-[24px] z-[3]" />

              <div className="absolute left-3 right-3 bottom-3 z-10 flex items-center gap-2.5 p-2 rounded-xl backdrop-blur-xl bg-black/55 border border-white/10">
                <div className="w-8 h-8 rounded-full bg-[color:var(--accent)] flex items-center justify-center font-display text-xs text-[#0a0a0c]">
                  DG
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-[10px] text-[color:var(--accent)] truncate">
                    @disha-gupta26
                  </div>
                  <div className="text-[10px] text-[color:var(--ink-mute)] font-mono">From India</div>
                </div>
                <a
                  href="#contact"
                  data-testid="about-connect-btn"
                  className="px-2.5 py-1.5 rounded-md border border-[color:var(--accent)]/60 text-[color:var(--accent)] text-[10px] font-medium hover:bg-[color:var(--accent)] hover:text-[#0a0a0c] transition whitespace-nowrap"
                >
                  Let&apos;s Connect
                </a>
              </div>
            </div>
          </div>

          {/* Right content (lean & airy) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Quote */}
            <div className="card-soft p-6 italic" data-testid="about-quote">
              <p className="text-base sm:text-lg leading-relaxed text-[color:var(--ink-dim)]">
                &ldquo;Curiosity drives how I approach technology — from solving coding
                problems to developing intuitive, useful software. I enjoy transforming
                abstract ideas into tangible, usable solutions.&rdquo;
              </p>
            </div>

            {/* Bio — condensed to two paragraphs with highlights */}
            <div
              className="space-y-4 text-[color:var(--ink-dim)] text-base leading-relaxed"
              data-testid="about-content"
            >
              <p data-testid="about-paragraph-0">
                I&apos;m a{" "}
                <span className="text-[color:var(--ink)] font-semibold">B.Tech CS student</span>{" "}
                specializing in{" "}
                <span className="text-[color:var(--accent)] font-semibold">
                  Artificial Intelligence &amp; Machine Learning
                </span>
                . I love building{" "}
                <span className="text-[color:var(--accent)] font-semibold">AI-powered</span>{" "}
                full-stack apps that turn{" "}
                <span className="text-[color:var(--accent)] font-semibold">
                  data into delightful experiences
                </span>
                .
              </p>
              <p data-testid="about-paragraph-1">
                Beyond code I care about{" "}
                <span className="text-[color:var(--ink)] font-semibold">product thinking</span>,{" "}
                <span className="text-[color:var(--ink)] font-semibold">problem-solving</span>
                , and contributing to{" "}
                <span className="text-[color:var(--accent)] font-semibold">impactful projects</span>{" "}
                that make a difference.
              </p>
            </div>

            {/* Interests as inline pills */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-[0.3em] text-[color:var(--ink-mute)] mb-3">
                Interests
              </h4>
              <div className="flex flex-wrap gap-2" data-testid="about-interests">
                {INTERESTS.map((it) => (
                  <span key={it} className="pill pill-accent">
                    {it}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats + Resume */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="card-soft px-5 py-3 flex items-center gap-3" data-reveal>
                <div className="font-display text-2xl text-[color:var(--accent)] leading-none">
                  24/7
                </div>
                <div className="text-[11px] text-[color:var(--ink-dim)] font-mono uppercase tracking-wider leading-tight">
                  Curiosity
                </div>
              </div>
              <div
                className="card-soft px-5 py-3 flex items-center gap-3"
                data-reveal
                style={{ "--reveal-delay": "120ms" }}
              >
                <div className="font-display text-2xl text-[color:var(--accent)] leading-none">
                  <Counter to={100} suffix="%" />
                </div>
                <div className="text-[11px] text-[color:var(--ink-dim)] font-mono uppercase tracking-wider leading-tight">
                  Commitment <br />
                  to Growth
                </div>
              </div>
              <div
                className="card-soft px-5 py-3 flex items-center gap-3"
                data-reveal
                style={{ "--reveal-delay": "240ms" }}
              >
                <div className="font-display text-2xl text-[color:var(--accent)] leading-none">
                  ∞
                </div>
                <div className="text-[11px] text-[color:var(--ink-dim)] font-mono uppercase tracking-wider leading-tight">
                  Learning
                </div>
              </div>
              <a
                href="#contact"
                data-testid="about-resume-btn"
                className="ml-auto inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[color:var(--accent)]/40 text-[color:var(--ink)] text-sm hover:bg-[color:var(--accent)] hover:text-[#0a0a0c] transition-all"
              >
                <FileText size={14} /> Full Resume <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Skills section */}
        <div className="mt-40 lg:mt-44" id="skills">
          <div className="section-tag mb-6">
            <span className="eyebrow">Technical Strengths</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <h3
              className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase leading-none whitespace-nowrap"
              data-testid="skills-headline"
            >
              Skills &amp; <span className="text-[color:var(--accent)]">Technologies</span>
            </h3>
            <p className="text-[color:var(--ink-dim)] text-base leading-relaxed max-w-[420px]">
              A growing toolkit built through coursework, projects, internships, and
              continuous learning.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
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
                      className="pill inline-flex items-center gap-2"
                      data-testid={`skill-${s.replace(/\s+/g, "-").toLowerCase()}`}
                    >
                      <SkillIcon name={s} size={14} />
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
