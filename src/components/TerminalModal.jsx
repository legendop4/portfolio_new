import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X, CornerDownLeft } from 'lucide-react';
import { executeTerminalCommand } from '../utils/terminalCommands';
import { playClickFx, playTerminalTypeFx } from '../utils/audio';

export default function TerminalModal({ isOpen, onClose }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'info', text: 'SHIVAM SHARMA CYBER TERMINAL v2.4 (x86_64-linux-gnu)' },
    { type: 'output', text: 'Type "help" to view available security commands.' }
  ]);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    playClickFx();
    const cmd = input.trim();
    setInput('');

    const result = executeTerminalCommand(cmd);

    if (result === 'CLEAR_ACTION') {
      setHistory([]);
      return;
    }

    const newHistory = [
      ...history,
      { type: 'input', text: `shivam@soc-station:~$ ${cmd}` }
    ];

    if (result) {
      setHistory([
        ...newHistory,
        { type: 'output', text: result }
      ]);
    } else {
      setHistory(newHistory);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl h-[550px] flex flex-col rounded-3xl glass-panel border border-white/10 shadow-2xl overflow-hidden font-mono text-xs bg-[#060b11]/95">
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3.5 select-none">
          <div className="flex items-center gap-2">
            <div className="size-3 rounded-full bg-red-500/80 cursor-pointer" onClick={onClose} />
            <div className="size-3 rounded-full bg-amber-500/80" />
            <div className="size-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 text-muted-foreground font-bold flex items-center gap-2 text-xs">
              <TerminalIcon className="size-3.5 text-[var(--gradient-2)]" />
              shivam@soc-station:~ (bash)
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-white transition-colors"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Terminal Output Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-[#060b11] text-foreground/90">
          {history.map((line, idx) => (
            <div
              key={idx}
              className={`leading-relaxed whitespace-pre-wrap ${
                line.type === 'input'
                  ? 'text-[var(--gradient-2)] font-bold'
                  : line.type === 'success'
                  ? 'text-emerald-400'
                  : line.type === 'error'
                  ? 'text-red-400'
                  : line.type === 'info'
                  ? 'text-amber-400 font-bold'
                  : 'text-foreground/80'
              }`}
            >
              {line.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Terminal Command Input Form */}
        <form onSubmit={handleSubmit} className="flex items-center border-t border-white/10 bg-white/[0.02] px-4 py-3">
          <span className="text-[var(--gradient-2)] font-bold mr-2 shrink-0">
            shivam@soc-station:~$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => {
              playTerminalTypeFx();
              setInput(e.target.value);
            }}
            placeholder="type a command (e.g. help, skills, cat resume, clear)..."
            className="w-full bg-transparent text-foreground placeholder-muted-foreground/50 focus:outline-none font-mono text-xs"
          />
          <button type="submit" className="text-muted-foreground hover:text-[var(--gradient-2)] transition-colors ml-2">
            <CornerDownLeft className="size-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
