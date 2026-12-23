import { describe, expect, it } from "vitest";
import { generalData } from "./generalData";

describe("toolkit", () => {
  it("keeps every skill's detail short enough for one line on its card", () => {
    for (const skill of generalData.skills.flatMap((g) => g.items)) {
      expect(skill.detail.length, skill.name).toBeLessThanOrEqual(18);
    }
  });
});
