import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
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
  const [activeImg, setActiveImg] = useState(0);
  const num = String(idx + 1).padStart(2, "0");

  return (
    <article
      data-testid={`project-${idx}`}
      className="grid lg:grid-cols-12 gap-10 lg:gap-14"
    >
      {/* image gallery */}
      <div className="lg:col-span-7 order-2 lg:order-1">
        <div className="card-soft overflow-hidden p-0">
          <div className="relative aspect-[16/10] bg-[color:var(--bg-card)] overflow-hidden">
            <img
              src={project.images[activeImg]}
              alt={`${project.title} screen ${activeImg + 1}`}
              className="w-full h-full object-cover transition-opacity duration-500"
              data-testid={`project-image-${idx}-${activeImg}`}
            />
            <div className="absolute top-4 left-4 font-mono text-xs text-[color:var(--ink-dim)] bg-black/40 backdrop-blur px-3 py-1.5 rounded-full border border-white/10">
              {activeImg + 1} / {project.images.length}
            </div>
          </div>
          <div className="p-4 flex gap-3 overflow-x-auto border-t border-white/5">
            {project.images.map((src, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                data-testid={`project-thumb-${idx}-${i}`}
                className={`relative shrink-0 w-24 h-16 rounded-md overflow-hidden border transition-all ${
                  activeImg === i
                    ? "border-[color:var(--accent)]"
                    : "border-white/5 opacity-60 hover:opacity-100"
                }`}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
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
