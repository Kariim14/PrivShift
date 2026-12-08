# PrivShift — Project 9 final assessment handover

**Target:** FIN-WKS02 / 10.10.90.20 | **Evidence date:** 6 December 2026

Consolidated submission for the `assessment` branch. A1 and A2 were accepted by the technical lead; A3 documents the existing findings. No additional reconnaissance, scanning, or exploitation was performed for this revision.

## Repository layout
- `reconnaissance/`: A1 documentation and `evidence/` containing all three original Nmap exports, OS detection output and the original SMB/RPC summary.
- `vulnerability-assessment/`: consolidated A3 report, findings CSV, CVSS justifications, manual assessment and Nessus limitations.
- `screenshots-redacted/`: 30 evidence screenshots from the earlier reviewed package. Three images retain the previous credential/activation-code redactions; unredacted originals are not included.
- `SHA256SUMS.txt`: portable integrity manifest for all included files except itself.

## Evidence integrity
All five supplied Kali evidence files matched the SHA-256 values in the original Kali manifest. Five duplicate copies in the source ZIP were byte-identical and omitted. The original manifest is preserved unchanged as `reconnaissance/evidence/SHA256SUMS-kali-original.txt` (its paths refer to Kali). A relative-path manifest in the same folder allows verification after extraction. Run `sha256sum -c SHA256SUMS.txt` from the package root to verify the entire submission.

## Accepted limitations
- Nessus Essentials native export/reporting was unavailable under the user's license; manually compiled findings and screenshots are accepted substitutes.
- F-05 and F-06: confirmed weak permissions; CVSS v3.1 scores remain pending validated impact assumptions during A4. No unsupported score is assigned.
- F-04: SMB Signing Not Required remains scanner-reported and independently unconfirmed.
- Successful authenticated Nessus scanning was not evidenced; manual baseline findings are distinct from scanner findings.

The original Nmap export gap from the previous revision is resolved by inclusion in this package. The remaining validation limitations do not block handover under the latest team feedback. No new scan is required.

## GitHub integration
Extract this ZIP, then merge its folders into the private repository's `assessment` branch. Review existing files and staged content before committing. Do not upload the ZIP itself, prior drafts, unredacted evidence, credentials, activation codes, or VM artifacts. Actual GitHub upload is not performed by this package.
