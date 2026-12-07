# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.111] - 2026-12-07

### Changed

- docs(readme): say AGP reimplements the CCSC kernel, matching ADR 040 (#144) (351998a)

## [0.1.110] - 2026-12-06

### Changed

- docs(readme): add a commercial setup and support section (#141) (bdd56dc)

## [0.1.109] - 2026-12-06

### Fixed

- fix(deps): move to patched Zod 4.6.6 while preserving the contract domains (#143) (4c33a29)

## [0.1.108] - 2026-10-14

### Changed

- docs: display official Intent Solutions Select partner badge (#138) (e436bda)
- chore(beads): commit the stranded interactions export and the Dolt sync.remote (#135) (2076dec)

## [0.1.107] - 2026-09-24

### Fixed

- fix(release): re-pin package.json in .harness-hash on every version bump (#136) (b34483f)

## [0.1.106] - 2026-09-24

### Changed

- chore(deps): bump vendored audit-harness to 1.4.0 (#134) (252955b)
- chore(deps): bump DavidAnson/markdownlint-cli2-action from 24 to 24.1.0 (#132) (f81a671)

## [0.1.105] - 2026-08-25

### Changed

- chore(funding): add Ko-fi alongside the existing funding sources (c80a74f)
- docs(readme): add the Ko-fi support badge (7a70fca)

## [0.1.104] - 2026-08-17

### Fixed

- fix(audit): clarify cross-chain proof semantics (#133) (a47e7a8)

### Changed

- Clarify that `gsb_receipt_tip_hash` proves an observed global Bob's Big Brain governance-chain position, not an exact query read set or why an action occurred. `reconstructGovernanceTipsAt` is now the truthful preferred projection name; `reconstructKnowledgeAt` remains as a deprecated compatibility alias.

## [0.1.103] - 2026-08-17

### Changed

- docs(adr): name Bob's Big Brain as the GSB compose target (#131) (6b76a80)
- chore(beads): move remaining Intendants roadmap to intent-os; clear AGP board (067e749)

## [0.1.102] - 2026-07-15

### Changed

- docs: reconcile IAM Bob Intendant links (#130) (7006b15)
- chore(beads): close agp-dc1 — audit-harness v1.3.0 bump merged (PR #129) (515365d)

## [0.1.101] - 2026-07-14

### Changed

- chore(test): bump vendored audit-harness v1.1.5 -> v1.3.0 (#129) (7a28e78)
- chore(beads): CTO board triage — clear + righten open items (98fd0eb)

## [0.1.100] - 2026-07-13

### Changed

- **BREAKING:** refactor(cli)!: extract the watcher agent out of AGP into bob-the-intendant (#128) (e790504)

## [0.1.99] - 2026-07-12

### Added

- feat(journal): signed-in cross-chain causal pointer (journal ↔ GSB receipt) (#127) (02b5495)

## [0.1.98] - 2026-07-12

### Added

- feat(triggers): meaningfulness filter — drop draft/prerelease releases by default (non-spam) (#126) (58de4d1)

### Changed

- chore(beads): close agp-eva.1.8 (intendants extracted to private repo) + file repo-dress/dedup follow-up (06b5f38)
- chore(beads): sync JSONL — extraction gate 5/5 ready; agp-eva.1.8 filed for the move (d9d7083)

## [0.1.97] - 2026-07-12

### Added

- feat(install): one-command installer + extraction-readiness ADR (gate conditions 4 & 5) (#125) (6255c7d)

## [0.1.96] - 2026-07-11

### Changed

- chore(deps): bump DavidAnson/markdownlint-cli2-action from 23 to 24 (#119) (270dbd2)
- chore(beads): close agp-eva.1.7 (notify-mode cron live) + drop stale dep on .1.6 (a1790f7)

## [0.1.95] - 2026-07-11

### Added

- feat(triggers): watcher notify-mode — one-way webhook delivery, no HITL needed, safe to cron (#124) (6c136cb)

### Changed

- chore(beads): sync interactions log alongside the Slice-0 close-out JSONL (bf23261)
- chore(beads): close agp-eva.1.5 with live-dogfood evidence; file .1.6 (Slack HITL) + .1.7 (cron, dep .1.6) + harness-bump bead (0ec97d6)

## [0.1.94] - 2026-07-11

### Added

- feat(triggers): Slice-0 governed GitHub watcher — agp watch through runMediated with all three invariants (#123) (064f000)

## [0.1.93] - 2026-07-10

### Added

- feat(contracts): trigger-source contract — Slice 0 of Intendants (governed background agents) (#122) (2ddb66d)

### Changed

- chore(beads): add agp-ugk (cost-aware policy lane) linked to #118 (c3f23d1)
- chore(beads): close Topology C cores agp-3s4.3.1 + .4.1 (PR #117) (ca3320d)

## [0.1.92] - 2026-06-25

### Added

- feat(sandbox): Topology C enforcement cores (.3.1 orchestration + .4.1 fail-closed gate) (#117) (bedcdaa)

### Changed

- chore(beads): scope Topology C .3 and .4 into CI-core + real-infra sub-beads (b791216)

## [0.1.91] - 2026-06-25

### Changed

- docs(pages): full-width single-column CSS override for the minimal theme (28e073a)

## [0.1.90] - 2026-06-25

### Changed

- docs(pages): enable GitHub Pages (minimal theme, README as landing) + link it (c6ef2ca)

## [0.1.89] - 2026-06-25

### Changed

- docs(readme): comprehensive rewrite to current architecture (73e525a)
- chore(beads): close agp-g1h (AGP one-pager/operator-audit gist refreshed to v0.1.87) (6339d32)

## [0.1.88] - 2026-06-25

### Changed

- docs(aar): release report for v0.1.87 (on_behalf_of reservation + board verdict) (68a8c22)
- chore(beads): close agp-dxp.1 (on_behalf_of reserved + board verdict recorded, PR #116) (c187fc0)

## [0.1.87] - 2026-06-24

### Added

- feat(journal): reserve on_behalf_of principal field + record thinker-canon board verdict (#116) (4d97c21)

### Changed

- chore(beads): file the multi-tenant authority-model decision (agp-dxp / #115) (4b7c09c)
- chore(beads): file a task to refresh the stale AGP one-pager/operator-audit gist (29e1fad)

## [0.1.86] - 2026-06-24

### Changed

- chore(deps): bump actions/upload-artifact from 4 to 7 (#82) (016de06)
- chore(deps): bump actions/checkout from 6 to 7 (#102) (eb51e12)
- chore(beads): close Topology C PR-1 children (allowlist verdict + egress policy) (72eb012)

## [0.1.85] - 2026-06-24

### Added

- feat(sandbox): Topology C egress-allowlist core (preflight verdict + egress policy) (#114) (e4b44e8)

### Changed

- chore(beads): scope the Topology C egress-allowlist epic into four child beads (f3445bf)

## [0.1.84] - 2026-06-24

### Changed

- docs(claude-md): add architecture map + refresh stale status line (77aaa96)

## [0.1.83] - 2026-06-24

### Changed

- chore(review): Greptile utilization map + wire 3 high-value levers (#113) (2d25d96)

## [0.1.82] - 2026-06-24

### Changed

- chore(review): adopt Greptile (.greptile/ config), replacing CodeRabbit + Gemini (#112) (58be30e)

## [0.1.81] - 2026-06-23

### Changed

- docs: record the ACS conformance decision in CLAUDE.md + AGENTS.md (#111) (7ef309e)
- chore(beads): sync agp-ed4 closed state (aa834d9)

## [0.1.80] - 2026-06-22

### Changed

- docs(decr): ISEDC council ruling on ACS conformance + the Q5 revisit (agp-ed4) (#110) (185c624)

## [0.1.79] - 2026-06-22

### Changed

- docs(adr): Topology C model-only egress-allowlist design (agp-3s4) (#109) (d6a4ab5)

## [0.1.78] - 2026-06-22

### Changed

- docs(decr): nonce-HITL convergence evaluation — defer (agp-4na.5) (#108) (eaeafe7)

## [0.1.77] - 2026-06-22

### Changed

- ci(dogfood): budget-scope the witnessed real-Claude run's default task (agp-0m3) (#107) (e40d200)

## [0.1.76] - 2026-06-22

### Changed

- docs(tenants): multi-tenant readiness ARCH + single-tenant gate ADR (agp-pne.3) (#106) (92b2aaa)

## [0.1.75] - 2026-06-22

### Changed

- test(journal): non-breaking tenant_id round-trip migration test (agp-pne.2) (#105) (c95505d)

## [0.1.74] - 2026-06-22

### Added

- feat(tenants): single-tenant model + fail-closed guard + static no-toggle test (agp-pne.1) (#104) (d0ee5ea)

## [0.1.73] - 2026-06-22

### Fixed

- fix(claims): broaden the banned-claim regex to cover missed repudiation variants (agp-g68) (#103) (5e59082)

## [0.1.72] - 2026-06-21

### Added

- feat(claims): unlock the multi-harness claim, gated on the green contract + concurrent tests (agp-cln.4) (#101) (b15efbd)

## [0.1.71] - 2026-06-21

### Added

- feat(intendants): gated live Codex path (LiveCodexProcess) — provisional interception (agp-cln.2) (#99) (fc741aa)

## [0.1.70] - 2026-06-21

### Changed

- test(channels): prove two concurrent harness sessions share one channel without echo loops (agp-cln.3) (#98) (71778d0)

## [0.1.69] - 2026-06-21

### Added

- feat(intendants): CodexIntendant + deterministic reference proving the contract is generic (agp-cln.1) (#97) (38c42b6)

## [0.1.68] - 2026-06-21

### Added

- feat(daemon): off/warn/enforce identity gate that refuses unverified intendants (agp-z26.4) (#96) (50b7f8a)

## [0.1.67] - 2026-06-21

### Added

- feat(verify): Ed25519 v0 verification backend that mints the verified identity URI (agp-z26.3) (#95) (37aae9a)

## [0.1.66] - 2026-06-21

### Added

- feat(verify): pluggable Verifier seam + IntendantManifest contract (agp-z26.2) (#94) (672217b)

## [0.1.65] - 2026-06-21

### Added

- feat(journal): record which intendant ran via intendant_identity_uri (agp-z26.1) (#93) (e54ffbc)

## [0.1.64] - 2026-06-21

### Added

- feat(daemon): transactional outbox for at-least-once channel delivery (agp-4na.3) (#92) (d203f2f)

## [0.1.63] - 2026-06-21

### Added

- feat(daemon): durable session lease + crash recovery (agp-4na.2) (#91) (b6f51bc)

## [0.1.62] - 2026-06-21

### Added

- feat(security): fail-closed secret-value exfiltration guard at journal + channel boundaries (#90) (65e68eb)

## [0.1.61] - 2026-06-21

### Changed

- docs(substrate): reconcile CCSC substrate boundary (adapt-and-harden) + surface secret-value guard (#89) (8abbb9e)

## [0.1.60] - 2026-06-21

### Changed

- docs(roadmap): add post-v0 execution roadmap and reconcile bd<->GitHub mirror (#87) (8071ab9)

## [0.1.59] - 2026-06-13

### Changed

- chore(beads): close agp-3g0 (live dogfood validated) + agp-92v (Epic 06 complete); file dogfood-perf follow-on (9c17dec)
- chore(beads): close agp-9sz (container socket fixed); note agp-3g0 (Topology B works) (7f844f9)
- chore(beads): close agp-dt4 (reproducible CI dogfood green); note agp-3g0 (Docker-literal pending agp-9sz) (9911d15)

### Fixed

- fix(dogfood): give the manual container run real headroom (timeout 1200s / job 30m) (#81) (44fada9)
- fix(sandbox): container gate-socket connect under --cap-drop ALL (agp-9sz) (#80) (53577ae)

## [0.1.58] - 2026-06-12

### Added

- feat(ci): deterministic governed-loop dogfood as a required gate (agp-dt4) (#79) (e9013c2)

## [0.1.57] - 2026-06-12

### Fixed

- fix(dogfood): add a hard timeout to the governed-run step + job (#78) (a0e33fd)

## [0.1.56] - 2026-06-12

### Fixed

- fix(dogfood): kill the fake-green + run the reproducible dogfood on the host path (#77) (6c4f6dd)

## [0.1.55] - 2026-06-12

### Changed

- chore(beads): note agp-dt4 (reproducible dogfood shipped) + agp-3g0 (substance proven; CI trigger pending) (a75c2e0)

### Fixed

- fix(readme): escape the dash in the Apache-2.0 license badge (was rendering '404: badge not found') (#76) (72da876)

## [0.1.54] - 2026-06-12

### Added

- feat(dogfood): reproducible CI dogfood workflow + evidence bundle; real ccsc-2oy run proven (agp-dt4) (#75) (fb08770)

## [0.1.53] - 2026-06-12

### Changed

- docs: enhance + sync the one-line tagline (README + package.json) (#74) (7f115df)

## [0.1.52] - 2026-06-12

### Changed

- docs(readme): refresh README/AGENTS/CLAUDE — real description, sprite→intendant, current status (#73) (64a4791)

## [0.1.51] - 2026-06-12

### Changed

- refactor(naming): rename "sprite" → "intendant" (038-AT-ADR) (#72) (5a899f6)

## [0.1.50] - 2026-06-12

### Added

- feat(claude-sprite): Topology B — run the Claude harness in a Docker container (agp-9sz) (#71) (4055dd6)

## [0.1.49] - 2026-06-12

### Added

- feat(claude-sprite): live dogfood gate wiring — real Claude governed end-to-end (agp-3g0 Increment 1) (#70) (4cc1246)

### Changed

- chore(beads): close epics agp-7j5 (repo governance) + agp-upt (release discipline) — shipped v0.1.47 (f247c37)

## [0.1.48] - 2026-06-12

### Added

- feat(governance): finish repo-governance + release-discipline epics (agp-7j5, agp-upt) (#69) (1a005b9)

### Changed

- chore(beads): close agp-4na.1/.4 + agp-e3b (shipped v0.1.46); revert 4na.2/.3 to open (post-v0); file agp-7r4 (mutation toolchain) (85d349c)

## [0.1.47] - 2026-06-11

### Added

- feat(test-infra): close agp-e3b P1/P2 gaps — mutation gate + BDD acceptance layer (#68) (a308e52)

## [0.1.46] - 2026-06-11

### Added

- feat(sandbox): credential injection + verified network isolation (#67) (7da34f7)

### Changed

- chore(beads): close agp-e7c (Slack receiver shipped); file + flag agp-ed4 (ACS adoption, pending ISEDC) (ca886d6)

## [0.1.45] - 2026-06-08

### Added

- feat(slack): production Socket Mode interaction receiver — complete the HITL round-trip (agp-e7c) (#66) (1190891)

### Changed

- docs(000-docs): ACS-adoption ADR (031), re-filed Paradigm/Centaur decision (032), agp-e7c receiver spec (033) (#65) (4ba8c3c)

## [0.1.44] - 2026-06-06

### Changed

- docs(landscape): refresh competitor landscape + answer blueprint §8.5 (#64) (b2aa32b)
- chore(beads): close Epic 11 (agp-6mq) after PR #62 (261acbc)

## [0.1.43] - 2026-06-05

### Added

- feat(epic11): scan commit subjects for banned claims — close claim-control (#62) (c270437)

### Changed

- chore(beads): close Epic 04 (agp-ixv) after PR #61; file Slack receiver follow-on agp-e7c (2f9fa9d)

## [0.1.42] - 2026-06-04

### Added

- feat(epic04): complete the CLI — channel axis, run tests, fix stale docs (#61) (193f107)

## [0.1.41] - 2026-06-04

### Changed

- chore(deps): bump vendored audit-harness to v1.1.5 (#60) (15aedcc)

## [0.1.40] - 2026-06-03

### Changed

- docs(substrate): flag CCSC secret-value guard for Epic-04 re-sync (f75f375)
- chore(beads): close Epic 05 (agp-oqh) + 4 children after PR #59 (8bb989e)

## [0.1.39] - 2026-06-03

### Added

- feat(epic05): internal Gateway protocol — Unix-socket transport, fail-closed (#59) (3ee2f65)

### Changed

- chore(beads): record Biome linter done; mutation skipped per decision (agp-e3b) (f80200d)

## [0.1.38] - 2026-06-03

### Changed

- test(L2): add Biome linter as a hard gate (from /implement-tests; skip mutation) (#58) (5dcde2d)
- chore(beads): record audit-harness vendoring done (agp-e3b) + Epic 11 hash-pin substrate (agp-6mq) (d01c762)

## [0.1.37] - 2026-06-03

### Changed

- test(L1): vendor @intentsolutions/audit-harness v1.1.4 + wire hash-pin & escape-scan (#57) (94e3476)

## [0.1.36] - 2026-06-03

### Changed

- ci(L1): add a pre-commit hook mirroring the CI gates (from /implement-tests) (#56) (af35161)

## [0.1.35] - 2026-06-03

### Changed

- test+docs: deep /audit-tests pass — RTM/personas/journeys + fix two real gaps (#55) (1fd9319)
- chore(beads): file backlog for deferred /audit-tests P1/P2 gaps (e4f9cb0)

## [0.1.34] - 2026-06-03

### Changed

- ci: enforce an aggregate test-coverage floor (from /audit-tests) (#54) (171e2e8)
- chore(beads): record bd-sync note interaction for Epic 06 milestone (4eb6982)
- chore(beads): close Epic 06 build children (agp-1lp/e4w/c0b/df6); file live-dogfood follow-on agp-3g0 (8b58fe2)

## [0.1.33] - 2026-06-03

### Added

- feat(epic06): Claude Code sprite — first real harness adapter, gate-only mediation (#53) (93fb344)

## [0.1.32] - 2026-06-03

### Changed

- chore(bd): resolve durability-timing decision — keep agp-4na.2/.3 post-v0 (89f0b13)

## [0.1.31] - 2026-06-03

### Changed

- chore(bd): conflict-review fixes for agp-4na hardening epic (7e2c38d)

## [0.1.30] - 2026-06-03

### Changed

- chore(bd): file peer-runtime audit governance-plane hardening epic (agp-4na, GH #52) (96ec190)
- chore(beads): close Epic 09 (agp-9r8) + policy bead agp-6z0 after #51 (e75e50b)

## [0.1.29] - 2026-06-03

### Added

- feat(epic09): production policy engine — strictest-wins, dangerous guard, doctor validation (#51) (d3d067a)

### Changed

- chore(beads): close Epic 10 (agp-qn7) + journal bead agp-oub after #49 (635e22c)

## [0.1.28] - 2026-06-03

### Added

- feat(epic10): harden audit journal — offline verifier, head checkpoint, pubkey verify, rotation (#49) (c9058c9)

### Changed

- chore(beads): close Epic 08 (agp-yep) + slack bead agp-9sk after #48 (ee65699)

## [0.1.27] - 2026-06-02

### Added

- feat(epic08): Slack channel adapter with nonce-bound HITL approvals (#48) (d74fa0c)

## [0.1.26] - 2026-06-02

### Changed

- chore(deps): bump DavidAnson/markdownlint-cli2-action from 18 to 23 (#37) (b093860)
- chore(beads): close Epic 07 (agp-yvo) + sandbox bead agp-aol after #47 (6742ed8)

## [0.1.25] - 2026-06-02

### Added

- feat(epic07): Docker sandbox provider — honest isolation, pinning, mount denial (#47) (13b14d5)

### Changed

- chore(beads): close agp-1hp (Epic 04 daemon runtime shipped in #46); note epic remainder (5347816)

## [0.1.24] - 2026-06-02

### Added

- feat(epic04): daemon orchestration + agp run/verify/sessions (reference subsystems) (#46) (6e9577f)

### Changed

- chore(beads): reconcile Epic 03 closed state in Dolt after rapid-write-race revert (fe46d1e)
- chore(beads): close Epic 03 (agp-nsd) + contract bead agp-6yj after #45 (e479e30)

## [0.1.23] - 2026-06-02

### Added

- feat(epic03): define the 6 AGP core contracts (zod schemas, fixtures, tests) (#45) (cb35cb3)

### Changed

- chore(beads): re-close agp-7vh after rapid-write-race revert (4e98263)
- chore(beads): close agp-eo8 (Epic 04 CLI foundation shipped in #44); note epic remainder (dae1c80)

## [0.1.22] - 2026-06-02

### Added

- feat(epic04): AGP CLI foundation — project, CI code-gates, fail-closed init/doctor (#44) (c2b6d2e)

### Changed

- chore(beads): close agp-7vh (Epic 02 decision shipped in #43); note epic remainder (1b62869)

## [0.1.21] - 2026-06-01

### Changed

- docs(epic02): accept vendor-subset ADR + establish substrate boundary contract (#43) (477b13f)
- chore(beads): re-close agp-1lf/um4/dz2 after rapid-write-race revert (5b92f88)
- chore(beads): close agp-dz2 (AAR template shipped in #42); note Epic 01/15 state (e19a5e3)

## [0.1.20] - 2026-06-01

### Changed

- docs(epic01): reusable AAR template for epic/release closeouts (#42) (8664618)
- chore(beads): close agp-ps3 (v0.2.0 rollback + pre-1.0 clamp shipped in #41) (c45bb59)

## [0.1.19] - 2026-06-01

### Added

- feat(epic11): MARKETING_CLAIMS registry + claims-as-code scanner (#40) (79afc92)

### Changed

- chore(beads): close agp-um4 (claim registry shipped in #40); note epic remainder (1f0572f)
- chore(beads): close agp-1lf (substrate-extraction ADR drafted in #39) (8c0e247)

### Fixed

- fix(release): roll back accidental v0.2.0 + clamp pre-1.0 auto-bumps to patch (#41) (a0d8641)

## [0.1.18] - 2026-06-01

### Changed

- docs(epic02): CCSC substrate-extraction strategy ADR (Proposed) (#39) (14a14a8)
- chore(beads): close Epic 00 (agp-5l8) and children .9/.10 after #38 merge (aefbb31)

## [0.1.17] - 2026-06-01

### Changed

- docs(epic00): planning-cleanup AAR + promote doc-drift to a hard gate (#38) (86f722f)
- chore(beads): close agp-q4v (release gate shipped in #36) (2719614)

## [0.1.16] - 2026-06-01

### Changed

- ci(release): gate auto-release on substantive commits (#36) (f258b8b)

## [0.1.15] - 2026-06-01

### Changed

- chore(beads): reconcile agp-4lb closed state in Dolt after branch-switch divergence (935f803)

## [0.1.14] - 2026-06-01

### Changed

- chore(beads): close agp-4lb (Keep a Changelog + release-workflow alignment shipped in #35) (d4bce98)

## [0.1.13] - 2026-06-01

### Fixed

- fix(release): Keep a Changelog conformance + conformant auto-entries; rewrite CLAUDE.md (#35) (b314e70)

## [0.1.12] - 2026-05-28

### Changed

- chore(deps): bump actions/checkout from 4 to 6 (#2) (e02c3fb)

## [0.1.11] - 2026-05-28

- chore(beads): close 8 Epic 00 child beads after PRs #29-#33 merged (f88e050)

## [0.1.10] - 2026-05-28

- fix(c3,c4): normalize Phase B version ladder + refresh live CCSC LoC (#33) (c2704ac)

## [0.1.9] - 2026-05-28

- fix(c1,c2): drop demo-first framing and Forrester deadline as build drivers (#32) (a69cb74)

## [0.1.8] - 2026-05-28

- fix(c10a,c10b): clarify decision authority hierarchy and ISEDC scope (#31) (5a8f61f)

## [0.1.7] - 2026-05-28

- fix(c9): normalize canonical AGP repo path + renumber doc cross-refs (#30) (1400892)

## [0.1.6] - 2026-05-28

- fix(c7): correct AGP auth language to match Claude Code session model (#29) (154a000)

## [0.1.5] - 2026-05-28

- chore(ci,docs): replace broken Node CI with docs-actually-validate workflow + tighten PR template + commit audit reports (#34) (f790dc4)

## [0.1.4] - 2026-05-28

- chore(beads): file Epic 00 child beads (C1-C10) + mirror to GH issues #19-#28 (f5b0511)

## [0.1.3] - 2026-05-28

- chore(beads): refresh issues.jsonl after Epic 00/01 description updates (91b849c)

## [0.1.2] - 2026-05-28

- docs(000-docs): replace /repo-dress placeholders with Phase A council foundation (b569e6c)

## [0.1.1] - 2026-05-28

- bd init: initialize beads issue tracking (18fad0c, f3ff2cf)

## [0.1.0] - 2026-05-28

### Added

- Initial governance dressing for agent-governance-plane (f59bd9c)
- README, LICENSE, CODE_OF_CONDUCT, CONTRIBUTING, SECURITY, SUPPORT
- CI/CD workflows (markdown lint, banned-claim scan, doc-drift, release automation)
- Phase A council foundation docs in `000-docs/` (ISEDC decision record + master blueprint + operator audit + adversarial review)
- GitHub issue templates and PR template
- Dependabot configuration
- EditorConfig and gitattributes

[Unreleased]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.111...HEAD
[0.1.111]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.110...v0.1.111
[0.1.110]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.109...v0.1.110
[0.1.109]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.108...v0.1.109
[0.1.108]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.107...v0.1.108
[0.1.107]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.106...v0.1.107
[0.1.106]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.105...v0.1.106
[0.1.105]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.104...v0.1.105
[0.1.104]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.103...v0.1.104
[0.1.103]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.102...v0.1.103
[0.1.102]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.101...v0.1.102
[0.1.101]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.100...v0.1.101
[0.1.100]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.99...v0.1.100
[0.1.99]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.98...v0.1.99
[0.1.98]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.97...v0.1.98
[0.1.97]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.96...v0.1.97
[0.1.96]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.95...v0.1.96
[0.1.95]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.94...v0.1.95
[0.1.94]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.93...v0.1.94
[0.1.93]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.92...v0.1.93
[0.1.92]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.91...v0.1.92
[0.1.91]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.90...v0.1.91
[0.1.90]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.89...v0.1.90
[0.1.89]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.88...v0.1.89
[0.1.88]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.87...v0.1.88
[0.1.87]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.86...v0.1.87
[0.1.86]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.85...v0.1.86
[0.1.85]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.84...v0.1.85
[0.1.84]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.83...v0.1.84
[0.1.83]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.82...v0.1.83
[0.1.82]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.81...v0.1.82
[0.1.81]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.80...v0.1.81
[0.1.80]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.79...v0.1.80
[0.1.79]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.78...v0.1.79
[0.1.78]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.77...v0.1.78
[0.1.77]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.76...v0.1.77
[0.1.76]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.75...v0.1.76
[0.1.75]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.74...v0.1.75
[0.1.74]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.73...v0.1.74
[0.1.73]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.72...v0.1.73
[0.1.72]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.71...v0.1.72
[0.1.71]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.70...v0.1.71
[0.1.70]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.69...v0.1.70
[0.1.69]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.68...v0.1.69
[0.1.68]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.67...v0.1.68
[0.1.67]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.66...v0.1.67
[0.1.66]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.65...v0.1.66
[0.1.65]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.64...v0.1.65
[0.1.64]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.63...v0.1.64
[0.1.63]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.62...v0.1.63
[0.1.62]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.61...v0.1.62
[0.1.61]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.60...v0.1.61
[0.1.60]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.59...v0.1.60
[0.1.59]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.58...v0.1.59
[0.1.58]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.57...v0.1.58
[0.1.57]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.56...v0.1.57
[0.1.56]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.55...v0.1.56
[0.1.55]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.54...v0.1.55
[0.1.54]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.53...v0.1.54
[0.1.53]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.52...v0.1.53
[0.1.52]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.51...v0.1.52
[0.1.51]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.50...v0.1.51
[0.1.50]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.49...v0.1.50
[0.1.49]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.48...v0.1.49
[0.1.48]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.47...v0.1.48
[0.1.47]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.46...v0.1.47
[0.1.46]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.45...v0.1.46
[0.1.45]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.44...v0.1.45
[0.1.44]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.43...v0.1.44
[0.1.43]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.42...v0.1.43
[0.1.42]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.41...v0.1.42
[0.1.41]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.40...v0.1.41
[0.1.40]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.39...v0.1.40
[0.1.39]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.38...v0.1.39
[0.1.38]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.37...v0.1.38
[0.1.37]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.36...v0.1.37
[0.1.36]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.35...v0.1.36
[0.1.35]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.34...v0.1.35
[0.1.34]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.33...v0.1.34
[0.1.33]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.32...v0.1.33
[0.1.32]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.31...v0.1.32
[0.1.31]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.30...v0.1.31
[0.1.30]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.29...v0.1.30
[0.1.29]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.28...v0.1.29
[0.1.28]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.27...v0.1.28
[0.1.27]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.26...v0.1.27
[0.1.26]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.25...v0.1.26
[0.1.25]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.24...v0.1.25
[0.1.24]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.23...v0.1.24
[0.1.23]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.22...v0.1.23
[0.1.22]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.21...v0.1.22
[0.1.21]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.20...v0.1.21
[0.1.20]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.19...v0.1.20
[0.1.19]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.18...v0.1.19
[0.1.18]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.17...v0.1.18
[0.1.17]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.16...v0.1.17
[0.1.16]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.15...v0.1.16
[0.1.15]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.14...v0.1.15
[0.1.14]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.13...v0.1.14
[0.1.13]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.12...v0.1.13
[0.1.12]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.11...v0.1.12
[0.1.11]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.10...v0.1.11
[0.1.10]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.9...v0.1.10
[0.1.9]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.8...v0.1.9
[0.1.8]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.7...v0.1.8
[0.1.7]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.6...v0.1.7
[0.1.6]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.5...v0.1.6
[0.1.5]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.4...v0.1.5
[0.1.4]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.3...v0.1.4
[0.1.3]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/jeremylongshore/agent-governance-plane/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/jeremylongshore/agent-governance-plane/releases/tag/v0.1.0
