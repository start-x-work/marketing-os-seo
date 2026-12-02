import { describe, expect, it } from "vitest";
import { auditLLMO } from "./llmo/audit";
import { auditSite } from "./site/audit";

describe("public destinations", () => {
  it("refuses a loopback URL for LLMO and site audits", async () => {
    await expect(auditLLMO("http://127.0.0.1/")).rejects.toThrow();
    await expect(auditSite("http://127.0.0.1/")).rejects.toThrow();
  });
});
