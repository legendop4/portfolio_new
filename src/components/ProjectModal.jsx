import React from 'react';
import { X, ShieldCheck, Server, Github, CheckCircle2 } from 'lucide-react';
import { playClickFx, playHoverFx } from '../utils/audio';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel border border-white/[0.1] p-6 sm:p-8 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={() => {
            playClickFx();
            onClose();
          }}
          onMouseEnter={playHoverFx}
          className="absolute top-6 right-6 flex size-9 items-center justify-center rounded-full bg-white/[0.06] border border-white/[0.08] text-muted-foreground hover:bg-white/10 hover:text-foreground transition-all"
        >
          <X className="size-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2 text-xs font-mono text-[var(--gradient-2)]">
          <ShieldCheck className="size-4" />
          <span>{project.category}</span>
        </div>

        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-foreground">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-muted-foreground">
          {project.tagline}
        </p>

        {/* Technologies Badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="rounded-full bg-white/[0.06] border border-white/[0.08] px-3 py-1 text-xs font-mono text-foreground/80">
              {tech}
            </span>
          ))}
        </div>

        {/* Overview Description */}
        <div className="mt-6 border-t border-white/[0.08] pt-6">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
            System Overview & Implementation
          </h4>
          <p className="mt-2.5 text-sm leading-relaxed text-foreground/90">
            {project.description}
          </p>
        </div>

        {/* Key Engineering Accomplishments */}
        <div className="mt-6">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Key Results & Deliverables
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.bullets.map((bullet, idx) => (
              <li key={idx} className="flex gap-3 text-xs leading-relaxed text-foreground/80">
                <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Architecture & Node Breakdown Table */}
        {project.architecture && (
          <div className="mt-6 border-t border-white/[0.08] pt-6">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
              <Server className="size-4 text-[var(--gradient-3)]" />
              Node Architecture & Topology Matrix
            </h4>
            <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-white/[0.08] text-[11px] text-muted-foreground">
                    <th className="pb-2">Node / Component</th>
                    <th className="pb-2">Role & Functionality</th>
                    <th className="pb-2">Log Pipeline / Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {project.architecture.map((arch, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 font-bold text-[var(--gradient-2)]">{arch.node}</td>
                      <td className="py-2.5 text-foreground/80">{arch.role}</td>
                      <td className="py-2.5 text-emerald-400">{arch.logs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Modal Footer Actions */}
        <div className="mt-8 flex justify-end gap-3 border-t border-white/[0.08] pt-6">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={playHoverFx}
            onClick={playClickFx}
            className="flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-bold text-black hover:bg-white/90 transition-all"
          >
            <Github className="size-4" />
            <span>View Source Code</span>
          </a>
        </div>
      </div>
    </div>
  );
}
