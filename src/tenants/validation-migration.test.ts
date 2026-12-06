// Tenant-context compatibility checks for the Zod 3.25.76 -> 4.6.6 migration
// (060-AT-ADR). Recorded against the pre-migration source; must hold on Zod 4.

import { expect, test } from "bun:test";
import { TenantContext } from "./tenant.ts";

test("the tenant context drops unknown keys and accepts only the single tenant", () => {
  expect(TenantContext.parse({ tenantId: "v0-single-operator", x: 1 })).toEqual({ tenantId: "v0-single-operator" });
  expect(TenantContext.parse({ tenantId: "v0-single-operator", operatorName: "op" })).toEqual({
    tenantId: "v0-single-operator",
    operatorName: "op",
  });
  expect(TenantContext.safeParse({ tenantId: "someone-else" }).success).toBe(false);
  expect(TenantContext.safeParse({}).success).toBe(false);
});
