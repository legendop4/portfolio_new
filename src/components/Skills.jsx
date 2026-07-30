import React, { useState } from 'react';
import { ShieldAlert, Bug, Network, Terminal, Code2, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { playClickFx, playHoverFx } from '../utils/audio';

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'ShieldAlert': return <ShieldAlert className="size-4" />;
      case 'Bug': return <Bug className="size-4" />;
      case 'Network': return <Network className="size-4" />;
      case 'Terminal': return <Terminal className="size-4" />;
      case 'Code2': default: return <Code2 className="size-4" />;
    }
  };

  return (
    <section id="skills" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Technical stack
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.22] tracking-[-0.02em] text-foreground md:text-5xl">
            Tools I <em className="font-serif-display pr-[0.06em] font-medium italic tracking-normal">think</em> in
          </h2>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            The daily stack across SOC operations, malware analysis, and network security. Hover a chip, it flips.
          </p>
        </div>

        {/* Skill Categories as Chip Groups (like reference) */}
        <div className="mt-16 space-y-10">
          {portfolioData.skills.categories.map((cat) => (
            <div key={cat.name}>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-muted-foreground">{getCategoryIcon(cat.icon)}</span>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                  {cat.name}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {cat.items.map((item) => {
                  const isHovered = hoveredSkill === item.name;
                  return (
                    <button
                      key={item.name}
                      onMouseEnter={() => { playHoverFx(); setHoveredSkill(item.name); }}
                      onMouseLeave={() => setHoveredSkill(null)}
                      onClick={playClickFx}
                      className={`relative rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                        isHovered
                          ? 'bg-white text-black border-white shadow-lg shadow-white/10 scale-105'
                          : 'bg-white/[0.04] text-foreground/80 border-white/[0.1] hover:border-white/20'
                      }`}
                    >
                      {isHovered ? item.desc : item.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Tools Arsenal Section */}
        <div className="mt-20 border-t border-white/[0.06] pt-12">
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="size-4 text-muted-foreground" />
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              Security Arsenal
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {Object.entries(portfolioData.tools).map(([category, toolsList]) => (
              <div key={category}>
                <h4 className="text-xs font-semibold text-foreground/70 mb-3 uppercase tracking-wider">
                  {category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {toolsList.map(tool => (
                    <span key={tool} onMouseEnter={playHoverFx}
                      className="rounded-full bg-white/[0.04] px-3 py-1.5 text-xs text-foreground/70 border border-white/[0.06] hover:bg-white/[0.08] hover:text-foreground transition-all">
                      {tool}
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
}
