import React from 'react';
import { Asterisk } from 'lucide-react';

export default function MarqueeTicker() {
  // Alternate bold/italic like the reference site
  const items = [
    { text: 'SOC Operations', style: 'bold' },
    { text: 'Malware Analysis', style: 'italic' },
    { text: 'Threat Detection', style: 'bold' },
    { text: 'NIDS & IDS', style: 'italic' },
    { text: 'Wazuh SIEM', style: 'bold' },
    { text: 'Vulnerability Assessment', style: 'italic' },
    { text: 'Digital Forensics', style: 'bold' },
    { text: 'Log Triage', style: 'italic' },
  ];

  const renderItem = (item, prefix, idx) => (
    <React.Fragment key={`${prefix}-${idx}`}>
      <span
        className={`whitespace-nowrap px-7 md:px-10 text-5xl md:text-7xl tracking-[-0.02em] ${
          item.style === 'bold'
            ? 'font-display font-extrabold text-foreground/85'
            : 'font-serif-display font-medium italic leading-[1.2] text-foreground/60'
        }`}
      >
        {item.text}
      </span>
      <Asterisk className="size-6 shrink-0 text-muted-foreground/50 md:size-8" />
    </React.Fragment>
  );

  return (
    <section aria-hidden="true" className="border-y border-white/[0.06] py-10 md:py-14 overflow-hidden">
      <div className="animate-marquee">
        <div className="flex shrink-0 items-center">
          {items.map((item, idx) => renderItem(item, 'a', idx))}
        </div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {items.map((item, idx) => renderItem(item, 'b', idx))}
        </div>
      </div>
    </section>
  );
}
