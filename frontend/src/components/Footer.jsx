import { PROFILE } from "@/data/portfolio";

export const Footer = () => {
  return (
    <footer
      data-testid="site-footer"
      className="px-6 sm:px-10 py-12 border-t border-white/5"
    >
      <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="font-display text-xl uppercase">{PROFILE.name}</div>
          <div className="text-xs text-[color:var(--ink-mute)] font-mono uppercase tracking-widest mt-1">
            Designed & built with care · {new Date().getFullYear()}
          </div>
        </div>
        <div className="flex items-center gap-5 text-sm text-[color:var(--ink-dim)]">
          <a href={`mailto:${PROFILE.email}`} className="hover:text-[color:var(--ink)] transition">Email</a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-[color:var(--ink)] transition">GitHub</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-[color:var(--ink)] transition">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
};
