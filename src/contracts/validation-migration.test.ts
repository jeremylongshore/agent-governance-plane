// Compatibility checks for the Zod 3.25.76 -> 4.6.6 migration (060-AT-ADR).
//
// Every expectation below was recorded against the pre-migration source running
// Zod 3.25.76 and must hold unchanged on Zod 4. The file imports only exported
// schemas, so it also runs as-is against the pre-migration tree. The policy-file
// and tenant-context cases live beside those modules (contracts are a leaf layer
// and may not import them). It asserts
// accept/reject outcomes, parsed data, and issue paths. It does not assert
// Zod's diagnostic message text or built-in issue codes, which follow the
// dependency major and are not a wire contract.

import { expect, test } from "bun:test";
import { IsoTimestamp } from "./_common.ts";
import { ApprovalRequest } from "./channel-adapter.ts";
import { GatewayMessage, ToolCallResult } from "./gateway-message.ts";
import { JournalEvent } from "./journal-event.ts";
import { OutboxDelivery } from "./outbox-delivery.ts";
import { PolicyVerdict } from "./policy-verdict.ts";
import { ExecResult } from "./sandbox-provider.ts";
import { SessionLease } from "./session-lease.ts";
import { TriggerEvent, TriggerHeartbeat, TriggerSourceSpec } from "./trigger-source.ts";

const TS = "2026-12-05T23:30:49Z";
const UNSAFE_INT = 2 ** 53 + 2; // integer-valued, beyond Number.MAX_SAFE_INTEGER

const journalBase = {
  v: 2,
  seq: 1,
  ts: TS,
  prevHash: null,
  hash: "a".repeat(64),
  kind: "k",
  actor: "session_owner",
  payload: {},
  signature: `${"A".repeat(86)}==`,
} as const;
const leaseBase = { sessionId: "s", ownerInstanceId: "o", heartbeatAt: TS, expiresAt: TS } as const;
const outboxBase = { id: "i", eventKind: "k", summary: "s", enqueuedAt: TS } as const;
const triggerBase = { triggerId: "t", source: "s", kind: "manual", firedAt: TS, correlationId: "c" } as const;

test("timestamp grammar is the pre-migration grammar, in both directions", () => {
  const accepted = [
    "2026-12-05T23:30:49Z",
    "2026-12-05T23:30:49.123Z",
    "2026-12-05T23:30Z", // seconds were optional
    "2026-12-05T23:30:49+02:00",
    "2026-12-05T23:30:49+0200", // colon in the offset was optional
    "2026-12-05T23:30:49-99:99", // offset digits were not range-checked
    "2024-02-29T00:00:00Z",
  ];
  const rejected = [
    "2026-12-05T23:30:49", // no Z or offset
    "2026-12-05 23:30:49Z",
    "2026-02-29T00:00:00Z", // not a leap year
    "2026-13-01T00:00:00Z",
    "2026-12-05T24:00:00Z",
    "2026-12-05T23:30:49+02",
    "2026-12-05t23:30:49z",
    "2026-12-05T23:30:60Z",
    "",
  ];
  for (const s of accepted) expect([s, IsoTimestamp.safeParse(s).success]).toEqual([s, true]);
  for (const s of rejected) expect([s, IsoTimestamp.safeParse(s).success]).toEqual([s, false]);
  expect(IsoTimestamp.safeParse(1764977449).success).toBe(false);
});

test("integer fields keep their pre-migration domain, including beyond the safe-integer range", () => {
  const exit = (n: number) => ExecResult.safeParse({ exitCode: n, stdout: "", stderr: "" }).success;
  for (const n of [0, 1, -1, UNSAFE_INT, -UNSAFE_INT, 1e21, 1e308]) expect([n, exit(n)]).toEqual([n, true]);
  for (const n of [1.5, Number.NaN, Number.POSITIVE_INFINITY]) expect([n, exit(n)]).toEqual([n, false]);

  const seq = (n: number) => JournalEvent.safeParse({ ...journalBase, seq: n }).success;
  expect(seq(UNSAFE_INT)).toBe(true);
  for (const n of [0, -1, 1.5]) expect([n, seq(n)]).toEqual([n, false]);

  const token = (n: number) => SessionLease.safeParse({ ...leaseBase, fencingToken: n }).success;
  expect(token(UNSAFE_INT)).toBe(true);
  for (const n of [0, -1, 1.5]) expect([n, token(n)]).toEqual([n, false]);

  const attempts = (n: number) => OutboxDelivery.safeParse({ ...outboxBase, attempts: n }).success;
  for (const n of [0, UNSAFE_INT]) expect([n, attempts(n)]).toEqual([n, true]);
  for (const n of [-1, 1.5]) expect([n, attempts(n)]).toEqual([n, false]);

  const liveness = (n: number | null) =>
    TriggerSourceSpec.safeParse({ id: "x", kind: "cron", livenessTimeoutMs: n }).success;
  for (const n of [1, UNSAFE_INT, null]) expect([n, liveness(n)]).toEqual([n, true]);
  for (const n of [0, -1, 1.5]) expect([n, liveness(n)]).toEqual([n, false]);

  const restarts = (n: number) =>
    TriggerHeartbeat.safeParse({ sourceId: "x", running: true, lastEventAt: null, restartCount: n }).success;
  for (const n of [0, UNSAFE_INT]) expect([n, restarts(n)]).toEqual([n, true]);
  for (const n of [-1, 1.5]) expect([n, restarts(n)]).toEqual([n, false]);
});

test("a tool-call result with no output key is still a valid gateway message", () => {
  const noOutput = { id: "a", sessionId: "s", kind: "tool_call_result", ok: true };
  expect(ToolCallResult.safeParse(noOutput).success).toBe(true);
  expect(GatewayMessage.safeParse(noOutput).success).toBe(true);
  // What actually crosses the socket: JSON has no `undefined`, so a result
  // whose output was undefined arrives with the key absent.
  const overTheWire = JSON.parse(JSON.stringify({ ...noOutput, output: undefined }));
  expect("output" in overTheWire).toBe(false);
  expect(GatewayMessage.safeParse(overTheWire).success).toBe(true);
  for (const output of [null, 0, "", { nested: [1] }]) {
    const r = GatewayMessage.safeParse({ ...noOutput, output });
    expect(r.success).toBe(true);
    if (r.success && r.data.kind === "tool_call_result") expect(r.data.output).toEqual(output);
  }
});

test("record fields accept plain objects only and default to an empty object", () => {
  const payload = (v: unknown) => TriggerEvent.safeParse({ ...triggerBase, payload: v });
  expect(payload({ a: { b: [1] } }).success).toBe(true);
  for (const v of [[1], null, "x", new Map(), new Date(0)]) expect(payload(v).success).toBe(false);
  const defaulted = TriggerEvent.parse(triggerBase);
  expect(defaulted).toEqual({ ...triggerBase, dedupeKey: null, sessionId: null, payload: {} });
});

test("journal events fill the reserved fields, keep their key set, and stay strict", () => {
  const parsed = JournalEvent.parse(journalBase);
  expect(Object.keys(parsed).sort()).toEqual(
    [
      "actor",
      "approval_binding_type",
      "correlation_id",
      "gsb_receipt_tip_hash",
      "hash",
      "intendant_identity_uri",
      "kind",
      "on_behalf_of",
      "payload",
      "prevHash",
      "seq",
      "signature",
      "signing_key_id",
      "tenant_id",
      "ts",
      "v",
    ].sort(),
  );
  expect(parsed).toEqual({
    ...journalBase,
    tenant_id: null,
    signing_key_id: null,
    approval_binding_type: null,
    intendant_identity_uri: null,
    on_behalf_of: null,
    correlation_id: null,
    gsb_receipt_tip_hash: null,
  });
  expect(JournalEvent.safeParse({ ...journalBase, unexpected: 1 }).success).toBe(false);
  expect(JournalEvent.safeParse({ ...journalBase, v: 1 }).success).toBe(false);
});

test("defaults are still filled in", () => {
  expect(SessionLease.parse({ ...leaseBase, fencingToken: 1 }).status).toBe("active");
  expect(OutboxDelivery.parse(outboxBase)).toEqual({
    ...outboxBase,
    status: "pending",
    attempts: 0,
    deliveredAt: null,
  });
});

test("cross-field rules still reject, at the same paths", () => {
  const bare = PolicyVerdict.safeParse({ decision: "require", reason: "r" });
  expect(bare.success).toBe(false);
  if (!bare.success) {
    expect(bare.error.issues.map((i) => [i.code, i.path])).toEqual([["custom", ["ruleId"]]]);
    expect(bare.error.issues[0]?.message).toBe("a 'require' verdict must name the rule that demands approval");
  }
  expect(PolicyVerdict.parse({ decision: "allow", reason: "r" })).toEqual({
    decision: "allow",
    reason: "r",
    ruleId: null,
    tier: null,
  });

  const notRequire = ApprovalRequest.safeParse({
    messageId: "m",
    sessionId: "s",
    tool: "Bash",
    verdict: { decision: "allow", reason: "r" },
  });
  expect(notRequire.success).toBe(false);
  if (!notRequire.success) {
    expect(notRequire.error.issues.map((i) => [i.code, i.path])).toEqual([["custom", ["verdict", "decision"]]]);
  }
  expect(
    ApprovalRequest.safeParse({
      messageId: "m",
      sessionId: "s",
      tool: "Bash",
      verdict: { decision: "require", reason: "r", ruleId: "rule-1" },
    }).success,
  ).toBe(true);
});

test("gateway messages are still routed by kind, and an unknown kind is rejected at that key", () => {
  const base = { id: "a", sessionId: "s" };
  const valid = [
    { ...base, kind: "tool_call_request", tool: "Bash", args: { cmd: "ls" }, actor: "claude_process" },
    { ...base, kind: "policy_verdict", verdict: { decision: "deny", reason: "r" } },
    { ...base, kind: "tool_call_result", ok: false, output: "x" },
    { ...base, kind: "error", message: "m" },
  ];
  for (const m of valid) expect([m.kind, GatewayMessage.safeParse(m).success]).toEqual([m.kind, true]);
  const unknown = GatewayMessage.safeParse({ ...base, kind: "nope" });
  expect(unknown.success).toBe(false);
  if (!unknown.success) expect(unknown.error.issues.map((i) => i.path)).toEqual([["kind"]]);
  expect(GatewayMessage.safeParse({ ...base, kind: "error", message: "" }).success).toBe(false);
  expect(
    GatewayMessage.safeParse({ ...base, kind: "tool_call_request", tool: "Bash", args: [], actor: "claude_process" })
      .success,
  ).toBe(false);
});
