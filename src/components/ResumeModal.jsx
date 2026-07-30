import React from 'react';
import { X, Download, FileText, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { playClickFx, playHoverFx } from '../utils/audio';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const resumeUrl = portfolioData.personal.resumeUrl || '/shivam_resume.pdf';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col w-full max-w-5xl max-h-[92vh] rounded-3xl border border-white/10 shadow-2xl overflow-hidden"
        style={{ background: '#060b11' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5 text-xs font-mono font-bold text-[var(--gradient-2)]">
            <FileText className="size-4" />
            <span>CURRICULUM VITAE — SHIVAM SHARMA</span>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Open in new tab */}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={playHoverFx}
              onClick={playClickFx}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-foreground/80 hover:bg-white/10 transition-all"
            >
              <ExternalLink className="size-3.5" />
              Open in new tab
            </a>

            {/* Download */}
            <a
              href={resumeUrl}
              download="Shivam_Sharma_Resume.pdf"
              onMouseEnter={playHoverFx}
              onClick={playClickFx}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-black hover:bg-white/90 active:scale-95 transition-all shadow-lg"
            >
              <Download className="size-3.5" />
              Download PDF
            </a>

            {/* Close */}
            <button
              onClick={onClose}
              className="flex size-9 items-center justify-center rounded-full bg-white/10 text-muted-foreground hover:bg-white/20 hover:text-white transition-all"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* PDF Embed — shows the actual uploaded resume */}
        <div className="flex-1 min-h-0 bg-neutral-900">
          <iframe
            src={`${resumeUrl}#toolbar=0&navpanes=0`}
            title="Shivam Sharma Resume"
            className="w-full h-full"
            style={{ minHeight: '75vh', border: 'none' }}
          />
        </div>
      </div>
    </div>
  );
}
