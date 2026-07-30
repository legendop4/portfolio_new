import React, { useState, useEffect } from 'react';
import { Activity, Cpu, Server, Play, Pause, Terminal } from 'lucide-react';
import { playClickFx, playHoverFx } from '../utils/audio';

const INITIAL_LOGS = [
  { id: 'EVT-9041', time: '19:24:02', source: '192.168.1.104', type: 'Suricata NIDS', rule: 'ET SCAN Potential Nmap Port Scan', level: 'HIGH', status: 'TRIAGED' },
  { id: 'EVT-9042', time: '19:24:15', source: 'pfSense Gateway', type: 'Wazuh SIEM', rule: 'pfSense Firewall Blocked Inbound UDP/514', level: 'MEDIUM', status: 'LOGGED' },
  { id: 'EVT-9043', time: '19:24:30', source: 'WIN-SOC-01', type: 'Wazuh FIM', rule: 'Syscheck File Integrity Changed: System32/drivers/etc/hosts', level: 'CRITICAL', status: 'ANALYZED' },
  { id: 'EVT-9044', time: '19:24:48', source: 'REMnux-Sinkhole', type: 'INetSim HTTP', rule: 'Outbound HTTP GET /malware_c2.bin Intercepted', level: 'HIGH', status: 'ISOLATED' },
  { id: 'EVT-9045', time: '19:25:01', source: '192.168.1.210', type: 'Suricata NIDS', rule: 'ET DROP SYN Flood Rate Exceeded (Threshold 500/s)', level: 'CRITICAL', status: 'MITIGATED' }
];

export default function SocTelemetry() {
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [isLive, setIsLive] = useState(true);
  const [cpuUsage, setCpuUsage] = useState(11.4);
  const [alertLatency, setAlertLatency] = useState(1.85);

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setCpuUsage((prev) => +(10.2 + Math.random() * 2.1).toFixed(1));
      setAlertLatency((prev) => +(1.80 + Math.random() * 0.20).toFixed(2));

      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      const newEvtId = `EVT-${Math.floor(9046 + Math.random() * 500)}`;

      const possibleRules = [
        { type: 'Suricata NIDS', rule: 'ET EXPLOIT Possible Web Shell Attempt /cmd.php', level: 'CRITICAL', status: 'TRIAGED', source: '10.0.4.15' },
        { type: 'Wazuh SIEM', rule: 'SSH Brute Force Failed Login Threshold (5 attempts)', level: 'HIGH', status: 'BLOCKED', source: '192.168.1.88' },
        { type: 'Wazuh FIM', rule: 'Registry Modified: HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run', level: 'HIGH', status: 'ISOLATED', source: 'WIN-SOC-02' },
        { type: 'REMnux-Sinkhole', rule: 'DNS Query for known C2 domain malware-telemetry.ru Sinkholed', level: 'MEDIUM', status: 'LOGGED', source: 'REMnux-VM' }
      ];

      const chosen = possibleRules[Math.floor(Math.random() * possibleRules.length)];

      setLogs((prevLogs) => [
        {
          id: newEvtId,
          time: timeStr,
          source: chosen.source,
          type: chosen.type,
          rule: chosen.rule,
          level: chosen.level,
          status: chosen.status
        },
        ...prevLogs.slice(0, 7)
      ]);
    }, 4000);

    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <section id="telemetry" className="scroll-mt-24 border-t border-white/[0.06] py-24 md:py-36">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Live Security Telemetry & Monitoring
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.22] tracking-[-0.02em] text-foreground md:text-5xl">
              SOC Threat Stream <em className="font-serif-display pr-[0.06em] font-medium italic tracking-normal">& Telemetry</em>
            </h2>
            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
              Simulated real-time alert triage stream from the 4-node Wazuh SIEM & Suricata NIDS environment.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                playClickFx();
                setIsLive(!isLive);
              }}
              onMouseEnter={playHoverFx}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono font-semibold transition-all ${
                isLive
                  ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                  : 'border border-amber-500/30 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20'
              }`}
            >
              {isLive ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
              <span>{isLive ? 'LIVE STREAM PAUSE' : 'RESUME STREAM'}</span>
            </button>
          </div>
        </div>

        {/* Telemetry Metric Widgets Bar */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="glass-panel flex items-center gap-4 rounded-2xl p-5">
            <div className="flex size-11 items-center justify-center rounded-xl bg-white/[0.06] text-[var(--gradient-2)] border border-white/[0.08]">
              <Activity className="size-5" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">NIDS Response Latency</div>
              <div className="font-mono text-xl font-bold text-foreground">{alertLatency}s</div>
              <div className="text-[10px] text-muted-foreground/70">Tuned Suricata Rules</div>
            </div>
          </div>

          <div className="glass-panel flex items-center gap-4 rounded-2xl p-5">
            <div className="flex size-11 items-center justify-center rounded-xl bg-white/[0.06] text-emerald-400 border border-white/[0.08]">
              <Cpu className="size-5" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Sensor CPU Utilization</div>
              <div className="font-mono text-xl font-bold text-emerald-400">{cpuUsage}%</div>
              <div className="text-[10px] text-muted-foreground/70">Target Range: 10 - 12%</div>
            </div>
          </div>

          <div className="glass-panel flex items-center gap-4 rounded-2xl p-5">
            <div className="flex size-11 items-center justify-center rounded-xl bg-white/[0.06] text-[var(--gradient-3)] border border-white/[0.08]">
              <Server className="size-5" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">SOC Infrastructure</div>
              <div className="font-mono text-xl font-bold text-foreground">4 Active Nodes</div>
              <div className="text-[10px] text-muted-foreground/70">Wazuh, Suricata, pfSense, REMnux</div>
            </div>
          </div>
        </div>

        {/* Live Event Log Terminal Console */}
        <div className="glass-panel mt-8 overflow-hidden rounded-2xl shadow-2xl">
          {/* Console Header Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.03] px-5 py-3.5">
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-white/20" />
              <div className="size-3 rounded-full bg-white/20" />
              <div className="size-3 rounded-full bg-white/20" />
              <span className="ml-3 flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <Terminal className="size-3.5 text-[var(--gradient-2)]" />
                wazuh-agent-logstream.eve.json
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400"></span>
              </span>
              <span className="font-mono text-[11px] font-semibold text-emerald-400">STREAM ACTIVE</span>
            </div>
          </div>

          {/* Log Table Container */}
          <div className="overflow-x-auto p-5 font-mono text-xs">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/[0.08] text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="pb-3 font-semibold">Event ID</th>
                  <th className="pb-3 font-semibold">Timestamp</th>
                  <th className="pb-3 font-semibold">Source</th>
                  <th className="pb-3 font-semibold">Engine</th>
                  <th className="pb-3 font-semibold">Matched Rule / Alert Signature</th>
                  <th className="pb-3 font-semibold">Severity</th>
                  <th className="pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 font-bold text-[var(--gradient-2)]">{log.id}</td>
                    <td className="py-3 text-muted-foreground">{log.time}</td>
                    <td className="py-3 text-foreground/90">{log.source}</td>
                    <td className="py-3 text-muted-foreground">{log.type}</td>
                    <td className="py-3 text-foreground/80">{log.rule}</td>
                    <td className="py-3">
                      <span
                        className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-bold ${
                          log.level === 'CRITICAL'
                            ? 'border border-red-500/30 bg-red-500/10 text-red-400'
                            : log.level === 'HIGH'
                            ? 'border border-amber-500/30 bg-amber-500/10 text-amber-400'
                            : 'border border-cyan-500/30 bg-cyan-500/10 text-cyan-400'
                        }`}
                      >
                        {log.level}
                      </span>
                    </td>
                    <td className="py-3">
                      <span className="text-[11px] font-semibold text-emerald-400">{log.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
