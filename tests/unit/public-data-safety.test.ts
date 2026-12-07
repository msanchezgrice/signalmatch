import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { isUuid } from "../../src/lib/utils";

describe("public marketplace data safety", () => {
  const source = readFileSync("src/server/db/read.ts", "utf8");

  it("keeps seeded creator personas out of public directory queries", () => {
    expect(source).toContain("u.clerk_user_id not like 'seed_%'");
  });

  it("keeps seeded and example-domain campaigns out of public queries", () => {
    expect(source).toContain("owner.clerk_user_id not like 'seed_%'");
    expect(source).toContain("lower(p.url) not like '%example.com%'");
  });

  it("validates UUIDs before querying public or builder detail records", () => {
    expect(source).toContain("isUuid(");
    expect(isUuid("67a21ab8-e709-42ce-a5cf-822685a43f6b")).toBe(true);
    expect(isUuid("nonexistent")).toBe(false);
    expect(isUuid("example-maya-lin")).toBe(false);
  });
});
