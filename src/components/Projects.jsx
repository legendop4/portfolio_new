import React from 'react';
import { ArrowUpRight, Github, Eye } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { playClickFx, playHoverFx } from '../utils/audio';

export default function Projects({ setSelectedProject }) {
  return (
    <section id="projects" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Selected work
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.22] tracking-[-0.02em] text-foreground md:text-5xl">
            Things I have <em className="font-serif-display pr-[0.06em] font-medium italic tracking-normal">shipped</em>
          </h2>
          <p className="font-serif-display mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            Operational security labs, threat detection pipelines, and vulnerability toolkits. All documented.
          </p>
        </div>

        {/* Projects List */}
        <div className="mt-16 flex flex-col gap-24 md:mt-24 md:gap-36">
          {portfolioData.projects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <article key={project.id} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                {/* Browser Frame Mockup */}
                <div className={`md:col-span-7 ${isEven ? '' : 'md:order-2'}`}>
                  <div className="group rounded-[1.75rem] border border-white/[0.06] bg-white/[0.03] p-2 shadow-[0_24px_60px_-32px_rgb(0_0_0/0.35)]">
                    <div className="overflow-hidden rounded-[calc(1.75rem-0.5rem)] border border-white/[0.06] bg-[var(--background)]">
                      {/* Browser Bar */}
                      <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.03] px-4 py-2.5">
                        <span className="size-2.5 rounded-full bg-foreground/15" />
                        <span className="size-2.5 rounded-full bg-foreground/15" />
                        <span className="size-2.5 rounded-full bg-foreground/15" />
                        <span className="ml-3 hidden truncate text-[11px] text-muted-foreground/70 sm:block font-mono">
                          {project.urlDisplay}
                        </span>
                      </div>

                      {/* Project Visual Preview Area */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#0e1020] via-[#0a0c14] to-[#12061e] p-6 flex flex-col justify-between transition-transform duration-700 group-hover:scale-[1.02]">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(108,140,255,0.06),transparent_60%)] pointer-events-none" />

                        <div className="flex items-center justify-between z-10">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-medium text-foreground/80 border border-white/[0.08]">
                            {project.category}
                          </span>
                        </div>

                        <div className="z-10 my-auto py-4">
                          <h4 className="font-display text-2xl font-bold text-white md:text-3xl">
                            {project.title}
                          </h4>
                          <p className="mt-2 text-[11px] text-muted-foreground max-w-md">
                            {project.imagePlaceholder}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2 z-10">
                          {project.technologies.slice(0, 5).map((tech) => (
                            <span key={tech} className="rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px] text-foreground/70 border border-white/[0.06]">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Details Column */}
                <div className={`md:col-span-5 ${isEven ? '' : 'md:order-1'}`}>
                  <h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-muted-foreground">
                    {project.tagline}
                  </p>

                  <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  {/* Bullet points with gradient accent bar */}
                  <ul className="mt-6 space-y-2.5">
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                        <span aria-hidden="true" className="mt-[0.55em] h-px w-5 shrink-0 gradient-bar-accent" />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {/* Tech Badges */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map(tech => (
                      <span key={tech} className="rounded-full border border-white/[0.08] px-3 py-1 text-xs font-medium text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => { playClickFx(); setSelectedProject(project); }}
                      onMouseEnter={playHoverFx}
                      className="group inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-black hover:bg-white/90 active:scale-[0.97] transition-transform duration-150"
                    >
                      Architecture & Details
                      <ArrowUpRight className="size-4" />
                    </button>

                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                      onMouseEnter={playHoverFx} onClick={playClickFx}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-white/[0.1] bg-[var(--background)] px-5 text-sm font-medium hover:bg-white/[0.05] active:scale-[0.97] transition-transform duration-150">
                      <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="size-4">
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                      </svg>
                      GitHub
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* "More on GitHub" CTA (matching reference) */}
        <div className="mt-20 flex justify-center md:mt-28">
          <span className="conic-border-glow">
            <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer"
              onMouseEnter={playHoverFx} onClick={playClickFx}
              className="relative inline-flex h-12 items-center gap-2 rounded-full border-transparent bg-[var(--background)] px-6 text-[15px] font-medium text-foreground hover:bg-[var(--background)]/90 active:scale-[0.97] transition-[transform,background-color] duration-150">
              More on GitHub
              <ArrowUpRight className="size-4" />
            </a>
          </span>
        </div>
      </div>
    </section>
  );
}
