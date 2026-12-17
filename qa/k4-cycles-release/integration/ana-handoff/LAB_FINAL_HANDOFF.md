# LAB K4 — final source handoff (13.12.2026)

Candidate: 291e896b2a1094133a7afeebc36ca0dc64d19ef9; tree 2455737259deb11770fe5a5eb422cbaddb2bed88. The exact 59-path delta is pinned in lab-final-delta.json. Current base: 8c8c0dd123821d263ea0dade260d2e67e166d795. This is an unpublished source candidate, not a Windows release.

For ANA developer integration, use a Git work copy containing both pinned commits and the current target commit. Run:

`node qa/k4-cycles-release/integration/ana-handoff/merge_lab_candidate.cjs qa/k4-cycles-release/integration/ana-handoff/lab-final-delta.json EXACT_TARGET_COMMIT`

The tool compares full path/mode/type/blob maps, rejects conflicts and source tampering, preserves all unrelated paths, and constructs only a temporary-index Git tree. It does not change working files, branch, dashboard, or refs. REVIEW is not acceptance. The final Windows/Edge, full regression, check/gate/package, CRC and publication remain ANA responsibilities; never replace the current dashboard with the historic integrated ZIP. The historic package-ana-r60-integrated.py pins the old dist tree and old monolithic K4 HTML; do not run it against this candidate as if it were current. Current K4 uses dist/lab-k4/index.html and six external local assets. Preserve all runtime paths and use the current package allowlist.

Historical targeted checks: 13755; not a fresh full regression. No Work/Codex/Actions, no branch, PR, force push. The handoff itself is in an unreferenced candidate commit; no direct cross-chat delivery claimed.
