// INTERNAL — unstable — no public RFC.
//
// Shared primitives for the AGP core contracts. These schemas are AGP-internal
// and aligned with the CCSC kernel (which uses zod) that AGP vendors per ADR
// 009. Breaking changes to any core contract require a Bead + an ADR — see each
// contract's 000-docs/0NN-AT-CONT-*.md "Stability" section.

import { z } from "zod";

/** Stability marker stamped in every contract module's header comment. */
export const CONTRACT_STABILITY = "INTERNAL — unstable — no public RFC" as const;

/** SHA-256 as 64 lowercase hex chars (journal hash / prevHash). */
export const Sha256Hex = z
  .string()
  .regex(/^[0-9a-f]{64}$/, "must be 64 lowercase hex chars (sha256)");

/** Ed25519 signature, base64 of a 64-byte signature (88 chars incl. padding). */
export const Ed25519SignatureB64 = z
  .string()
  .regex(/^[A-Za-z0-9+/]{86}==$/, "must be base64-encoded 64-byte Ed25519 (88 chars)");

/**
 * RFC 3339 / ISO-8601 timestamp with a mandatory `Z` or numeric offset.
 *
 * The pattern is the exact expression Zod 3.25.76 used for
 * `z.string().datetime({ offset: true })`. It is spelled out here because the
 * Zod 4 `datetime` grammar differs (it requires seconds and a colon in the
 * offset), and the journal `ts` and trigger timestamps must keep accepting
 * exactly what they accepted before the dependency major (060-AT-ADR).
 */
const ISO_TIMESTAMP_PATTERN =
  /^((\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\d|3[01])|(0[469]|11)-(0[1-9]|[12]\d|30)|(02)-(0[1-9]|1\d|2[0-8])))T([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|([+-]\d{2}:?\d{2}))$/;
export const IsoTimestamp = z.string().regex(ISO_TIMESTAMP_PATTERN, "must be an ISO-8601 datetime with Z or an offset");

/**
 * An integer-valued number with no safe-integer ceiling.
 *
 * Zod 4's `.int()` rejects integers beyond `Number.MAX_SAFE_INTEGER`; Zod 3's
 * did not. Contract fields that were `z.number().int()` use this instead so the
 * dependency major does not silently narrow them (060-AT-ADR). Sign and default
 * constraints are applied by each field. Returns a fresh schema on every call.
 */
export function legacyInteger() {
  return z.number().refine((n) => Number.isInteger(n), "must be an integer");
}

/**
 * The only actors AGP's policy engine may trust. Mirrors CCSC: a tool call is
 * attributable either to the human session owner or to the agent process.
 */
export const Actor = z.enum(["session_owner", "claude_process"]);
export type Actor = z.infer<typeof Actor>;
