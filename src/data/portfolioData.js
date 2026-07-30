export const portfolioData = {
  personal: {
    name: "SHIVAM SHARMA",
    shortName: "Shivam Sharma",
    monogram: "SS",
    title: "SOC & Cybersecurity Analyst",
    subtitle: "CS Undergraduate specializing in SOC Operations, Vulnerability Assessment, Malware Analysis & Network Intrusion Detection",
    bio: "I build enterprise security labs, tune real-time intrusion detection systems, analyze malware behavior, and automate threat triage pipelines. Experienced with Wazuh SIEM, Suricata IDS, FLARE-VM, REMnux, and network threat response.",
    status: "Open to SOC, Blue Team & Cybersecurity Roles",
    location: "Aligarh, Uttar Pradesh / Greater Noida, India",
    phone: "+91 750 554 5321",
    email: "shrmashivam2005@gmail.com",
    github: "https://github.com/legendop4",
    githubUsername: "legendop4",
    linkedin: "https://linkedin.com/in/shivam-sharma-ds",
    medium: "https://medium.com/@shrmashivam2005",
    portfolioUrl: "https://legendop4.github.io/Portfolio",
    resumeUrl: "/shivam_resume.pdf"
  },

  stats: [
    { label: "SOC Alerts Response Latency", value: "1.8s - 2.0s", sub: "Tuned Suricata & Wazuh" },
    { label: "Security Certifications", value: "8+", sub: "ISC2 CC, Palo Alto, Cisco, Red Hat" },
    { label: "Lab Nodes Configured", value: "4-Node Enterprise", sub: "Windows & Linux SOC" },
    { label: "Competitive Rating", value: "1786 LeetCode", sub: "1500 CodeChef / 1189 Codeforces" }
  ],

  articles: [
    {
      id: 'malware-docm-analysis',
      title: 'Malware Analysis Series #4: Unmasking a Malicious Word Document (.DOCM)',
      summary: 'A .docm file hiding a VBA macro that uses certutil, ADODB.Stream, and a disguised .crt payload to silently run a PowerShell script. Step-by-step: unzip, oledump, macro deobfuscation, and full attack chain reconstruction.',
      readTime: '6 min read',
      date: 'Jul 27, 2026',
      quote: "Attackers don't always need advanced techniques — they often just need a convincing document and someone who clicks 'Enable Content.'",
      url: 'https://medium.com/@shrmashivam2005/malware-analysis-series-4-unmasking-a-malicious-word-document-docm-48f3088d543e',
      tags: ['Malware Analysis', 'VBA Macros', 'OLEDump', 'FLARE-VM', 'Living-off-the-Land'],
      claps: 142
    },
    {
      id: 'trojanized-putty-reverse-shell',
      title: 'Malware Analysis Series #3: The Trojanized PuTTY and the Hidden PowerShell Reverse Shell',
      summary: 'A putty.exe disguising an encrypted TLS reverse shell using PowerFun. Dynamic analysis via Procmon, Wireshark DNS interception, Base64 deobfuscation on REMnux, and catching a live connection with Ncat.',
      readTime: '8 min read',
      date: 'Jul 21, 2026',
      quote: 'You can never trust a file just because of its icon. The encryption wrapped a reverse shell in SslStream over port 8443 to blind network defenders.',
      url: 'https://medium.com/@shrmashivam2005/malware-analysis-series-3-the-trojanized-putty-and-the-hidden-powershell-reverse-shell-4f508c859008',
      tags: ['Malware Analysis', 'Reverse Shell', 'Wireshark', 'REMnux', 'Procmon'],
      claps: 189
    },
    {
      id: 'nim-rat-analysis',
      title: 'Malware Analysis Series #2: Dissecting a Nim-Based Remote Access Trojan',
      summary: 'A RAT written in Nim that downloads a secondary payload, establishes Startup folder persistence, and opens a bind shell on port 5555. Intercepted the live C2 channel via Netcat and decoded Base64-obfuscated command responses.',
      readTime: '7 min read',
      date: 'Jul 14, 2026',
      quote: 'Malware analysis is less about memorizing tools and more about asking the right questions and letting evidence guide conclusions.',
      url: 'https://medium.com/@shrmashivam2005/malware-analysis-series-2-dissecting-a-nim-based-remote-access-trojan-0cfea16608ff',
      tags: ['Malware Analysis', 'RAT', 'Nim', 'Bind Shell', 'FLOSS'],
      claps: 167
    },
    {
      id: 'vanishing-dropper',
      title: 'Solving My First Malware Mystery: The Case of the Vanishing Dropper',
      summary: 'A beginner-friendly walkthrough of a dropper that contacts a C2 server disguised with ssl- in the domain name, drops a secondary executable, and conditionally self-deletes using ping as a delay mechanism. Mapped to MITRE ATT&CK.',
      readTime: '5 min read',
      date: 'Jul 13, 2026',
      quote: "The domain had 'ssl-' in its name but communicated over plain HTTP port 80. Never trust what malware claims to be.",
      url: 'https://medium.com/@shrmashivam2005/solving-my-first-malware-mystery-the-case-of-the-vanishing-dropper-fe10418d999e',
      tags: ['Malware Analysis', 'Procmon', 'Wireshark', 'FLOSS', 'MITRE ATT&CK'],
      claps: 116
    }
  ],

  projects: [
    {
      id: "soc-lab",
      title: "Security Operations Center (SOC) Lab",
      tagline: "Enterprise 4-node SOC lab for centralized log collection, host monitoring & threat detection",
      category: "SOC & Blue Team",
      demoUrl: "https://github.com/legendop4",
      githubUrl: 'https://github.com/legendop4/SOC_lab',
      urlDisplay: 'github.com/legendop4/SOC_lab',
      featured: true,
      imagePlaceholder: "SOC Dashboard with Wazuh SIEM telemetry, Suricata IDS alerts, and pfSense log decoders",
      description: "Built a centralized 4-node Security Operations Center (SOC) environment spanning Windows and Linux virtual machines to simulate realistic corporate IT infrastructure, log collection, alert triage, and threat mitigation.",
      bullets: [
        "Built a four-node SOC lab for centralized log collection, host monitoring, and network threat detection across Windows and Linux systems.",
        "Developed custom Wazuh XML decoders for pfSense firewall logs, implemented File Integrity Monitoring (FIM), and integrated Suricata IDS for host and network IOC detection.",
        "Engineered automated alert notifications and triage workflow for high-severity threats such as unauthorized privilege escalation and brute-force attempts."
      ],
      technologies: ["Wazuh SIEM", "Suricata IDS", "pfSense", "Windows Server", "Ubuntu Linux", "VirtualBox", "XML Decoders", "FIM"],
      architecture: [
        { node: "pfSense Firewall", role: "Network Gateway & Packet Filter", logs: "Syslog over UDP 514" },
        { node: "Wazuh Manager", role: "Centralized SIEM & Alert Engine", logs: "Custom XML Decoders & Rules" },
        { node: "Suricata NIDS", role: "Network Packet Inspection & Signature Matching", logs: "EVE JSON Pipeline" },
        { node: "Endpoints (Win/Linux)", role: "Wazuh Agent & FIM Monitoring", logs: "WinEventLog / Syslog" }
      ]
    },
    {
      id: "malware-analysis-lab",
      title: "Malware Analysis Sandbox & Behavioral Lab",
      tagline: "Isolated dynamic & static malware reverse-engineering environment",
      category: "Malware Analysis",
      demoUrl: 'https://github.com/legendop4/Malware-Lab-Setup',
      githubUrl: 'https://github.com/legendop4/Malware-Lab-Setup',
      urlDisplay: 'github.com/legendop4/Malware-Lab-Setup',
      featured: true,
      imagePlaceholder: "Dynamic analysis graph with x32dbg disassembly, Procmon process trees, and OLEDump streams",
      description: "Designed a secure, air-gapped malware analysis lab utilizing FLARE-VM and REMnux with host-only networking and INetSim network simulation to safely execute, observe, and dissect malicious samples.",
      bullets: [
        "Built an isolated malware analysis environment by configuring FLARE-VM and REMnux with host-only networking and INetSim to safely execute malware and simulate internet services in a controlled environment.",
        "Performed static and dynamic malware analysis using x32dbg, OLEDump, Procmon, Process Hacker, and Wireshark to analyze malware behavior, identify persistence mechanisms, and extract indicators of compromise (IOCs).",
        "Documented comprehensive threat analysis reports containing memory artifacts, registry persistence keys, and extracted C2 IP/domain IOCs."
      ],
      technologies: ["FLARE-VM", "REMnux", "x32dbg", "OLEDump", "scDbg", "Process Hacker", "Procmon", "Wireshark", "TCPView", "INetSim"],
      architecture: [
        { node: "FLARE-VM", role: "Windows Victim & Dynamic Execution Environment", logs: "Procmon / x32dbg Logs" },
        { node: "REMnux", role: "Linux Gateway & Network Simulation", logs: "INetSim DNS & HTTP Sinkhole" },
        { node: "Host Isolation", role: "Hypervisor Host-Only VNet", logs: "Zero Internet Leakage Guarantee" }
      ]
    },
    {
      id: "nids-system",
      title: "Network Intrusion Detection System (NIDS)",
      tagline: "Real-time network anomaly & signature sensor with low-latency alert pipeline",
      category: "Network Security",
      demoUrl: 'https://github.com/legendop4/SOC_lab',
      githubUrl: "https://github.com/legendop4",
      urlDisplay: "nids-sensor.internal.io",
      featured: true,
      imagePlaceholder: "Live streaming graph showing 1.8s alert latency, MQTT message pipeline, and Flask dashboard",
      description: "High-performance network intrusion detection pipeline combining custom Suricata signatures with a lightweight Flask web dashboard and MQTT messaging broker for streaming security alerts under heavy traffic load.",
      bullets: [
        "Built real-time network IDS achieving 1.8–2.0s alert latency at 10–12% CPU utilization; tuned Suricata rules to detect SYN floods, ICMP sweeps, and stealthy port scans.",
        "Developed JSON alert pipeline via Flask and MQTT for live dashboard streaming; validated using Nmap and hping3 stress simulations.",
        "Implemented rule thresholding and suppression logic to eliminate false-positive alert spikes during baseline traffic."
      ],
      technologies: ["Python", "Suricata IDS", "Flask", "MQTT", "Nmap", "hping3", "Socket.IO", "JSON Stream"],
      architecture: [
        { node: "Suricata Sensor", role: "Raw Packet Inspection", logs: "eve.json Alerts" },
        { node: "MQTT Broker", role: "Asynchronous Message Pub/Sub", logs: "Topic: alerts/network" },
        { node: "Flask App", role: "Real-time Processing & Web API", logs: "HTTP REST & WebSockets" },
        { node: "Simulators (hping3)", role: "Traffic Stress Testing", logs: "SYN Flood & Port Scans" }
      ]
    },
    {
      id: "buzzy-toolkit",
      title: "Buzzy – Business Logic Vulnerability Testing Toolkit",
      tagline: "Automated application security assessment & business logic flaw reproduction tool",
      category: "Application Security",
      demoUrl: "https://github.com/legendop4",
      githubUrl: "https://github.com/legendop4",
      urlDisplay: "buzzy-appsec.dev",
      featured: true,
      imagePlaceholder: "Burp Suite extension interface showing coupon abuse payloads, price manipulation, and authorization bypass checks",
      description: "Python-driven web application security testing toolkit designed to reproduce, audit, and document complex business logic vulnerabilities that evade traditional automated vulnerability scanners.",
      bullets: [
        "Reproduced 5+ critical business logic flaws – including coupon code abuse, multi-stage price manipulation, and IDOR authorization bypass – in intentionally vulnerable web applications.",
        "Conducted structured application security assessments by identifying business logic weaknesses and documenting actionable remediation recommendations for developers.",
        "Integrated custom Python payload scripts with Burp Suite and OWASP ZAP for automated session replay and parameter tamper verification."
      ],
      technologies: ["Python", "Burp Suite", "OWASP ZAP", "REST APIs", "Session Replay", "OAuth 2.0 Audit"],
      architecture: [
        { node: "Tamper Engine", role: "Parameter Mutation & Price Tamper", logs: "Burp Proxy Repeater" },
        { node: "Auth Bypass Checker", role: "Privilege Escalation Matrix", logs: "IDOR Payload Generator" },
        { node: "Remediation Generator", role: "Markdown Security Reports", logs: "ISO 27001 / OWASP Align" }
      ]
    }
  ],

  skills: {
    categories: [
      {
        name: "SOC & Blue Team",
        icon: "ShieldAlert",
        description: "Threat monitoring, SIEM management, and incident triage",
        items: [
          { name: "Wazuh SIEM", level: 90, desc: "Log aggregation, custom XML decoders, rule tuning" },
          { name: "Suricata IDS", level: 88, desc: "Rule writing, packet inspection, signature tuning" },
          { name: "Threat Detection", level: 85, desc: "Host & network alert triage, anomalous behavior detection" },
          { name: "Log Analysis", level: 92, desc: "Syslog, Windows Event Logs, EVE JSON, PCAP dissection" },
          { name: "File Integrity Monitoring (FIM)", level: 85, desc: "File hash tracking, unauthorized change alerts" },
          { name: "IOC Analysis", level: 88, desc: "Extracting IPs, domains, hashes, registry keys" }
        ]
      },
      {
        name: "Malware Analysis",
        icon: "Bug",
        description: "Reverse engineering, static analysis, dynamic behavioral dissection",
        items: [
          { name: "FLARE-VM & REMnux", level: 90, desc: "Dedicated reverse engineering lab environments" },
          { name: "x32dbg & Disassemblers", level: 82, desc: "Assembly stepping, breakpoint debugging" },
          { name: "Procmon & Process Hacker", level: 90, desc: "Process tree analysis, handle & DLL inspection" },
          { name: "OLEDump & scDbg", level: 85, desc: "Malicious office macro extraction, shellcode emulation" },
          { name: "Wireshark & TCPView", level: 92, desc: "Malware C2 beaconing & DNS query analysis" },
          { name: "Behavioral Analysis", level: 88, desc: "Registry persistence, injection, drop file tracking" }
        ]
      },
      {
        name: "Network & Cloud Security",
        icon: "Network",
        description: "Firewall configuration, packet analysis, intrusion prevention",
        items: [
          { name: "pfSense Firewall", level: 88, desc: "Rule creation, VLAN segregation, syslog forwarding" },
          { name: "Packet Inspection", level: 90, desc: "Wireshark PCAP analysis, tcpdump filtering" },
          { name: "Nmap & hping3", level: 92, desc: "Network discovery, SYN flood testing, ICMP sweeps" },
          { name: "Network Architecture", level: 85, desc: "Subnetting, DMZ layout, isolated lab topology" },
          { name: "MQTT & Flask Pipelines", level: 84, desc: "Streaming security events & dashboard metrics" }
        ]
      },
      {
        name: "Ethical Hacking & Web Sec",
        icon: "Terminal",
        description: "Vulnerability assessment, web security auditing, OSINT",
        items: [
          { name: "Burp Suite & OWASP ZAP", level: 88, desc: "Proxy interception, business logic testing, IDOR audit" },
          { name: "Metasploit & Nikto", level: 80, desc: "Vulnerability verification & web scanner execution" },
          { name: "OSINT & Recon", level: 85, desc: "Information gathering, surface mapping, footprinting" },
          { name: "Risk Assessment & Controls", level: 84, desc: "ISO 27001 controls alignment & risk matrix" }
        ]
      },
      {
        name: "Languages & Environments",
        icon: "Code2",
        description: "Programming languages, query tools, operating systems",
        items: [
          { name: "Python", level: 90, desc: "Automation, security scripting, Flask, alert parsing" },
          { name: "C++", level: 80, desc: "Data structures, memory concepts, competitive programming" },
          { name: "SQL", level: 82, desc: "Database querying, log querying, security logs" },
          { name: "Linux (Ubuntu / REMnux / RHEL)", level: 90, desc: "CLI power user, bash scripting, system admin" },
          { name: "Windows (Win 10/11, Server)", level: 88, desc: "WinEventLog, PowerShell, registry inspection" }
        ]
      }
    ]
  },

  tools: {
    "SIEM & IDS": ["Wazuh SIEM", "Suricata IDS"],
    "Malware Analysis": ["FLARE-VM", "REMnux", "x32dbg", "Floss", "Tcpview", "OLEDump", "scDbg", "Process Hacker", "Procmon"],
    "Network Analysis": ["Wireshark", "tcpdump", "Nmap", "hping3", "Ncat", "pfSense Firewall"],
    "Web Security": ["Burp Suite", "OWASP ZAP", "Metasploit", "Nikto", "Hydra", "John the Ripper", "Hashcat"]
  },

  certifications: [
    {
      id: "cloud-security-automation",
      title: "Cloud Security Automation",
      issuer: "Palo Alto Networks Cybersecurity Academy",
      date: "March 2026",
      credentialId: "whl9oI6qAP",
      image: "/certificates/cloud-security-automation.png",
      aspectRatio: "portrait",
      desc: "Cloud security automation, infrastructure hardening, and automated threat mitigation.",
      subCerts: ["Cloud Automation", "Threat Mitigation", "Security Operations"]
    },
    {
      id: "security-operations-configuration",
      title: "Security Operations Configuration",
      issuer: "Palo Alto Networks Cybersecurity Academy",
      date: "April 2026",
      credentialId: "CBP11DkJtE",
      image: "/certificates/security-operations-configuration.png",
      aspectRatio: "portrait",
      desc: "SOC configuration, Cortex XSOAR playbook automation, log decoders, and event triage.",
      subCerts: ["Cortex XSOAR", "SOC Workflows", "Alert Triage"]
    },
    {
      id: "security-operations-fundamentals",
      title: "Security Operations Fundamentals",
      issuer: "Palo Alto Networks Cybersecurity Academy",
      date: "March 2026",
      credentialId: "Ro7NyUBtP2",
      image: "/certificates/security-operations-fundamentals.png",
      aspectRatio: "portrait",
      desc: "Fundamental SOC monitoring, incident lifecycle, alert analysis, and threat containment.",
      subCerts: ["SOC Monitoring", "Incident Response", "Threat Containment"]
    },
    {
      id: "network-security-fundamentals",
      title: "Network Security Fundamentals",
      issuer: "Palo Alto Networks Cybersecurity Academy",
      date: "March 2026",
      credentialId: "xjylIZSNpE",
      image: "/certificates/network-security-fundamentals.png",
      aspectRatio: "portrait",
      desc: "Next-Gen Firewall rules, zero trust network architecture, and packet filtering.",
      subCerts: ["NGFW Policies", "Zero Trust", "Packet Filtering"]
    },
    {
      id: "cybersecurity-foundation",
      title: "Cybersecurity Foundation",
      issuer: "Palo Alto Networks Cybersecurity Academy",
      date: "March 2026",
      credentialId: "cYKeYjUG8l",
      image: "/certificates/cybersecurity-foundation.png",
      aspectRatio: "portrait",
      desc: "Core cybersecurity principles, threat landscape analysis, and defensive architecture.",
      subCerts: ["Threat Landscape", "Defensive Controls", "Security Principles"]
    },
    {
      id: "isc2-cc",
      title: "ISC2 – Certified in Cybersecurity (CC)",
      issuer: "ISC2",
      date: "July 2026",
      credentialId: "9e6d7f09-4d73-4148-b7b4-4a71d3da9ce7",
      image: "/certificates/isc2-cc.png",
      aspectRatio: "portrait",
      desc: "Foundational principles of security, access control, network security, incident response, and business continuity.",
      subCerts: ["Security Principles", "Access Controls", "Incident Response"]
    },
    {
      id: "ccna-intro-to-networks",
      title: "CCNA: Introduction to Networks",
      issuer: "Cisco Networking Academy",
      date: "January 2026",
      image: "/certificates/ccna-intro-to-networks.png",
      aspectRatio: "landscape",
      desc: "IPv4/IPv6 subnetting, ethernet switching, router configuration, and network troubleshooting.",
      subCerts: ["IP Subnetting", "Switching & Routing", "Network Architecture"]
    },
    {
      id: "intro-to-cybersecurity",
      title: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy",
      date: "February 2026",
      image: "/certificates/intro-to-cybersecurity.png",
      aspectRatio: "landscape",
      desc: "Cyber threat landscape, attack vectors, defensive tactics, and security controls.",
      subCerts: ["Threat Vectors", "Defensive Controls", "Cyber Hygiene"]
    }
  ],

  achievements: [
    {
      platform: "LeetCode",
      metric: "1786 Max Rating",
      detail: "Solved 300+ Data Structures & Algorithms problems focusing on graphs, dynamic programming, and binary search.",
      color: "yellow"
    },
    {
      platform: "Codeforces",
      metric: "1189 Rating",
      detail: "Regular participant in global competitive programming rounds under high speed and accuracy constraints.",
      color: "blue"
    },
    {
      platform: "CodeChef",
      metric: "2 Star (1500 Rating)",
      detail: "Consistently scored in top divisions in monthly long and short algorithmic contests.",
      color: "amber"
    }
  ],

  education: [
    {
      degree: "B.Tech CSE (Data Science)",
      institution: "AKTU, GL Bajaj Institute of Technology and Management, Greater Noida",
      duration: "2023 - 2027",
      score: "CGPA: 7.8 / 10",
      highlights: "Specialization in Data Science & Information Security. Built hands-on SOC lab & Intrusion Detection Systems."
    },
    {
      degree: "CBSE XII (Senior Secondary)",
      institution: "Blue Bird School, Aligarh",
      duration: "2023",
      score: "75%",
      highlights: "Physics, Chemistry, Mathematics & Computer Science foundation."
    },
    {
      degree: "CBSE X (Secondary)",
      institution: "Blue Bird School, Aligarh",
      duration: "2021",
      score: "85%",
      highlights: "Academic excellence in Mathematics & Science."
    }
  ]
};
