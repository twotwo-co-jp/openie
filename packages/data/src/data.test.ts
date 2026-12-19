import { describe, expect, it } from "vitest";
import { areaRepository } from "./index";

describe("areaRepository (sample)", () => {
  it("is flagged as sample data", async () => {
    expect((await areaRepository.meta()).isSample).toBe(true);
  });
  it("has unique ids and trends matching label count", async () => {
    const [areas, meta] = [await areaRepository.list(), await areaRepository.meta()];
    expect(new Set(areas.map((a) => a.id)).size).toBe(areas.length);
    for (const a of areas) expect(a.trend).toHaveLength(meta.trendLabels.length);
  });
  it("returns undefined for unknown id", async () => {
    expect(await areaRepository.get("nope")).toBeUndefined();
  });
});
