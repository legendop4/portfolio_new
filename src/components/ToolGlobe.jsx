import React, { useEffect, useRef, useState } from 'react';
import { Wrench } from 'lucide-react';
import { playClickFx, playHoverFx } from '../utils/audio';

// Custom inline SVG icons for tools without SimpleIcons CDN or needing dark-mode contrast
const CUSTOM_SVGS = {
  wazuh: (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="#00f5d4">
      <path d="M12 2L4 6v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V6l-8-4zm-1 14h-2v-2h2v2zm0-4h-2V8h2v4z"/>
    </svg>
  ),
  suricata: (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="#38bdf8">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
    </svg>
  ),
  nmap: (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="#a855f7">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
    </svg>
  ),
  pfsense: (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="#00b4d8">
      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z"/>
    </svg>
  ),
  ghidra: (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="#38bdf8">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
    </svg>
  ),
};

// Flat list of applications with official Simple Icons CDN logo URLs or high-contrast SVGs
const TOOLS_LIST = [
  { id: 'python', name: 'Python 3', category: 'Scripting & Automation', logo: 'https://cdn.simpleicons.org/python/3776AB' },
  { id: 'docker', name: 'Docker', category: 'Containerization', logo: 'https://cdn.simpleicons.org/docker/2496ED' },
  { id: 'linux', name: 'Linux / REMnux', category: 'Operating System & Malware', logo: 'https://cdn.simpleicons.org/linux/FCC624' },
  { id: 'cpp', name: 'C++', category: 'Systems Programming', logo: 'https://cdn.simpleicons.org/cplusplus/00599C' },
  { id: 'wireshark', name: 'Wireshark', category: 'Packet Inspection', logo: 'https://cdn.simpleicons.org/wireshark/1679A7' },
  { id: 'metasploit', name: 'Metasploit', category: 'Ethical Hacking & Exploitation', logo: 'https://cdn.simpleicons.org/metasploit/1B75BB' },
  { id: 'nmap', name: 'Nmap', category: 'Network Reconnaissance', isCustom: true },
  { id: 'burp', name: 'Burp Suite', category: 'Web Security Interception', logo: 'https://cdn.simpleicons.org/burpsuite/FF6600' },
  { id: 'wazuh', name: 'Wazuh SIEM', category: 'SOC Aggregation & Log Triage', isCustom: true },
  { id: 'suricata', name: 'Suricata NIDS', category: 'Network Security Sensor', isCustom: true },
  { id: 'splunk', name: 'Splunk', category: 'Enterprise SIEM & Analytics', logo: 'https://cdn.simpleicons.org/splunk/FF007A' },
  { id: 'sql', name: 'PostgreSQL / SQL', category: 'Database Security', logo: 'https://cdn.simpleicons.org/postgresql/4169E1' },
  { id: 'ghidra', name: 'Ghidra', category: 'Reverse Engineering', isCustom: true },
  { id: 'git', name: 'Git & GitHub', category: 'Version Control', logo: 'https://cdn.simpleicons.org/git/F05032' },
  { id: 'cisco', name: 'Cisco Networking', category: 'Routing & Switching', logo: 'https://cdn.simpleicons.org/cisco/1BA0D7' },
  { id: 'redhat', name: 'Red Hat Enterprise Linux', category: 'System Administration', logo: 'https://cdn.simpleicons.org/redhat/EE0000' },
  { id: 'pfsense', name: 'pfSense Firewall', category: 'Firewall & Gateway', isCustom: true },
  { id: 'ubuntu', name: 'Ubuntu Linux', category: 'Server Infrastructure', logo: 'https://cdn.simpleicons.org/ubuntu/E95420' },
];

export default function ToolGlobe() {
  const containerRef = useRef(null);
  const [hoveredTool, setHoveredTool] = useState(null);
  const [items, setItems] = useState([]);
  const rotationRef = useRef({ rx: 0.003, ry: 0.005 });
  const anglesRef = useRef({ alpha: 0, beta: 0 });
  const isHoveredRef = useRef(false);

  // Initialize Fibonacci 3D sphere points
  useEffect(() => {
    const total = TOOLS_LIST.length;
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden ratio angle

    const initialItems = TOOLS_LIST.map((tool, i) => {
      const y = 1 - (i / (total - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      return {
        ...tool,
        x,
        y,
        z,
        px: 0,
        py: 0,
        scale: 1,
        alpha: 1,
        zIndex: 0,
      };
    });

    setItems(initialItems);
  }, []);

  // 3D rotation animation loop
  useEffect(() => {
    let animationFrameId;

    const animate = () => {
      if (!isHoveredRef.current) {
        anglesRef.current.alpha += rotationRef.current.ry;
        anglesRef.current.beta += rotationRef.current.rx;
      }

      const cosA = Math.cos(anglesRef.current.alpha);
      const sinA = Math.sin(anglesRef.current.alpha);
      const cosB = Math.cos(anglesRef.current.beta);
      const sinB = Math.sin(anglesRef.current.beta);

      setItems((prevItems) =>
        prevItems.map((item) => {
          let x1 = item.x * cosA - item.z * sinA;
          let z1 = item.z * cosA + item.x * sinA;

          let y1 = item.y * cosB - z1 * sinB;
          let z2 = z1 * cosB + item.y * sinB;

          const radius = 220; // 3D sphere radius in px
          const perspective = 400;
          const scale = perspective / (perspective - z2 * radius * 0.7);

          const px = x1 * radius * scale;
          const py = y1 * radius * scale;
          const alpha = Math.max(0.2, (z2 + 1.2) / 2.2);

          return {
            ...item,
            px,
            py,
            scale,
            alpha,
            zIndex: Math.round((z2 + 1) * 100),
          };
        })
      );

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const mouseX = (e.clientX - cx) / (rect.width / 2);
    const mouseY = (e.clientY - cy) / (rect.height / 2);

    rotationRef.current.ry = mouseX * 0.012;
    rotationRef.current.rx = -mouseY * 0.012;
  };

  const renderToolLogo = (item) => {
    if (item.isCustom) {
      return CUSTOM_SVGS[item.id];
    }
    return <img src={item.logo} alt={item.name} className="size-6 object-contain" />;
  };

  return (
    <section className="scroll-mt-24 border-t border-white/[0.06] py-20 md:py-28 overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Heading & Selected Tool Info */}
          <div className="lg:col-span-5">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              3D Interactive Ecosystem
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.22] tracking-[-0.02em] text-foreground md:text-5xl">
              Tools <em className="font-serif-display pr-[0.06em] font-medium italic tracking-normal">Revolving</em> In My Orbit
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Move your cursor over the 3D sphere to rotate the official application logos. Hover over any tool icon to freeze the globe and inspect its domain.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 min-h-[72px]">
              {hoveredTool ? (
                <div className="glass-panel inline-flex items-center gap-3.5 rounded-2xl p-4 border border-[var(--gradient-2)]/30 bg-[#060b11]/90 shadow-xl transition-all">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-white/10 p-2">
                    {renderToolLogo(hoveredTool)}
                  </div>
                  <div>
                    <div className="font-display text-lg font-bold text-foreground">{hoveredTool.name}</div>
                    <div className="text-xs text-muted-foreground font-mono">{hoveredTool.category}</div>
                  </div>
                </div>
              ) : (
                <div className="glass-panel inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 text-xs font-medium text-muted-foreground">
                  <Wrench className="size-4 text-[var(--gradient-2)]" />
                  Hover over any application logo to inspect details
                </div>
              )}
            </div>
          </div>

          {/* Right Column: 3D Rotating Sphere with Official Logos */}
          <div className="lg:col-span-7 flex justify-center">
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => { isHoveredRef.current = false; }}
              onMouseLeave={() => {
                isHoveredRef.current = false;
                rotationRef.current = { rx: 0.003, ry: 0.005 };
              }}
              className="relative flex size-[340px] sm:size-[440px] items-center justify-center rounded-full bg-radial from-[var(--gradient-2)]/5 via-transparent to-transparent"
            >
              {/* Invisible 3D Globe center glow */}
              <div className="absolute size-48 rounded-full bg-[var(--gradient-2)]/10 blur-3xl pointer-events-none" />

              {/* Orbiting Logo Icons */}
              {items.map((item, idx) => {
                const isHovered = hoveredTool?.id === item.id;

                return (
                  <div
                    key={idx}
                    onMouseEnter={() => {
                      playHoverFx();
                      setHoveredTool(item);
                      isHoveredRef.current = true;
                    }}
                    onMouseLeave={() => {
                      setHoveredTool(null);
                      isHoveredRef.current = false;
                    }}
                    onClick={playClickFx}
                    style={{
                      transform: `translate3d(${item.px}px, ${item.py}px, 0px) scale(${isHovered ? 1.4 : item.scale})`,
                      opacity: isHovered ? 1 : item.alpha,
                      zIndex: isHovered ? 999 : item.zIndex,
                    }}
                    className={`absolute cursor-pointer transition-transform duration-200 select-none ${
                      isHovered ? 'z-[999]' : ''
                    }`}
                  >
                    {/* Tool Logo Icon Chip */}
                    <div
                      className={`group relative flex size-12 items-center justify-center rounded-2xl p-2.5 transition-all duration-300 ${
                        isHovered
                          ? 'bg-white shadow-2xl shadow-[#00f5d4]/40 scale-125 border-2 border-[var(--gradient-2)]'
                          : 'bg-[#060b11]/90 border border-white/[0.14] backdrop-blur-md hover:border-white/50 hover:bg-white/[0.12]'
                      }`}
                    >
                      {renderToolLogo(item)}

                      {/* Tool name popover badge on hover */}
                      {isHovered && (
                        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/95 px-3 py-1 text-[11px] font-bold text-white border border-[var(--gradient-2)]/40 shadow-xl">
                          {item.name}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
