import { describe, expect, it } from "vitest";
import { deliveredProjectCount, isDelivered, projectData } from "./projectData";

describe("isDelivered", () => {
  it("leaves out pre-launch work, assessments and academic projects", () => {
    expect(isDelivered({ status: "Pre-launch", category: "personal" })).toBe(false);
    expect(isDelivered({ status: "Live", category: "assessment" })).toBe(false);
    expect(isDelivered({ status: "Delivered", category: "academic" })).toBe(false);
    expect(isDelivered({ status: "Live", category: "client" })).toBe(true);
  });

  it("counts every other project", () => {
    expect(deliveredProjectCount).toBe(projectData.filter(isDelivered).length);
    expect(deliveredProjectCount).toBeLessThan(projectData.length);
  });
});
