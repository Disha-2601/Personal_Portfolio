import { PROFILE, ABOUT_PARAGRAPHS, SKILL_GROUPS } from "@/data/portfolio";
import { Counter } from "@/components/Interactive";

export const About = () => {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative px-6 sm:px-10 py-28 dotted-bg"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: photo */}
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <div className="section-tag mb-8">
                <span className="eyebrow">About Me</span>
              </div>
              <div className="photo-frame aspect-[4/5] max-w-[440px]" data-testid="about-photo">
                <img
                  src={PROFILE.photo}
                  alt="Disha Gupta"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "55% 60%", transform: "scale(1.35)", transformOrigin: "55% 60%", filter: "saturate(0.95) contrast(1.05)" }}
                />
                <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between">
                  <div>
                    <div className="font-display text-2xl uppercase leading-none">{PROFILE.name}</div>
                    <div className="mt-1 text-xs text-[color:var(--ink-dim)] font-mono tracking-widest uppercase">
                      AI / ML · Builder
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-[color:var(--accent)] flex items-center justify-center text-[color:var(--accent)] text-sm">
                    DG
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: text */}
          <div className="lg:col-span-7 lg:pt-14">
            <h2
              data-testid="about-headline"
              className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95]"
            >
              About <span className="text-[color:var(--accent)]">Me</span>
            </h2>

            <div className="mt-10 space-y-6 text-[color:var(--ink-dim)] text-base sm:text-lg leading-relaxed max-w-[640px]">
              {ABOUT_PARAGRAPHS.map((p, i) => (
                <p key={i} data-testid={`about-paragraph-${i}`}>
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 max-w-[520px]">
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
          </div>
        </div>

        {/* Skills */}
        <div className="mt-32" id="skills">
          <div className="section-tag mb-8">
            <span className="eyebrow">Technical Strengths</span>
          </div>
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <h3 className="lg:col-span-7 font-display text-5xl sm:text-6xl uppercase leading-[0.95]" data-testid="skills-headline">
              Skills & <br />
              <span className="text-[color:var(--accent)]">Technologies</span>
            </h3>
            <p className="lg:col-span-5 text-[color:var(--ink-dim)] text-base leading-relaxed max-w-[420px]">
              A growing toolkit built through coursework, projects, internships, and continuous
              learning.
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
                    <span key={s} className="pill" data-testid={`skill-${s.replace(/\s+/g, "-").toLowerCase()}`}>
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
