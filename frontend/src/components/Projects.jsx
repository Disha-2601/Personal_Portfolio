import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export const Projects = () => {
  return (
    <section
      id="work"
      data-testid="projects-section"
      className="relative px-6 sm:px-10 py-28"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="section-tag mb-8">
          <span className="eyebrow">Featured Projects</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <h2 className="lg:col-span-7 font-display text-5xl sm:text-7xl uppercase leading-[0.95]" data-testid="projects-headline">
            Featured <br />
            <span className="text-[color:var(--accent)]">Projects</span>
          </h2>
          <p className="lg:col-span-5 text-[color:var(--ink-dim)] text-base leading-relaxed max-w-[440px]">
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

const ProjectCard = ({ project, idx }) => {
  const num = String(idx + 1).padStart(2, "0");
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [hovered, setHovered] = useState(false);

  // autoplay when scrolled into view
  useEffect(() => {
    if (!videoRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;
        if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
          videoRef.current.play().catch(() => {});
        } else {
          videoRef.current.pause();
        }
      },
      { threshold: [0, 0.5, 1] }
    );
    obs.observe(videoRef.current);
    return () => obs.disconnect();
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) videoRef.current.play();
    else videoRef.current.pause();
  };

  const handleProgress = () => {
    const v = videoRef.current;
    if (!v) return;
    setProgress((v.currentTime / (v.duration || 1)) * 100);
  };

  const seek = (e) => {
    const v = videoRef.current;
    if (!v) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    v.currentTime = pct * v.duration;
  };

  return (
    <article
      data-testid={`project-${idx}`}
      className="grid lg:grid-cols-12 gap-10 lg:gap-14"
    >
      {/* video player */}
      <div className="lg:col-span-7 order-2 lg:order-1">
        <div
          ref={containerRef}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="card-soft overflow-hidden p-0 group relative"
        >
          <div className="relative aspect-[16/10] bg-[color:var(--bg-card)] overflow-hidden">
            <video
              ref={videoRef}
              src={project.video}
              poster={project.poster}
              muted={muted}
              loop
              playsInline
              preload="metadata"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onTimeUpdate={handleProgress}
              className="w-full h-full object-cover"
              data-testid={`project-video-${idx}`}
            />

            {/* play overlay when paused */}
            <button
              onClick={togglePlay}
              data-testid={`project-play-btn-${idx}`}
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                playing && !hovered ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
              style={{ background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.5))" }}
            >
              <span className="w-20 h-20 rounded-full bg-[color:var(--accent)] flex items-center justify-center text-[#0a0a0c] shadow-2xl shadow-pink-500/40 transition-transform group-hover:scale-110">
                {playing ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
              </span>
            </button>

            {/* top badge */}
            <div className="absolute top-4 left-4 font-mono text-[10px] tracking-widest uppercase text-[color:var(--ink)] bg-black/50 backdrop-blur px-3 py-1.5 rounded-full border border-white/10">
              ● LIVE DEMO
            </div>
            <button
              onClick={() => setMuted((m) => !m)}
              data-testid={`project-mute-btn-${idx}`}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur border border-white/10 flex items-center justify-center hover:bg-black/70 transition"
            >
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>

            {/* progress bar */}
            <div
              onClick={seek}
              className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/10 cursor-pointer"
            >
              <div
                className="h-full bg-[color:var(--accent)] transition-[width] duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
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
            href="https://github.com/Disha-2601"
            target="_blank"
            rel="noreferrer"
            data-testid={`project-github-${idx}`}
            className="btn-ghost"
          >
            <Github size={16} /> View on GitHub
          </a>
          <a href={project.link} className="btn-solid" data-testid={`project-live-${idx}`}>
            Live Demo <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </article>
  );
};
