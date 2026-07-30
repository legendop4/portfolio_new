import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { playClickFx, playHoverFx } from '../utils/audio';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10 text-sm text-muted-foreground">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-display text-sm font-bold text-foreground">
            {portfolioData.personal.shortName}
          </span>
          <span className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} · Built with React & Vite
          </span>
        </div>

        <div className="flex items-center gap-5 text-muted-foreground">
          <a href={portfolioData.personal.github} target="_blank" rel="noreferrer"
            onMouseEnter={playHoverFx} onClick={playClickFx}
            className="hover:text-foreground transition-colors">
            <Github className="size-4" />
          </a>
          <a href={portfolioData.personal.linkedin} target="_blank" rel="noreferrer"
            onMouseEnter={playHoverFx} onClick={playClickFx}
            className="hover:text-foreground transition-colors">
            <Linkedin className="size-4" />
          </a>
          <a href={`mailto:${portfolioData.personal.email}`}
            onMouseEnter={playHoverFx} onClick={playClickFx}
            className="hover:text-foreground transition-colors">
            <Mail className="size-4" />
          </a>
        </div>

        <button onClick={() => { playClickFx(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          onMouseEnter={playHoverFx}
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-xs text-foreground/80 hover:bg-white/10 transition-all">
          Back to top <ArrowUp className="size-3.5" />
        </button>
      </div>
    </footer>
  );
}
