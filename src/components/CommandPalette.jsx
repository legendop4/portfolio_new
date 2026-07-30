import React, { useState, useEffect } from 'react';
import { Command, Search, ShieldCheck, Code, Award, Mail, Terminal, FileText, X } from 'lucide-react';
import { playClickFx, playHoverFx } from '../utils/audio';

export default function CommandPalette({ isOpen, onClose, openTerminal, openResumeModal }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? onClose() : null;
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    { title: 'View Projects', icon: <Code className="size-4 text-cyan-400" />, href: '#projects' },
    { title: 'View Technical Skills', icon: <ShieldCheck className="size-4 text-emerald-400" />, href: '#skills' },
    { title: 'Live SOC Telemetry Stream', icon: <Terminal className="size-4 text-purple-400" />, href: '#telemetry' },
    { title: 'Certifications & Achievements', icon: <Award className="size-4 text-amber-400" />, href: '#certifications' },
    { title: 'Academic Background', icon: <FileText className="size-4 text-blue-400" />, href: '#education' },
    { title: 'Contact Triage Desk', icon: <Mail className="size-4 text-pink-400" />, href: '#contact' },
    {
      title: 'Launch Interactive Cyber Shell',
      icon: <Terminal className="size-4 text-emerald-400" />,
      action: () => {
        onClose();
        openTerminal();
      }
    },
    {
      title: 'Preview Resume',
      icon: <FileText className="size-4 text-cyan-400" />,
      action: () => {
        onClose();
        openResumeModal();
      }
    }
  ];

  const filtered = actions.filter((a) =>
    a.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-xl rounded-2xl glass-panel border border-slate-700 shadow-2xl overflow-hidden">
        {/* Search Header Bar */}
        <div className="flex items-center border-b border-slate-800 px-4 py-3 bg-slate-950">
          <Search className="size-4 text-slate-400 mr-3 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a section name or action (e.g. Projects, Skills, Resume)..."
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none text-xs font-mono"
          />
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <X className="size-4" />
          </button>
        </div>

        {/* Action List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1 bg-slate-950/90 font-mono text-xs">
          {filtered.length === 0 ? (
            <div className="p-4 text-center text-slate-500">No matching commands found.</div>
          ) : (
            filtered.map((item, idx) => (
              <a
                key={idx}
                href={item.href || '#'}
                onClick={() => {
                  playClickFx();
                  if (item.action) item.action();
                  else onClose();
                }}
                onMouseEnter={playHoverFx}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-300 hover:bg-slate-900 hover:text-cyan-400 transition-all cursor-pointer"
              >
                {item.icon}
                <span className="font-semibold">{item.title}</span>
              </a>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
