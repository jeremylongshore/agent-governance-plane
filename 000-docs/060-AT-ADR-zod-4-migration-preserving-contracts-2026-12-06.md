---
title: "ADR: Move to patched Zod 4 while preserving the contract domains"
date: 2026-12-06
author: Jeremy Longshore
type: Architecture Decision Record (ADR)
stability: INTERNAL — unstable — no public RFC
epic: standalone security fix (bead agp-9f0, GitHub issue #142)
status: Accepted
supersedes: none
source: package.json · src/contracts/_common.ts · src/contracts/gateway-message.ts · validation-migration.test.ts under src/contracts, src/policy and src/tenants
---

# ADR: Move to patched Zod 4 while preserving the contract domains

**Status:** Accepted (2026-12-06) · **Bead:** `agp-9f0` · **Issue:** #142

## Context

The required `Code (typecheck + tests)` check runs `bun audit --production`. It began
failing on every pull request, including documentation-only ones, when
[GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) (high) was
published against `zod` below 4.6.6. AGP depended on `zod` `^3.25.76` directly, and
`@stryker-mutator/core` pulled `zod` 4.4.3 through `mutation-server-protocol`. Both
are affected. No 3.x release carries the fix, so clearing the audit means a
dependency major.

The contracts in `src/contracts/` are Zod schemas, and they are frozen: a change
needs a bead and an ADR. A major version of the validation library can change what a
schema accepts without any line of the schema changing. Measured against the
pre-migration source, a bare upgrade to 4.6.6 changed three things:

| Area | Zod 3.25.76 | Zod 4.6.6, unmodified schemas |
|------|-------------|-------------------------------|
| `IsoTimestamp` (`journal-event.ts`, `trigger-source.ts`) | seconds optional; offset colon optional; offset digits unchecked | seconds required; colon required; offset range-checked |
| Seven `z.number().int()` fields | any integer-valued number | rejects values beyond the safe-integer range |
| `ToolCallResult.output` (`z.unknown()`) | key may be absent | key must be present |

The third matters on the wire: JSON has no `undefined`, so a result whose output was
`undefined` arrives with the key absent and would have been refused by the gateway.

The CCSC substrate made the same move under its ADR-005. This record follows its
approach.

## Decision

1. **Adopt patched Zod 4 directly.** Pin the direct dependency to `4.6.6` and add an
   `overrides` entry for the same version so the mutation-testing path resolves to
   one patched copy. Do not import from `zod/v3`, and do not add an audit exception.
2. **Keep the timestamp grammar.** `IsoTimestamp` becomes a `z.string().regex(...)`
   whose pattern is the exact expression Zod 3.25.76 generated for
   `datetime({ offset: true })`. AGP's own writers emit `Z` timestamps, so no
   existing journal depends on the wider forms; the grammar is preserved because the
   verifier must not start refusing input it accepted before.
3. **Keep the integer domain.** The seven fields (`seq`, `fencingToken`, `exitCode`,
   `attempts`, `livenessTimeoutMs`, `restartCount`, policy `priority`) use
   `legacyInteger()`: a number refined with `Number.isInteger`, with each field's
   existing sign and default constraints. This preserves acceptance of integer-valued
   numbers beyond the safe-integer range. It does not claim such values are exact.
   Tightening any of these fields is separate work.
4. **Keep `output` optional.** `ToolCallResult.output` is `z.unknown().optional()`.
   The inferred type is `output?: unknown`, which is what Zod 3 inferred.
5. **Replace the deprecated issue-code constant.** The two `superRefine` blocks pass
   `code: "custom"` in place of `z.ZodIssueCode.custom`. The emitted code is the same
   string.
6. **Do not treat Zod's diagnostics as a contract.** Built-in issue codes and message
   text follow the dependency major. `GatewayProtocolError` embeds the first issue's
   message for operators; that text changes and no caller parses it.

Policy evaluation, signing, canonical serialization, the journal format, the gateway
framing, tool identities and the CLI are unchanged.

## Evidence and limits

Three files named `validation-migration.test.ts`, under `src/contracts/`,
`src/policy/` and `src/tenants/`, hold 11 tests and 103 assertions over accept/reject
outcomes, parsed data and issue paths for every area above, plus records, strictness,
defaults, cross-field rules and message routing. They are split by layer because
contracts are a leaf and may not import the policy or tenant modules.

- The same files pass against the pre-migration tree (`origin/main` at `bfb0fca`,
  Zod 3.25.76) and against this change (Zod 4.6.6).
- Against the pre-migration tree with only the version raised to 4.6.6, four of the
  eleven tests fail: the timestamp test, both integer tests and the missing-output
  test.
- The existing suite passes unchanged: 361 passing and 8 skipped before, 372 passing
  and 8 skipped with the new files.
- `bun audit --production` reports no vulnerabilities.

Two differences remain and are intended: an unknown `kind` now reports issue code
`invalid_union` where Zod 3 reported `invalid_union_discriminator` (same path), and
built-in message text differs.

These cases are compatibility evidence over a chosen corpus, not a proof over every
input. The advisory concerns memory use while validating oversized constrained
collections; AGP's contracts declare no size-constrained collection, so this change
is made to restore the audit gate and remove the affected versions, not because an
exploit path through AGP was demonstrated.

## Rollback

Revert this change through a reviewed pull request, restoring source, lockfile and
the harness pin together. The audit failure would return and stay visible. Rollback
must not add an audit exception.
