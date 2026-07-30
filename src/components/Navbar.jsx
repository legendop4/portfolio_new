import React, { useState, useEffect } from 'react';
import { Sun, Moon, Terminal, Menu, X, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { playClickFx, playHoverFx } from '../utils/audio';

export default function Navbar({
  darkMode, setDarkMode, scanlines, setScanlines,
  openTerminal, openCommandPalette, openResumeModal
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: '3D Globe', href: '#globe' },
    { name: 'Skills', href: '#skills' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Articles', href: '#articles' },
    { name: 'Contact', href: '#contact' },
  ];

  const toggleTheme = () => {
    playClickFx();
    setDarkMode(!darkMode);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4 md:pt-5">
      <nav
        aria-label="Primary"
        className="glass-nav pointer-events-auto flex h-14 w-full max-w-3xl items-center justify-between gap-2 rounded-full pl-5 pr-2.5 md:w-auto md:justify-start md:gap-6 shadow-2xl"
      >
        {/* Brand */}
        <a href="#top" onMouseEnter={playHoverFx} onClick={playClickFx}
          className="font-display font-extrabold tracking-tight">
          <span className="text-sm tracking-[0.06em] md:hidden" style={{ fontVariantCaps: 'small-caps' }}>
            shivam sharma
          </span>
          <span className="hidden text-base md:inline font-bold text-foreground">SS</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-5 md:flex">
          {navLinks.map(link => (
            <li key={link.name}>
              <a href={link.href} onMouseEnter={playHoverFx} onClick={playClickFx}
                className="group relative flex items-center text-sm font-medium transition-colors duration-200 text-muted-foreground hover:text-foreground
                  before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[0.05em] before:w-full before:bg-current before:content-['']
                  before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]
                  hover:before:origin-left hover:before:scale-x-100">
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            onMouseEnter={playHoverFx}
            aria-label="Toggle theme"
            className="inline-flex size-9 items-center justify-center rounded-full hover:bg-white/10 hover:text-foreground transition-all cursor-pointer"
          >
            {darkMode
              ? <Sun className="size-4 text-[var(--gradient-2)]" />
              : <Moon className="size-4 text-[var(--gradient-3)]" />
            }
          </button>

          {/* Terminal */}
          <button
            onClick={() => { playClickFx(); openTerminal(); }}
            onMouseEnter={playHoverFx}
            aria-label="Open terminal"
            className="hidden sm:inline-flex size-9 items-center justify-center rounded-full hover:bg-white/10 hover:text-foreground transition-all cursor-pointer"
          >
            <Terminal className="size-4 text-foreground/70" />
          </button>

          {/* Resume with animated border */}
          <div className="hidden md:block">
            <span className="conic-border-glow">
              <button
                onClick={() => { playClickFx(); openResumeModal(); }}
                onMouseEnter={playHoverFx}
                className="relative h-9 rounded-full px-4 text-sm font-medium text-foreground hover:opacity-90 active:scale-[0.97] transition-all duration-150 cursor-pointer"
              >
                Resume
              </button>
            </span>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => { playClickFx(); setMobileMenuOpen(!mobileMenuOpen); }}
            aria-label="Open menu"
            className="inline-flex size-8 items-center justify-center rounded-full hover:bg-white/10 md:hidden"
          >
            {mobileMenuOpen
              ? <X className="size-5" />
              : <Menu className="size-5" />
            }
          </button>
        </div>
      </nav>

      {/* Mobile Sheet */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto fixed inset-x-4 top-20 z-50 rounded-2xl glass-panel p-6 shadow-2xl md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map(link => (
              <li key={link.name}>
                <a href={link.href} onClick={() => { playClickFx(); setMobileMenuOpen(false); }}
                  className="block text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
                  {link.name}
                </a>
              </li>
            ))}
            <li className="pt-3 border-t border-white/10">
              <button onClick={() => { playClickFx(); setMobileMenuOpen(false); openResumeModal(); }}
                className="flex items-center gap-2 text-sm font-medium text-foreground/80">
                <FileText className="size-4" /> Resume
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
