// Policy-file compatibility checks for the Zod 3.25.76 -> 4.6.6 migration
// (060-AT-ADR). Recorded against the pre-migration source; must hold on Zod 4.

import { expect, test } from "bun:test";
import { PolicyFile } from "./engine.ts";

const UNSAFE_INT = 2 ** 53 + 2; // integer-valued, beyond Number.MAX_SAFE_INTEGER

test("rule priority keeps its pre-migration integer domain", () => {
  const priority = (n: number) => PolicyFile.safeParse({ rules: [{ id: "r", effect: "allow", priority: n }] }).success;
  for (const n of [0, -5, UNSAFE_INT]) expect([n, priority(n)]).toEqual([n, true]);
  for (const n of [1.5, Number.NaN, Number.POSITIVE_INFINITY]) expect([n, priority(n)]).toEqual([n, false]);
});

test("the policy file is strict, and a rule drops unknown keys and defaults its tool", () => {
  expect(PolicyFile.safeParse({ rules: [], extra: 1 }).success).toBe(false);
  expect(PolicyFile.parse({ rules: [{ id: "a", effect: "allow", bogus: 1 }] })).toEqual({
    rules: [{ id: "a", effect: "allow", tool: "*" }],
  });
  expect(PolicyFile.safeParse({ rules: [{ id: "", effect: "allow" }] }).success).toBe(false);
  expect(PolicyFile.safeParse({ rules: [{ id: "a", effect: "maybe" }] }).success).toBe(false);
});
