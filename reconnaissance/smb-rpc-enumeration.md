# A1 – SMB / RPC enumeration transcript summary

**Target:** `10.10.90.20`
**Account used:** `finuser` (password deliberately omitted).

| Command / operation | Actual observation | Status |
|---|---|---|
| `smbclient -L //10.10.90.20 -U finuser -m SMB3` | Listed `ADMIN$`, `C$`, `IPC$`; SMB1 fallback/workgroup listing timed out. | Partial success |
| `smbclient //10.10.90.20/IPC$ -U finuser -m SMB3` | Interactive IPC$ session opened. | Success |
| `smbclient //10.10.90.20/C$ -U finuser -m SMB3` | `NT_STATUS_ACCESS_DENIED`. | Access denied |
| `smbclient //10.10.90.20/ADMIN$ -U finuser -m SMB3` | `NT_STATUS_ACCESS_DENIED`. | Access denied |
| `rpcclient -U finuser 10.10.90.20`, `srvinfo` | Returned host, platform ID 500, OS 10.0, server type 0x1003. | Success |
| `rpcclient enumdomains`, `querydominfo` | `NT_STATUS_CONNECTION_DISCONNECTED`. | Incomplete |
| `nxc smb ...` | Python import/dependency exception (`typing.Union` / `httpcore`). | Failed; do not report as completed |

The SMB1 fallback timeout does not negate the successful SMB3 share listing and IPC$ session. No password is included in this document.
