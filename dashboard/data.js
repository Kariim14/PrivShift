/* ============================================================
   PrivShift Monitor — DATASET
   ------------------------------------------------------------
   ⚠️  SAMPLE / PLACEHOLDER DATA — NOT official results.
   Replace every value below with VERIFIED, reviewed lab
   findings before using in the assessment or presentation.
   The dashboard is read-only: it performs no attacks and
   modifies no virtual machine.
   ============================================================ */
window.PRIVSHIFT_DATA = {
  meta: {
    sample: true,
    project: "PrivShift — Windows Service Misconfiguration Privilege Escalation",
    course: "CCY4202 — Advanced Penetration Testing (Project 9)",
    role: "M5 · Laboratory Validation & Security Visualization",
    generated: "2026-12-07",
    lab: {
      attacker: { name: "Kali Linux", ip: "10.10.90.5", note: "Attacker (analysis station)" },
      target:   { name: "FIN-WKS02", ip: "10.10.90.20", note: "Windows 10 Pro x64 · build 19045" },
      network:  { type: "Host-Only (isolated)", vmnet: "VMnet2", subnet: "10.10.90.0/24", mask: "255.255.255.0", dhcp: "disabled", gateway: "none" }
    }
  },

  overview: {
    summary: "Isolated virtual laboratory assessing how Windows service misconfigurations on FIN-WKS02 could allow a standard user to reach SYSTEM (vertical privilege escalation). This dashboard presents validation, scanning and defensive results for review.",
    objectives: [
      "Validate isolated Host-Only connectivity (Kali 10.10.90.5 ↔ FIN-WKS02 10.10.90.20).",
      "Perform network & service reconnaissance with Nmap.",
      "Run vulnerability scanning with Nessus and triage by severity.",
      "Document service-misconfiguration findings with CVSS scoring.",
      "Present before/after privilege state as a reporting outcome.",
      "Show defensive monitoring signals and hardened remediation."
    ],
    scope: "Single isolated workstation (FIN-WKS02). No external networks, no NAT/bridged routes during the practical lab. Read-only visualization only.",
    disclaimer: "Figures shown are clearly-labeled sample data for template development. Do not present as official assessment findings until reviewed and approved."
  },

  lifecycle: [
    { phase: "Reconnaissance",                 progress: 100, status: "done" },
    { phase: "Vulnerability Scanning",          progress: 100, status: "done" },
    { phase: "Vulnerability Assessment",        progress: 80,  status: "active" },
    { phase: "Exploitation (validation)",       progress: 60,  status: "active" },
    { phase: "Post-Exploitation",               progress: 40,  status: "pending" },
    { phase: "Defensive Analysis & Remediation",progress: 50,  status: "active" },
    { phase: "Documentation & Reporting",       progress: 30,  status: "pending" }
  ],

  nmap: [
    { port: 135,   proto: "tcp", state: "open", service: "msrpc",         version: "Microsoft Windows RPC" },
    { port: 139,   proto: "tcp", state: "open", service: "netbios-ssn",   version: "Microsoft Windows netbios-ssn" },
    { port: 445,   proto: "tcp", state: "open", service: "microsoft-ds",  version: "SMB (Windows 10 Pro)" },
    { port: 3389,  proto: "tcp", state: "open", service: "ms-wbt-server", version: "Microsoft Terminal Services (RDP)" },
    { port: 5985,  proto: "tcp", state: "open", service: "wsman",         version: "WinRM / HTTPAPI 2.0" },
    { port: 49664, proto: "tcp", state: "open", service: "msrpc",         version: "Microsoft Windows RPC (dynamic)" }
  ],

  vulns: [
    { id: "PS-001", name: "Weak Service Permissions — BizService", category: "Service Misconfiguration", severity: "Critical", cvss: 8.4, host: "FIN-WKS02",
      description: "The BizService DACL grants reconfiguration rights (SERVICE_CHANGE_CONFIG) to non-privileged accounts, so the service command could be altered and run with SYSTEM privileges.",
      remediation: "Restrict the service DACL to Administrators/SYSTEM only (review with sc sdshow, correct with sc sdset). Run the service under a least-privilege account." },

    { id: "PS-002", name: "Unquoted Service Path — BizService", category: "Service Misconfiguration", severity: "High", cvss: 7.8, host: "FIN-WKS02",
      description: "The service ImagePath contains spaces and is not quoted, so Windows may resolve an unintended executable earlier in the path at service start.",
      remediation: "Quote the ImagePath. Ensure parent directories are not writable by standard users." },

    { id: "PS-003", name: "DLL Search-Order Hijacking — UpdateSvc", category: "Service Misconfiguration", severity: "High", cvss: 7.3, host: "FIN-WKS02",
      description: "UpdateSvc resolves a library from a directory writable by standard users, so a user-supplied DLL earlier in the search order could be loaded by a SYSTEM service. (Unsolved challenge scenario.)",
      remediation: "Load libraries by full path, enable SafeDllSearchMode, and remove standard-user write access from directories in the service search path." },

    { id: "PS-004", name: "Weak File Permissions on Service Binary", category: "Service Misconfiguration", severity: "High", cvss: 7.2, host: "FIN-WKS02",
      description: "The on-disk service executable is writable by standard users, allowing replacement of a binary executed by a SYSTEM service.",
      remediation: "Set NTFS permissions so only Administrators/SYSTEM can modify the binary and its folder." },

    { id: "PS-005", name: "SMB Signing Not Required", category: "Protocol / Hardening", severity: "Medium", cvss: 5.3, host: "FIN-WKS02",
      description: "The SMB server does not require message signing, weakening tamper protection on the local segment.",
      remediation: "Require SMB signing via Group Policy on server and client." },

    { id: "PS-006", name: "Outdated Third-Party Software", category: "Patch Management", severity: "Medium", cvss: 5.0, host: "FIN-WKS02",
      description: "An installed third-party application is several versions behind and missing security updates.",
      remediation: "Update to the current supported version and enable automatic updates." },

    { id: "PS-007", name: "Legacy SMBv1 Feature Present", category: "Protocol / Hardening", severity: "Low", cvss: 3.1, host: "FIN-WKS02",
      description: "The legacy SMB 1.0/CIFS feature is available on the host.",
      remediation: "Remove the SMB 1.0/CIFS Windows feature." }
  ],

  privilege: {
    before: { account: "FIN\\jdoe", groups: "Users", integrity: "Medium", context: "Standard interactive user" },
    after:  { account: "NT AUTHORITY\\SYSTEM", groups: "SYSTEM", integrity: "System", context: "Full control of the workstation" },
    vector: "PS-001 — Weak Service Permissions (BizService)",
    note: "Reporting view only. This dashboard shows the before/after state as an outcome and contains no exploitation steps or commands."
  },

  defensive: [
    { control: "Windows Security Log", signal: "Event 7045 — new service installed",            status: "Detected" },
    { control: "Windows Security Log", signal: "Event 4697 — service installed by account",      status: "Detected" },
    { control: "Sysmon",               signal: "Event 1 — SYSTEM process spawned from service",  status: "Detected" },
    { control: "Sysmon",               signal: "Event 7 — unexpected DLL image load (UpdateSvc)",status: "Partial" },
    { control: "Service ACL baseline", signal: "Drift from hardened DACL baseline",              status: "Alerting" }
  ],

  scenarios: [
    { name: "BizService (guided)",   type: "Guided",            result: "Escalation path reproduced", hardened: "Blocked after DACL fix", status: "Solved" },
    { name: "UpdateSvc (challenge)", type: "Unsolved Challenge",result: "Under analysis",             hardened: "Pending",               status: "Open" },
    { name: "Hardened baseline",     type: "Remediated",        result: "No escalation path",         hardened: "Verified",              status: "Hardened" }
  ],

  evidence: [
    { title: "Host-Only connectivity", phase: "Validation",            caption: "Kali 10.10.90.5 ↔ FIN-WKS02 10.10.90.20 on VMnet2 (screenshot placeholder)" },
    { title: "Nmap service scan",      phase: "Reconnaissance",        caption: "Open ports & service versions on FIN-WKS02 (screenshot placeholder)" },
    { title: "Nessus scan summary",    phase: "Vulnerability Scanning",caption: "Severity breakdown of reported findings (screenshot placeholder)" },
    { title: "Service config review",  phase: "Assessment",            caption: "BizService path & permissions review (screenshot placeholder)" },
    { title: "Snapshot restore",       phase: "Validation",            caption: "PRIVSHIFT-LOCAL-VERIFIED snapshot recovery (screenshot placeholder)" }
  ]
};
