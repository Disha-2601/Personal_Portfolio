import { ArrowUpRight, FileText, Sparkles, Code2, Brain, Wrench } from "lucide-react";
import { PROFILE, SKILL_GROUPS } from "@/data/portfolio";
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
      className="relative px-6 sm:px-10 py-28 overflow-hidden"
    >
      <div aria-hidden className="grid-bg" />
      <div className="glow" style={{ width: 420, height: 420, background: "rgba(255,77,141,0.10)", top: "30%", left: "-160px" }} />

      <div className="relative max-w-[1320px] mx-auto z-10">
        {/* tag header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-sm text-[color:var(--accent)]">/about</span>
          <span className="flex-1 h-px bg-gradient-to-r from-[color:var(--accent)]/40 to-transparent" />
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Photo card */}
          <div className="lg:col-span-5">
            <div className="photo-card group" data-testid="about-photo">
              {/* name on top */}
              <div className="absolute inset-x-0 top-0 z-10 px-7 pt-7">
                <h3 className="font-display text-3xl sm:text-4xl uppercase text-[color:var(--accent)] leading-none">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 font-mono text-sm text-[color:var(--ink-dim)] tracking-wider">
                  AI / ML Student
                </p>
              </div>

              {/* image */}
              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: "55% 30%", transform: "scale(1.05)" }}
              />
              {/* top gradient for name readability */}
              <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0a0a0c]/85 via-[#0a0a0c]/40 to-transparent z-[2]" />
              {/* gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0c]/85 z-[2]" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-[28px] z-[3]" />

              {/* bottom info chip */}
              <div className="absolute left-5 right-5 bottom-5 z-10 flex items-center gap-3 p-3 rounded-2xl backdrop-blur-xl bg-black/55 border border-white/10">
                <div className="w-10 h-10 rounded-full bg-[color:var(--accent)] flex items-center justify-center font-display text-base text-[#0a0a0c]">
                  DG
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-xs text-[color:var(--accent)] truncate">@disha-gupta26</div>
                  <div className="text-sm leading-tight">Final Year Student</div>
                  <div className="text-[11px] text-[color:var(--ink-mute)] font-mono">From India</div>
                </div>
                <a
                  href="#contact"
                  data-testid="about-connect-btn"
                  className="px-3 py-2 rounded-lg border border-[color:var(--accent)]/60 text-[color:var(--accent)] text-xs font-medium hover:bg-[color:var(--accent)] hover:text-[#0a0a0c] transition whitespace-nowrap"
                >
                  Let&apos;s Connect
                </a>
              </div>
            </div>
          </div>

          {/* Right side text */}
          <div className="lg:col-span-7">
            <h2
              data-testid="about-headline"
              className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight"
            >
              A student who{" "}
              <span className="text-[color:var(--accent)]">cares about</span>{" "}
              <span className="text-[color:var(--accent)]">the details</span>
            </h2>

            <div className="mt-10 pl-5 border-l-2 border-[color:var(--accent)]/70">
              <p data-testid="about-paragraph-0" className="text-base sm:text-lg leading-relaxed text-[color:var(--ink-dim)]">
                Final-year B.Tech Computer Science student specializing in{" "}
                <span className="text-[color:var(--accent)] font-medium">Artificial Intelligence &amp; Machine Learning</span>,
                passionate about leveraging technology to build{" "}
                <span className="text-[color:var(--accent)] font-medium">intuitive, intelligent</span> full-stack applications.
              </p>
            </div>

            <div className="mt-8 card-soft p-6 sm:p-7 italic" data-testid="about-quote">
              <p className="text-base sm:text-lg leading-relaxed text-[color:var(--ink-dim)]">
                &ldquo;Curiosity drives how I approach technology — from solving coding problems to developing{" "}
                <span className="text-[color:var(--ink)] not-italic font-medium">intuitive, useful software</span>.
                I enjoy transforming abstract ideas into tangible, usable solutions.&rdquo;
              </p>
            </div>

            <p data-testid="about-paragraph-1" className="mt-8 text-base text-[color:var(--ink-dim)] leading-relaxed">
              My journey includes developing AI-powered solutions, full-stack web applications, and analytics-driven
              projects, while continuously exploring emerging technologies. I am always eager to learn, collaborate,
              and contribute to impactful projects that drive innovation.
            </p>

            {/* Interests */}
            <div className="mt-12">
              <h4 className="text-2xl font-display uppercase tracking-tight mb-5">Interests</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3" data-testid="about-interests">
                {INTERESTS.map((it) => (
                  <li key={it} className="flex items-center gap-3 text-[color:var(--ink-dim)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--accent)]" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-3 max-w-[520px]">
              <div className="card-soft p-5 tilt-card" data-reveal>
                <div className="font-display text-3xl text-[color:var(--accent)]">
                  <Counter to={3} suffix="+" />
                </div>
                <div className="text-xs text-[color:var(--ink-dim)] mt-1 font-mono uppercase tracking-wider">
                  Years coding
                </div>
              </div>
              <div className="card-soft p-5 tilt-card" data-reveal style={{ "--reveal-delay": "120ms" }}>
                <div className="font-display text-3xl text-[color:var(--accent)]">
                  <Counter to={10} suffix="+" />
                </div>
                <div className="text-xs text-[color:var(--ink-dim)] mt-1 font-mono uppercase tracking-wider">
                  Projects shipped
                </div>
              </div>
              <div className="card-soft p-5 tilt-card" data-reveal style={{ "--reveal-delay": "240ms" }}>
                <div className="font-display text-3xl text-[color:var(--accent)]">∞</div>
                <div className="text-xs text-[color:var(--ink-dim)] mt-1 font-mono uppercase tracking-wider">
                  Curiosity
                </div>
              </div>
            </div>

            <a
              href="#contact"
              data-testid="about-resume-btn"
              className="mt-10 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-[color:var(--accent)]/40 text-[color:var(--ink)] hover:bg-[color:var(--accent)] hover:text-[#0a0a0c] transition-all w-full sm:w-auto"
            >
              <FileText size={16} /> View Full Resume <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-32" id="skills">
          <div className="flex items-center gap-4 mb-12">
            <span className="font-mono text-sm text-[color:var(--accent)]">/stack</span>
            <span className="flex-1 h-px bg-gradient-to-r from-[color:var(--accent)]/40 to-transparent" />
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <h3 className="lg:col-span-7 font-display text-5xl sm:text-6xl uppercase leading-[0.95]" data-testid="skills-headline">
              Skills & <br />
              <span className="text-[color:var(--accent)]">Technologies</span>
            </h3>
            <p className="lg:col-span-5 text-[color:var(--ink-dim)] text-base leading-relaxed max-w-[420px]">
              A growing toolkit built through coursework, projects, internships, and continuous learning.
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILL_GROUPS.map((group, i) => {
              const icon = i === 0 || i === 2 ? Code2 : i === 1 ? Brain : i === 3 ? Wrench : Sparkles;
              const Icon = icon;
              return (
                <div
                  key={group.title}
                  data-testid={`skill-group-${i}`}
                  data-reveal
                  style={{ "--reveal-delay": `${i * 80}ms` }}
                  className="card-soft p-7 tilt-card"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-lg bg-[color:var(--accent)]/10 border border-[color:var(--accent)]/30 flex items-center justify-center">
                        <Icon size={16} className="text-[color:var(--accent)]" />
                      </span>
                      <h4 className="text-lg font-semibold">{group.title}</h4>
                    </div>
                    <span className="text-xs font-mono text-[color:var(--ink-mute)]">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((s) => (
                      <span key={s} className="pill" data-testid={`skill-${s.replace(/\s+/g, "-").toLowerCase()}`}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
