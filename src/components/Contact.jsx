import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { playClickFx, playHoverFx } from '../utils/audio';
import ParticleCanvas from './ParticleCanvas';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    purpose: 'Full-Time Role',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    playClickFx();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', country: '', purpose: 'Full-Time Role', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="relative scroll-mt-24 border-t border-white/[0.06] py-24 md:py-36 overflow-hidden">
      {/* Interactive Particle Canvas at the bottom */}
      <ParticleCanvas particleCount={120} maxDist={100} />
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#060b11] to-transparent z-[1] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 md:px-8">
        <div className="mb-8">
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Contact
          </p>
        </div>

        {submitted ? (
          <div className="glass-panel flex flex-col items-center justify-center rounded-3xl p-12 text-center border border-[var(--gradient-2)]/40 bg-[#060b11]/90 shadow-2xl">
            <div className="size-16 rounded-full bg-[var(--gradient-2)]/20 border border-[var(--gradient-2)] text-[var(--gradient-2)] flex items-center justify-center mb-4">
              <CheckCircle className="size-8" />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground">Message Sent Successfully!</h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-md">
              Thank you for reaching out, {formData.name || 'Friend'}. Shivam will review your inquiry and get back to you at {formData.email || 'your email'} shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-relaxed text-foreground">
            {/* Inline Conversational Sentence Form */}
            <div>
              <span>Hey, Shivam! 👋 My name is </span>
              <input
                type="text"
                required
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="inline-block border-b-2 border-white/20 bg-transparent px-2 py-1 text-[var(--gradient-2)] placeholder-muted-foreground/40 focus:border-[var(--gradient-2)] focus:outline-none font-sans text-2xl sm:text-3xl"
              />
              <span> and I am from </span>
              <input
                type="text"
                required
                placeholder="Country"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="inline-block border-b-2 border-white/20 bg-transparent px-2 py-1 text-[var(--gradient-2)] placeholder-muted-foreground/40 focus:border-[var(--gradient-2)] focus:outline-none font-sans text-2xl sm:text-3xl"
              />
              <span>. Let's connect about </span>
            </div>

            {/* Purpose Pills */}
            <div className="flex flex-wrap items-center gap-2.5 my-4 font-sans text-xs">
              {['Full-Time Role', 'Freelance', 'Lab Collaboration', 'Research'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    playClickFx();
                    setFormData({ ...formData, purpose: p });
                  }}
                  onMouseEnter={playHoverFx}
                  className={`rounded-full px-4 py-2 font-bold transition-all ${
                    formData.purpose === p
                      ? 'bg-[var(--gradient-2)] text-black shadow-lg shadow-[#00f5d4]/20 scale-105'
                      : 'bg-white/10 text-muted-foreground hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <div>
              <span>. We can talk in more detail at </span>
              <input
                type="email"
                required
                placeholder="your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="inline-block border-b-2 border-white/20 bg-transparent px-2 py-1 text-[var(--gradient-2)] placeholder-muted-foreground/40 focus:border-[var(--gradient-2)] focus:outline-none font-sans text-2xl sm:text-3xl"
              />
              <span>. In short, </span>
            </div>

            <div>
              <textarea
                rows={2}
                required
                placeholder="Type your message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full border-b-2 border-white/20 bg-transparent px-2 py-1 text-foreground placeholder-muted-foreground/40 focus:border-[var(--gradient-2)] focus:outline-none font-sans text-lg sm:text-xl resize-none mt-2"
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                onMouseEnter={playHoverFx}
                className="group inline-flex items-center gap-3 rounded-full bg-white px-8 py-3.5 text-base font-bold text-black hover:bg-white/90 active:scale-95 transition-all shadow-xl"
              >
                <span>Send message</span>
                <Send className="size-4 text-black transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
