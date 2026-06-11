import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export const Projects = () => {
  return (
    <section
      id="work"
      data-testid="projects-section"
      className="relative px-6 sm:px-10 py-28 overflow-hidden"
    >
      <div className="glow" style={{ width: 500, height: 500, background: "rgba(94, 234, 212,0.10)", top: "5%", right: "-180px" }} />
      <div className="glow" style={{ width: 420, height: 420, background: "rgba(56, 189, 248,0.06)", bottom: "10%", left: "-160px" }} />

      <div className="relative max-w-[1320px] mx-auto z-10">
        <div className="section-tag mb-6">
          <span className="eyebrow">Featured Projects</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <h2
            className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase leading-none whitespace-nowrap"
            data-testid="projects-headline"
          >
            My <span className="text-[color:var(--accent)]">Work</span>
          </h2>
          <p className="text-[color:var(--ink-dim)] text-base leading-relaxed max-w-[440px]">
            A collection of projects demonstrating AI innovation, software development, and
            problem-solving skills.
          </p>
        </div>

        <div className="mt-20 space-y-24">
          {PROJECTS.map((p, idx) => (
            <ProjectCard key={p.title} project={p} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

const AUTO_MS = 4200;

const ProjectCard = ({ project, idx }) => {
  const num = String(idx + 1).padStart(2, "0");
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const wrapRef = useRef(null);
  const [inView, setInView] = useState(false);

  // Pause when offscreen
  useEffect(() => {
    if (!wrapRef.current) return;
    const obs = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting && e.intersectionRatio > 0.25),
      { threshold: [0, 0.25, 0.5] }
    );
    obs.observe(wrapRef.current);
    return () => obs.disconnect();
  }, []);

  // Auto-advance
  useEffect(() => {
    if (paused || !inView) return;
    const t = setInterval(() => {
      setActive((a) => (a + 1) % project.images.length);
    }, AUTO_MS);
    return () => clearInterval(t);
  }, [paused, inView, project.images.length]);

  const next = () => setActive((a) => (a + 1) % project.images.length);
  const prev = () =>
    setActive((a) => (a - 1 + project.images.length) % project.images.length);

  return (
    <article
      data-testid={`project-${idx}`}
      className="grid lg:grid-cols-12 gap-10 lg:gap-14"
    >
      {/* gallery */}
      <div className="lg:col-span-7 order-2 lg:order-1">
        <div
          ref={wrapRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="card-soft overflow-hidden p-0 relative group"
          data-testid={`project-gallery-${idx}`}
        >
          {/* Stage */}
          <div className="relative aspect-[16/10] bg-[color:var(--bg-card)] overflow-hidden">
            {project.images.map((img, i) => {
              const isActive = i === active;
              const cropTop = img.cropTop || 0;
              // We crop the top X% of the image, then scale so it fills the frame.
              const scale = 100 / (100 - cropTop); // e.g. cropTop 9 -> ~1.098
              return (
                <div
                  key={i}
                  className="absolute inset-0 transition-opacity duration-[1100ms] ease-out"
                  style={{ opacity: isActive ? 1 : 0 }}
                  aria-hidden={!isActive}
                  data-testid={`project-slide-${idx}-${i}`}
                >
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{
                      // crop chrome from the top via clip + compensate scale on wrapper
                      clipPath: cropTop ? `inset(${cropTop}% 0 0 0)` : "none",
                      transform: cropTop
                        ? `translateY(${-cropTop / 2}%) scale(${scale.toFixed(3)})`
                        : "none",
                      transformOrigin: "center top",
                    }}
                  >
                    <img
                      src={img.src}
                      alt={img.caption}
                      className={`w-full h-full object-cover ${
                        isActive ? "kenburns-on" : ""
                      }`}
                      style={{
                        objectPosition: img.focus || "center center",
                      }}
                      loading={i === 0 ? "eager" : "lazy"}
                    />
                  </div>
                </div>
              );
            })}

            {/* Top-left badge */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-[color:var(--ink)] bg-black/50 backdrop-blur px-3 py-1.5 rounded-full border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--accent)] animate-pulse" />
              Walkthrough · {active + 1} / {project.images.length}
            </div>

            {/* Arrows */}
            <button
              onClick={prev}
              data-testid={`project-prev-${idx}`}
              aria-label="Previous"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/40 backdrop-blur border border-white/10 flex items-center justify-center hover:bg-[color:var(--accent)] hover:text-[#0a0a0c] transition opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              data-testid={`project-next-${idx}`}
              aria-label="Next"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/40 backdrop-blur border border-white/10 flex items-center justify-center hover:bg-[color:var(--accent)] hover:text-[#0a0a0c] transition opacity-0 group-hover:opacity-100"
            >
              <ChevronRight size={18} />
            </button>

            {/* Caption */}
            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between gap-4">
              <p
                key={active}
                data-testid={`project-caption-${idx}`}
                className="text-xs sm:text-sm text-[color:var(--ink)] bg-black/50 backdrop-blur-md px-3 py-2 rounded-lg border border-white/10 max-w-[80%] animate-[reveal_500ms_ease_both]"
              >
                {project.images[active].caption}
              </p>
              {/* progress dots */}
              <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur px-2.5 py-2 rounded-full border border-white/10">
                {project.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    data-testid={`project-dot-${idx}-${i}`}
                    aria-label={`Slide ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === active
                        ? "w-7 bg-[color:var(--accent)]"
                        : "w-1.5 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Auto-advance progress */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 z-10">
              <div
                key={`${active}-${paused}-${inView}`}
                className={`h-full bg-[color:var(--accent)] ${
                  !paused && inView ? "auto-progress" : ""
                }`}
                style={{ animationDuration: `${AUTO_MS}ms` }}
              />
            </div>
          </div>

          {/* Thumbnails */}
          <div className="p-4 flex gap-3 overflow-x-auto border-t border-white/5 bg-black/20">
            {project.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                data-testid={`project-thumb-${idx}-${i}`}
                aria-label={img.caption}
                className={`relative shrink-0 w-28 h-16 rounded-md overflow-hidden border transition-all ${
                  active === i
                    ? "border-[color:var(--accent)] ring-2 ring-[color:var(--accent)]/30"
                    : "border-white/5 opacity-50 hover:opacity-100"
                }`}
              >
                <img
                  src={img.src}
                  alt=""
                  className="w-full h-full object-cover"
                  style={{
                    objectPosition: img.focus || "center center",
                    transform: img.cropTop
                      ? `translateY(${-img.cropTop / 2}%) scale(${(100 / (100 - img.cropTop)).toFixed(3)})`
                      : "none",
                    transformOrigin: "center top",
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* content */}
      <div className="lg:col-span-5 order-1 lg:order-2">
        <div className="flex items-start justify-between mb-4">
          <span className="eyebrow">{project.eyebrow}</span>
          <span className="font-mono text-xs text-[color:var(--ink-mute)]">{num}</span>
        </div>
        <h3 className="font-display text-4xl sm:text-5xl uppercase leading-[0.95]">
          {project.title}
        </h3>
        <p className="mt-6 text-[color:var(--ink-dim)] text-base leading-relaxed">
          {project.description}
        </p>

        <div className="mt-8">
          <div className="text-xs font-mono uppercase tracking-widest text-[color:var(--ink-mute)] mb-3">
            Tech Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="pill">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7">
          <div className="text-xs font-mono uppercase tracking-widest text-[color:var(--ink-mute)] mb-3">
            Tags
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="pill pill-accent">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 flex gap-3 flex-wrap">
          <a
            href={project.github || "https://github.com/Disha-2601"}
            target="_blank"
            rel="noreferrer"
            data-testid={`project-github-${idx}`}
            className="btn-ghost"
          >
            <Github size={16} /> View on GitHub
          </a>
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="btn-solid"
            data-testid={`project-live-${idx}`}
          >
            Live Demo <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </article>
  );
};
