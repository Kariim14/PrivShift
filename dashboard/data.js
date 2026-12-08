
/* ============================================================
   PrivShift Monitor — VERIFIED PROJECT DATASET
   Course: CCY4202 — Advanced Penetration Testing
   Project 9: Windows Service Misconfiguration Privilege Escalation

   Data is based on the team's Final Technical Handover
   dated 8 December 2026.

   Important:
   - Scanner findings and manual findings are distinguished.
   - Pending CVSS values are intentionally not invented.
   - Potential detections are not presented as observed events.
   - No passwords, hashes, or sensitive credential material
     are included in this dashboard.
   - Read-only academic reporting dashboard.
   ============================================================ */

window.PRIVSHIFT_DATA = {

  meta: {
    sample: false,
    project: "PrivShift — Windows Service Misconfiguration Privilege Escalation",
    course: "CCY4202 — Advanced Penetration Testing (Project 9)",
    role: "Ganna — PrivShift Monitor & Documentation",
    generated: "2026-12-08",

    lab: {
      attacker: {
        name: "Kali Linux",
        ip: "10.10.90.5",
        note: "Attacker / security analysis workstation"
      },

      target: {
        name: "FIN-WKS02",
        ip: "10.10.90.20",
        note: "Windows 10 Pro 22H2 x64 · Build 19045"
      },

      network: {
        name: "privshift",
        type: "KVM/libvirt isolated virtual network",
        bridge: "virbr9",
        subnet: "10.10.90.0/24",
        mask: "255.255.255.0",
        dhcp: "Isolated lab configuration",
        gateway: "No external routing intended"
      }
    }
  },

  metrics: {
    assessedHosts: 1,
    scannerHigh: 1,
    scannerMedium: 3,
    customServices: 2,
    manualServiceWeaknesses: 2,
    standardPrivileges: 5,
    systemPrivileges: 28,
    accountRecords: 6,
    restoredServices: 1,
    firewallProfiles: 3
  },

  overview: {
    summary:
      "PrivShift is an authorized academic laboratory project investigating Windows service misconfigurations and their potential security impact. The assessment focused on FIN-WKS02, an isolated Windows 10 workstation. The team performed reconnaissance, vulnerability scanning, manual service-permission assessment, controlled validation, post-assessment review, and defensive analysis.",

    objectives: [
      "Establish and document an isolated laboratory environment using Kali Linux and FIN-WKS02.",
      "Perform network discovery, operating-system identification, and service reconnaissance.",
      "Assess scanner-reported vulnerabilities using Nessus Essentials and supporting evidence.",
      "Investigate excessive filesystem permissions affecting two custom Windows services.",
      "Compare standard-user and SYSTEM privilege information using collected laboratory evidence.",
      "Document the controlled SYSTEM proof-of-execution and service restoration verification.",
      "Review Windows security configuration, available audit settings, and defensive monitoring evidence.",
      "Provide practical remediation recommendations and document assessment limitations."
    ],

    scope:
      "The assessment covered one isolated Windows workstation, FIN-WKS02 (10.10.90.20), and the Kali analysis workstation (10.10.90.5) on the 10.10.90.0/24 laboratory network. The dashboard is a read-only reporting interface and does not execute attacks, modify services, or interact with the virtual machines.",

    disclaimer:
      "This dashboard reflects the documented academic laboratory evidence available in the team's Final Technical Handover. Scanner findings, manually assessed conditions, demonstrated results, and potential detection opportunities are identified separately. It does not claim that every recommended remediation was implemented or that every possible security event was detected."
  },

  lifecycle: [
    {
      phase: "Laboratory Setup & Isolation",
      status: "Done"
    },
    {
      phase: "Reconnaissance & Enumeration",
      status: "Done"
    },
    {
      phase: "Vulnerability Scanning",
      status: "Done"
    },
    {
      phase: "Manual Vulnerability Assessment",
      status: "Done"
    },
    {
      phase: "Controlled Service Validation",
      status: "Done"
    },
    {
      phase: "Post-Assessment Review",
      status: "Done"
    },
    {
      phase: "Defensive Analysis",
      status: "Partial"
    },
    {
      phase: "Documentation & Reporting",
      status: "Done"
    }
  ],

  nmap: [
    {
      port: 3389,
      proto: "tcp",
      state: "open",
      service: "ms-wbt-server",
      version: "Microsoft Terminal Services / RDP",
      observation:
        "RDP was reported open during the documented reconnaissance."
    },
    {
      port: 445,
      proto: "tcp",
      state: "open",
      service: "microsoft-ds",
      version: "SMB",
      observation:
        "SMB was reported open in a subsequent scan. An earlier observation reported this port as filtered."
    },
    {
      port: 5357,
      proto: "tcp",
      state: "open",
      service: "wsdapi",
      version: "Web Services for Devices",
      observation:
        "Reported open in a subsequent scan."
    },
    {
      port: 135,
      proto: "tcp",
      state: "filtered",
      service: "msrpc",
      version: "Microsoft Windows RPC",
      observation:
        "Initially reported as filtered. Do not interpret this as a confirmed open service."
    },
    {
      port: 139,
      proto: "tcp",
      state: "filtered",
      service: "netbios-ssn",
      version: "NetBIOS Session Service",
      observation:
        "Initially reported as filtered."
    }
  ],

  vulns: [

    {
      id: "F-01",
      name: "SWEET32 — 3DES Cipher Support",
      category: "Cryptographic Weakness",
      severity: "High",
      cvss: 7.5,
      cvssVersion: "CVSS v3.0",
      host: "FIN-WKS02",
      source: "Scanner",
      plugin: "42873",
      cve: "CVE-2016-2183",

      description:
        "Nessus reported support for the 3DES cipher, associated with the SWEET32 vulnerability. The scanner assigned a CVSS v3.0 score of 7.5.",

      remediation:
        "Disable 3DES and other obsolete cipher suites. Configure supported TLS protocols and modern cryptographic algorithms."
    },

    {
      id: "F-02",
      name: "SSL Certificate Cannot Be Trusted",
      category: "Certificate Configuration",
      severity: "Medium",
      cvss: 6.5,
      cvssVersion: "CVSS v3.0",
      host: "FIN-WKS02",
      source: "Scanner",
      plugin: "51192",
      cve: "Not assigned",

      description:
        "Nessus reported that the SSL certificate could not be trusted. This finding relates to certificate trust and validation.",

      remediation:
        "Use a certificate issued by a trusted certificate authority, verify the certificate chain, and maintain valid certificate configuration."
    },

    {
      id: "F-03",
      name: "SSL Self-Signed Certificate",
      category: "Certificate Configuration",
      severity: "Medium",
      cvss: 6.5,
      cvssVersion: "CVSS v3.0",
      host: "FIN-WKS02",
      source: "Scanner",
      plugin: "57582",
      cve: "Not assigned",

      description:
        "Nessus reported a self-signed SSL certificate. This finding is related to the certificate condition also represented by F-02 and should not be interpreted as a completely independent business impact.",

      remediation:
        "Replace self-signed certificates used for trusted services with certificates issued by an appropriate trusted certificate authority."
    },

    {
      id: "F-04",
      name: "SMB Signing Not Required",
      category: "Protocol / Hardening",
      severity: "Medium",
      cvss: 5.3,
      cvssVersion: "CVSS v3.0",
      host: "FIN-WKS02",
      source: "Scanner",
      plugin: "57608",
      cve: "Not assigned",

      description:
        "Nessus reported that SMB signing was not required. This configuration can weaken protection against message tampering in relevant network scenarios. The scanner result was not independently confirmed through a separate manual validation.",

      remediation:
        "Require SMB signing through the applicable Windows security policy and verify the effective client and server configuration."
    },

    {
      id: "F-05",
      name: "Excessive Filesystem Permissions — BizService",
      category: "Windows Service Misconfiguration",
      severity: "High",
      cvss: null,
      cvssVersion: "Pending",
      host: "FIN-WKS02",
      source: "Manual",
      plugin: "Not applicable",
      cve: "Not assigned",

      description:
        "Manual assessment identified excessive filesystem permissions on the BizService executable directory. BUILTIN\\Users had Modify permissions. The service executable was configured to run as LocalSystem, creating a potential privilege-escalation risk if an unauthorized user can modify the executable or its contents.",

      remediation:
        "Remove unnecessary Modify permissions for standard users from the service directory and executable. Restrict modification to Administrators and SYSTEM. Review the service account and apply least-privilege principles."
    },

    {
      id: "F-06",
      name: "Excessive Filesystem Permissions — UpdateSvc",
      category: "Windows Service Misconfiguration",
      severity: "High",
      cvss: null,
      cvssVersion: "Pending",
      host: "FIN-WKS02",
      source: "Manual",
      plugin: "Not applicable",
      cve: "Not assigned",

      description:
        "Manual assessment identified excessive filesystem permissions affecting the UpdateSvc executable directory. The service was configured to run as LocalSystem. The assessment supports a service-directory permission weakness; however, native DLL search-order exploitation was not established.",

      remediation:
        "Restrict write permissions on the UpdateSvc directory and executable. Review DLL loading behavior and use secure library-loading practices. Validate the effective permissions after remediation."
    }
  ],

  privilege: {
    before: {
      label: "Standard User",
      account: "FIN-WKS02\\finuser",
      privilegeCount: 5,
      groups: "Users; Remote Desktop Users",
      integrity: "Medium",
      context:
        "The documented standard-user baseline contained 5 privileges: 1 enabled and 4 disabled."
    },

    after: {
      label: "SYSTEM",
      account: "NT AUTHORITY\\SYSTEM",
      privilegeCount: 28,
      groups: "SYSTEM",
      integrity: "System",
      context:
        "The documented SYSTEM proof record contained 28 privileges: 16 enabled and 12 disabled. SYSTEM identity was demonstrated during the controlled proof-of-execution."
    },

    vector:
      "BizService — excessive filesystem permissions and controlled service validation",

    note:
      "The collected proof supports execution under NT AUTHORITY\\SYSTEM. The precise initiating operation security context was not independently established by the available screenshots. The privilege comparison represents documented account observations and should not be interpreted as a claim that every privilege was enabled."
  },

  defensive: [

    {
      control: "Windows File System Auditing",
      signal: "Success and Failure auditing configured",
      status: "Enabled",
      observation:
        "The documented post-assessment configuration showed File System auditing enabled for Success and Failure events."
    },

    {
      control: "Windows Process Creation Auditing",
      signal: "Process Creation auditing configured",
      status: "Enabled",
      observation:
        "The documented configuration showed Process Creation auditing enabled for Success events."
    },

    {
      control: "Windows Security Log",
      signal: "Standard-user access to Security log",
      status: "Partial",
      observation:
        "The standard user was denied access to the Security log, while administrative access was available."
    },

    {
      control: "Windows Object Access Auditing",
      signal: "Event ID 4663 — file access",
      status: "Observed",
      observation:
        "An Event ID 4663 observation was documented after an experimental audit-rule change. The reported activity concerned file reading; executable modification was not confirmed by this event."
    },

    {
      control: "Windows Service Monitoring",
      signal: "Service installation and configuration events",
      status: "Partial",
      observation:
        "Relevant monitoring opportunities include Event IDs 7045, 7040, 7000, 7009, and 7036. Their inclusion here describes potential monitoring sources, not proof that all these events were observed during the demonstration."
    },

    {
      control: "Windows Process Monitoring",
      signal: "Process creation and termination",
      status: "Partial",
      observation:
        "Event IDs 4688 and 4689 can support process monitoring when the relevant audit policies are configured. Complete event correlation was not established."
    },

    {
      control: "Post-Test Service Event Review",
      signal: "Matching service events in post-test query",
      status: "Pending",
      observation:
        "The documented post-test service-event query returned no matching records and an empty CSV. This is a telemetry limitation and must not be interpreted as proof that no relevant activity occurred."
    },

    {
      control: "Microsoft Defender Antivirus",
      signal: "Antivirus protection",
      status: "Enabled",
      observation:
        "The post-test configuration documented Microsoft Defender Antivirus as enabled."
    },

    {
      control: "Microsoft Defender Real-Time Protection",
      signal: "Real-time protection",
      status: "Enabled",
      observation:
        "Real-time protection was reported enabled in the post-test configuration."
    },

    {
      control: "Microsoft Defender Behavior Monitoring",
      signal: "Behavior monitoring",
      status: "Enabled",
      observation:
        "Behavior monitoring was reported enabled in the post-test configuration."
    },

    {
      control: "Microsoft Defender Tamper Protection",
      signal: "Tamper Protection",
      status: "Partial",
      observation:
        "Tamper Protection was documented as disabled in the post-test configuration."
    },

    {
      control: "Windows Firewall",
      signal: "Domain, Private, and Public profiles",
      status: "Enabled",
      observation:
        "All three firewall profiles were reported enabled in the post-test configuration. The active network profile was Public."
    }

  ],

  scenarios: [

    {
      name: "BizService — Controlled Validation",
      type: "Demonstrated",
      result:
        "A controlled proof service demonstrated execution under NT AUTHORITY\\SYSTEM.",
      hardened:
        "The original BizService executable was restored. Its hash matched the documented 6 December baseline, and the service was verified Running with Automatic startup.",
      status: "Completed"
    },

    {
      name: "UpdateSvc — Filesystem Permission Assessment",
      type: "Manual Assessment",
      result:
        "Excessive filesystem permissions were identified and documented.",
      hardened:
        "Native DLL search-order exploitation was not established. Permission remediation should be validated separately.",
      status: "Assessed"
    },

    {
      name: "Service Restoration Verification",
      type: "Post-Assessment",
      result:
        "The original BizService executable was restored and its hash matched the documented baseline.",
      hardened:
        "The service was reported Running and configured for Automatic startup. This does not prove that all filesystem permissions were remediated or that full laboratory cleanup was completed.",
      status: "Verified"
    },

    {
      name: "Defensive Monitoring Review",
      type: "Defensive Analysis",
      result:
        "Audit configuration and selected Windows event evidence were reviewed.",
      hardened:
        "Complete detection correlation was not established. The post-test service-event query returned no matching records.",
      status: "Partial"
    }

  ],

  evidence: [

    {
      title: "Laboratory Environment",
      phase: "Setup & Validation",
      caption:
        "Documented Kali Linux and FIN-WKS02 laboratory environment on the isolated privshift KVM/libvirt network. Supporting record: environment.txt."
    },

    {
      title: "Network Reconnaissance",
      phase: "Reconnaissance",
      caption:
        "Nmap observations and network assessment records. Port states varied between scan observations and are represented with that limitation."
    },

    {
      title: "BizService Permission Assessment",
      phase: "Manual Assessment",
      caption:
        "BizService filesystem permission evidence. Supporting record: BizApp-ACL.txt."
    },

    {
      title: "UpdateSvc Permission Assessment",
      phase: "Manual Assessment",
      caption:
        "UpdateSvc filesystem permission evidence. Supporting record: UpdateSvc-ACL.txt."
    },

    {
      title: "SYSTEM Proof Record",
      phase: "Controlled Validation",
      caption:
        "Documented proof-of-execution identity and privilege information. Supporting record: system-proof.txt."
    },

    {
      title: "Standard-User Privilege Baseline",
      phase: "Post-Assessment",
      caption:
        "Standard-user privilege information used for comparison. Supporting record: Standard-User-Baseline.txt."
    },

    {
      title: "Service Restoration Verification",
      phase: "Post-Assessment",
      caption:
        "BizService restoration and verification records. Supporting record: Restoration-Verification.txt."
    },

    {
      title: "Defender and Firewall Configuration",
      phase: "Defensive Analysis",
      caption:
        "Documented post-test Microsoft Defender and Windows Firewall configuration. Supporting record: Defender-Firewall-Status.txt."
    },

    {
      title: "Post-Test Service Event Review",
      phase: "Defensive Analysis",
      caption:
        "Post-test service-event query output. The documented query returned no matching records. Supporting record: Post-Test-Service-Events.csv."
    },

    {
      title: "Integrity Verification",
      phase: "Post-Assessment",
      caption:
        "SHA-256 integrity verification records for the documented project artifacts. Supporting record: SHA256SUMS.txt."
    }

  ]

};
