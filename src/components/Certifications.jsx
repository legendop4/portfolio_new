import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Trophy, ExternalLink, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { playClickFx, playHoverFx } from '../utils/audio';

const ISSUER_LOGOS = {
  'Palo Alto Networks Cybersecurity Academy': 'https://cdn.simpleicons.org/paloaltonetworks/00F5D4',
  'Cisco Networking Academy': 'https://cdn.simpleicons.org/cisco/00B4D8',
  'ISC2': 'https://cdn.simpleicons.org/isc2/34D399',
};

export default function Certifications() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalCert, setModalCert] = useState(null);
  const certs = portfolioData.certifications;

  const handlePrev = () => {
    playClickFx();
    setActiveIndex((prev) => (prev - 1 + certs.length) % certs.length);
  };

  const handleNext = () => {
    playClickFx();
    setActiveIndex((prev) => (prev + 1) % certs.length);
  };

  return (
    <section id="certifications" className="scroll-mt-24 border-t border-white/[0.06] py-24 md:py-36 overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Verified Credentials & Achievements
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.22] tracking-[-0.02em] text-foreground md:text-5xl">
            Certifications & <em className="font-serif-display pr-[0.06em] font-medium italic tracking-normal">Credentials</em>
          </h2>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            Authentic, verified certificate documents directly from Palo Alto Networks Cybersecurity Academy, ISC2, and Cisco Networking Academy.
          </p>
        </div>

        {/* 3D Coverflow Carousel Container */}
        <div className="relative mt-16 flex items-center justify-center py-6 select-none min-h-[580px]">
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            onMouseEnter={playHoverFx}
            aria-label="Previous certificate"
            className="absolute left-2 md:left-6 z-40 flex size-12 items-center justify-center rounded-full border border-white/20 bg-[#060b11]/90 text-white shadow-2xl backdrop-blur-md hover:bg-white hover:text-black hover:scale-110 active:scale-95 transition-all"
          >
            <ChevronLeft className="size-6" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            onMouseEnter={playHoverFx}
            aria-label="Next certificate"
            className="absolute right-2 md:right-6 z-40 flex size-12 items-center justify-center rounded-full border border-white/20 bg-[#060b11]/90 text-white shadow-2xl backdrop-blur-md hover:bg-white hover:text-black hover:scale-110 active:scale-95 transition-all"
          >
            <ChevronRight className="size-6" />
          </button>

          {/* Carousel Stack */}
          <div className="relative flex w-full max-w-4xl items-center justify-center min-h-[540px]">
            {certs.map((cert, index) => {
              let offset = index - activeIndex;
              if (offset > certs.length / 2) offset -= certs.length;
              if (offset < -certs.length / 2) offset += certs.length;

              const absOffset = Math.abs(offset);
              const isActive = offset === 0;

              if (absOffset > 2) return null;

              const translateX = offset * 270;
              const scale = 1 - absOffset * 0.14;
              const opacity = 1 - absOffset * 0.45;
              const zIndex = 30 - absOffset * 10;
              const rotateY = offset * -14;

              return (
                <div
                  key={cert.id}
                  onClick={() => {
                    playClickFx();
                    if (isActive) setModalCert(cert);
                    else setActiveIndex(index);
                  }}
                  style={{
                    transform: `translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                    opacity: opacity,
                    zIndex: zIndex,
                  }}
                  className={`absolute w-[290px] sm:w-[330px] cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                    isActive ? 'pointer-events-auto' : 'pointer-events-auto filter brightness-75 hover:brightness-100'
                  }`}
                >
                  {/* Vertical Card Frame */}
                  <div className={`glass-panel flex flex-col justify-between rounded-3xl p-5 border transition-all duration-300 shadow-2xl bg-[#090e17]/95 min-h-[480px] ${
                    isActive
                      ? 'border-[var(--gradient-2)]/60 shadow-[0_0_40px_rgba(0,245,212,0.15)] ring-1 ring-[var(--gradient-2)]/40'
                      : 'border-white/10 hover:border-white/20'
                  }`}>
                    {/* Actual Real Certificate Image */}
                    <div className="group/img relative w-full aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-black shadow-lg">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="size-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end justify-center p-3">
                        <span className="text-[11px] font-bold text-white flex items-center gap-1.5 bg-black/70 px-3 py-1 rounded-full border border-white/20 backdrop-blur-md">
                          <ExternalLink className="size-3 text-[var(--gradient-2)]" />
                          View Full Document
                        </span>
                      </div>
                    </div>

                    {/* Certificate Title & Issuer below */}
                    <div className="mt-4 text-center px-1 pb-1">
                      <h3 className="font-display text-lg font-bold leading-snug text-white">
                        {cert.title}
                      </h3>
                      <div className="mt-2 flex items-center justify-center gap-2 text-xs text-muted-foreground font-medium">
                        {ISSUER_LOGOS[cert.issuer] && (
                          <img src={ISSUER_LOGOS[cert.issuer]} alt={cert.issuer} className="size-4 object-contain" />
                        )}
                        <span>{cert.issuer}</span>
                      </div>
                      {cert.credentialId && (
                        <div className="mt-1 font-mono text-[10px] text-[var(--gradient-2)] font-semibold">
                          ID: {cert.credentialId}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {certs.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                playClickFx();
                setActiveIndex(idx);
              }}
              onMouseEnter={playHoverFx}
              aria-label={`Go to certificate ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === idx
                  ? 'w-8 bg-[var(--gradient-2)] shadow-md shadow-[#00f5d4]/30'
                  : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        {/* Competitive Programming Ratings */}
        <div className="mt-20 border-t border-white/[0.06] pt-14">
          <div className="mb-8 flex items-center gap-3">
            <Trophy className="size-5 text-amber-400" />
            <h3 className="font-display text-2xl font-bold text-foreground">
              Competitive Programming & Problem Solving
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {portfolioData.achievements.map((ach) => (
              <div key={ach.platform} className="glass-panel rounded-2xl p-6 transition-all hover:border-amber-400/30">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">{ach.platform}</div>
                <div className="mt-2 font-display text-3xl font-bold text-amber-400">{ach.metric}</div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{ach.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Certificate Document Modal */}
      {modalCert && (
        <div
          onClick={() => setModalCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[90vh] bg-[#060b11] border border-[var(--gradient-2)]/40 rounded-3xl p-6 shadow-2xl overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div>
                <h3 className="font-display text-xl font-bold text-white">{modalCert.title}</h3>
                <p className="text-xs text-muted-foreground font-mono">{modalCert.issuer} — {modalCert.date}</p>
              </div>
              <button
                onClick={() => setModalCert(null)}
                className="size-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
              >
                ✕
              </button>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img src={modalCert.image} alt={modalCert.title} className="w-full h-auto object-contain" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
