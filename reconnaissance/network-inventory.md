# A1 – Network inventory

## Scope
- Target hostname: `FIN-WKS02` (Windows 10 Pro, version 10.0.19045, 64-bit; Windows-side output).
- Target IP: `10.10.90.20/24`.
- Kali IP: `10.10.90.5/24`.
- Lab network: VirtualBox Host-Only, `10.10.90.0/24`.
- Evidence date: 2026-12-06.

## Nmap observations
The captured service/version scan (`nmap -n -Pn -sT -sV -p 135,139,445,3389`) at 20:40 EET reported:

| Port | State | Service / version | Notes |
|---|---|---|---|
| 135/tcp | filtered | msrpc | No response / filtered in this scan. |
| 139/tcp | filtered | netbios-ssn | No response / filtered in this scan. |
| 445/tcp | filtered | microsoft-ds | Later direct `nc` and Nmap test at 20:48 showed 445/tcp open; record both observations and their timestamps. |
| 3389/tcp | open | Microsoft Terminal Services | RDP listener identified. |

A separate OS detection run at 20:41 reported 3389/tcp and 5357/tcp open, but explicitly warned that OS detection was unreliable because the scan did not find at least one open and one closed port. The aggressive guesses (Windows 11 / XP) must not be treated as OS identification. Windows-side evidence identifies the target as Windows 10 Pro 10.0.19045.

## SMB and RPC enumeration
- Windows service state: `LanmanServer` and `LanmanWorkstation` Running.
- Windows SMB configuration: SMB1 disabled; SMB2 enabled.
- SMB listener: TCP/445 listening on the Windows host.
- `smbclient -L //10.10.90.20 -U finuser -m SMB3` listed `ADMIN$`, `C$`, and `IPC$`; subsequent SMB1 workgroup fallback timed out.
- `smbclient //10.10.90.20/IPC$ -U finuser -m SMB3` opened an IPC$ session.
- Access to `C$` and `ADMIN$` as `finuser` returned `NT_STATUS_ACCESS_DENIED`.
- `rpcclient srvinfo` returned host `10.10.90.20`, platform ID 500, OS version 10.0, server type 0x1003. `enumdomains` and `querydominfo` disconnected.
- NetExec (`nxc smb`) did not run due to a Python dependency/import exception; it is not a successful assessment result.

## Native Nmap files
The three original Nmap exports, OS detection output and saved SMB/RPC findings are included unchanged in [evidence/](evidence/). All five match the original Kali SHA-256 manifest, retained alongside a portable relative-path manifest. The technical lead accepted A1.
