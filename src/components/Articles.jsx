import React from 'react';
import { ArrowUpRight, Quote, BookOpen } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { playClickFx, playHoverFx } from '../utils/audio';

// Tag color map for variety
const TAG_COLORS = {
  'Malware Analysis': 'bg-red-500/10 text-red-400',
  'VBA Macros': 'bg-orange-500/10 text-orange-400',
  'OLEDump': 'bg-amber-500/10 text-amber-400',
  'FLARE-VM': 'bg-yellow-500/10 text-yellow-400',
  'REMnux': 'bg-lime-500/10 text-lime-400',
  'Procmon': 'bg-green-500/10 text-green-400',
  'Wireshark': 'bg-teal-500/10 text-teal-400',
  'FLOSS': 'bg-cyan-500/10 text-cyan-400',
  'Reverse Shell': 'bg-sky-500/10 text-sky-400',
  'RAT': 'bg-indigo-500/10 text-indigo-400',
  'Nim': 'bg-violet-500/10 text-violet-400',
  'Bind Shell': 'bg-purple-500/10 text-purple-400',
};
const DEFAULT_TAG = 'bg-white/[0.06] text-muted-foreground';

export default function Articles() {
  const articles = portfolioData.articles || [];
  const mediumProfileUrl = portfolioData.personal.medium || 'https://medium.com/@shrmashivam2005';

  return (
    <section id="articles" className="scroll-mt-24 border-t border-white/[0.06] py-24 md:py-36 overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between max-w-full mb-16">
          <div>
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Medium Publications
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.22] tracking-[-0.02em] text-foreground md:text-5xl">
              Security <em className="font-serif-display pr-[0.06em] font-medium italic tracking-normal">Writing</em>
            </h2>
            <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-muted-foreground">
              Practical malware analysis walkthroughs documenting real investigation methodology — hashing, FLOSS static analysis, dynamic behavioral tracing, and C2 channel interception.
            </p>
          </div>
          <a
            href={mediumProfileUrl}
            target="_blank"
            rel="noreferrer"
            onClick={playClickFx}
            onMouseEnter={playHoverFx}
            className="shrink-0 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-white hover:text-black transition-all group"
          >
            <span className="size-5 rounded-full bg-white text-black flex items-center justify-center font-bold text-[11px]">M</span>
            View all on Medium
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Articles Grid — 2 columns on md+ */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {articles.map((article, i) => (
            <article
              key={article.id}
              className="glass-panel group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-[#090e17]/95 p-7 transition-all duration-300 hover:border-[var(--gradient-2)]/50 hover:shadow-[0_0_30px_rgba(0,245,212,0.10)] hover:-translate-y-1"
            >
              <div>
                {/* Top Meta Row */}
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="size-6 rounded-full bg-white text-black flex items-center justify-center font-black text-xs shrink-0">M</span>
                    <span className="font-mono text-[11px] font-semibold text-muted-foreground">medium.com</span>
                    <span className="text-muted-foreground/40">·</span>
                    <span className="font-mono text-[11px] text-muted-foreground">{article.date}</span>
                  </div>
                  <span className="rounded-full bg-[var(--gradient-2)]/10 border border-[var(--gradient-2)]/20 px-3 py-0.5 text-[11px] font-mono font-semibold text-[var(--gradient-2)] shrink-0">
                    {article.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display text-lg font-bold leading-snug text-foreground group-hover:text-[var(--gradient-2)] transition-colors duration-200 line-clamp-2">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={playClickFx}
                    onMouseEnter={playHoverFx}
                  >
                    {article.title}
                  </a>
                </h3>

                {/* Summary */}
                <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground line-clamp-3">
                  {article.summary}
                </p>

                {/* Quote Block */}
                {article.quote && (
                  <div className="mt-5 flex gap-2.5 rounded-xl bg-white/[0.03] border-l-2 border-[var(--gradient-2)] p-3.5">
                    <Quote className="size-3.5 text-[var(--gradient-2)] shrink-0 mt-0.5" />
                    <p className="font-serif-display text-[13px] italic leading-relaxed text-foreground/80">
                      {article.quote}
                    </p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-white/10">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {article.tags.map((tag) => (
                    <span key={tag} className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-medium ${TAG_COLORS[tag] || DEFAULT_TAG}`}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={playClickFx}
                  onMouseEnter={playHoverFx}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/8 border border-white/10 px-4 py-2.5 text-xs font-bold text-foreground transition-all hover:bg-white hover:text-black hover:border-white group/btn"
                >
                  <BookOpen className="size-3.5" />
                  <span>Read Full Article</span>
                  <ArrowUpRight className="size-3.5 ml-auto transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
