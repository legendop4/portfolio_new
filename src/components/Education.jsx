import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-t border-white/[0.06] py-24 md:py-36">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Academic Background
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.22] tracking-[-0.02em] text-foreground md:text-5xl">
            Education <em className="font-serif-display pr-[0.06em] font-medium italic tracking-normal">& Foundation</em>
          </h2>
        </div>

        <div className="mt-14 space-y-6">
          {portfolioData.education.map((edu, idx) => (
            <div
              key={idx}
              className="glass-panel flex flex-col justify-between gap-6 rounded-2xl p-6 transition-all hover:border-white/20 md:flex-row md:items-center"
            >
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.06] text-[var(--gradient-2)]">
                  <GraduationCap className="size-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {edu.degree}
                  </h3>
                  <div className="mt-1 text-sm font-medium text-foreground/80">
                    {edu.institution}
                  </div>
                  <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-muted-foreground">
                    {edu.highlights}
                  </p>
                </div>
              </div>

              <div className="flex flex-row items-center justify-between border-t border-white/[0.06] pt-4 md:flex-col md:items-end md:border-t-0 md:pt-0">
                <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <Calendar className="size-3.5" />
                  {edu.duration}
                </span>
                <span className="mt-1 inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-bold text-emerald-400">
                  {edu.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
