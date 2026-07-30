import { portfolioData } from '../data/portfolioData';

export const executeTerminalCommand = (cmdStr) => {
  const clean = cmdStr.trim().toLowerCase();
  const args = clean.split(' ').filter(Boolean);
  const command = args[0];

  if (!command) return '';

  switch (command) {
    case 'help':
      return `AVAILABLE TERMINAL COMMANDS:
  help               - Display this help matrix
  whoami             - About Shivam Sharma & role profile
  cat resume         - Print core engineering qualifications
  skills             - List security arsenal & technical skills
  projects           - Display shipped security lab projects
  certs              - Show industry certifications (ISC2, Palo Alto, Cisco)
  contact            - View email, GitHub, and LinkedIn handles
  clear              - Clear terminal window`;

    case 'whoami':
      return `${portfolioData.personal.name}
Title: ${portfolioData.personal.title}
Status: ${portfolioData.personal.status}
Location: ${portfolioData.personal.location}
Bio: ${portfolioData.personal.bioShort}`;

    case 'cat':
      if (args[1] === 'resume' || args[1] === 'resume.txt') {
        return `================================================
SHIVAM SHARMA - SOC & CYBERSECURITY ANALYST
================================================
Core Focus: SOC Operations, Vulnerability Assessment, Malware Analysis, NIDS
Degree: ${portfolioData.education[0].degree} (${portfolioData.education[0].duration})
Institution: ${portfolioData.education[0].institution}

Top Skills:
  - SOC & Blue Team: Wazuh SIEM, Suricata IDS, Threat Triage, FIM
  - Malware Analysis: FLARE-VM, REMnux, x32dbg, Procmon, OLEDump
  - Network Security: pfSense, Packet Inspection, Nmap, Wireshark

Certifications:
  - ISC2 CC (Certified in Cybersecurity)
  - Palo Alto SecOps, Network Sec & Cloud Sec Fundamentals
  - Cisco CCNA Suite & Red Hat Enterprise Linux System Admin`;
      }
      return `cat: ${args[1] || 'file'}: No such file or directory. Try 'cat resume'`;

    case 'skills':
      return `TECHNICAL SKILLS MATRIX:
• SOC Operations & Blue Team: Wazuh SIEM, Suricata IDS, Threat Detection, Log Analysis
• Malware Analysis: FLARE-VM, REMnux, x32dbg, Procmon, OLEDump, Wireshark
• Network & Cloud Security: pfSense Firewall, Packet Inspection, Nmap, MQTT/Flask
• Programming: C/C++, Python (Scapy, Flask), Bash, SQL, JavaScript`;

    case 'projects':
      return `SHIPPED SECURITY PROJECTS:
1. Security Operations Center (SOC) Lab (4-node Wazuh & Suricata)
2. Interactive Malware Analysis Lab (FLARE-VM & REMnux)
3. Lightweight Network Intrusion Detection System (Python & Scapy)
4. Buzzy Vulnerability Tester (Automation Toolkit)`;

    case 'certs':
      return `VERIFIED CERTIFICATIONS:
✓ ISC2 Certified in Cybersecurity (CC)
✓ Palo Alto Networks Suite (SecOps, Network Sec, Cloud Sec)
✓ Cisco Certified Network Associate (CCNA) Suite
✓ Red Hat Enterprise Linux System Administration
✓ Competitive Programming: Codeforces (1189 Rating), CodeChef (2 Star)`;

    case 'contact':
      return `CONTACT & SOCIAL HANDLES:
Email: ${portfolioData.personal.email}
Phone: ${portfolioData.personal.phone}
GitHub: ${portfolioData.personal.github}
LinkedIn: ${portfolioData.personal.linkedin}`;

    case 'clear':
      return 'CLEAR_ACTION';

    default:
      return `bash: ${command}: command not found. Type 'help' for available commands.`;
  }
};
