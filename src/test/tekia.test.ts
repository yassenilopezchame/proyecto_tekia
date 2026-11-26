import { describe, expect, it } from "vitest";
import { buildRecommendation } from "@/lib/tekia-advisor";
import { TEKIA_CATALOG, hasAdvantage } from "@/lib/tekia-catalog";

describe("Tekia advisor recommendations", () => {
  it("recommends a dedicated GPU and high-performance computers for 3D architecture", () => {
    const rec = buildRecommendation({
      useCase: "arquitectura",
      activities: ["AutoCAD y Revit", "Blender y programas 3D"],
      otherActivities: "",
      budgetMxn: 29000,
      budgetPresetLabel: "Más de $25,000",
      priorities: ["Que permita ejecutar programas exigentes"],
    });

    expect(rec.profileTitle).toContain("3D");
    expect(rec.specs.find((s) => s.termKey === "gpu")?.value).toContain("Dedicada");
    expect(rec.computers[0]?.dedicatedGpu).toBe(true);
    expect(rec.budgetNote).toBeUndefined();
  });

  it("recommends budget-friendly integrated graphics for study under $8,000 MXN", () => {
    const rec = buildRecommendation({
      useCase: "estudio",
      activities: ["Microsoft Office", "Navegadores y videollamadas"],
      otherActivities: "",
      budgetMxn: 7800,
      budgetPresetLabel: "Menos de $8,000",
      priorities: ["Que tenga buena duración de batería"],
    });

    expect(rec.specs.find((s) => s.termKey === "gpu")?.value).toContain("integrados");
    expect(rec.computers[0]?.priceMxn).toBeLessThanOrEqual(8000);
  });

  it("warns transparently when budget is tighter than matching catalog options", () => {
    const rec = buildRecommendation({
      useCase: "video",
      activities: ["Premiere Pro y edición de video"],
      otherActivities: "",
      budgetMxn: 6000,
      budgetPresetLabel: "",
      priorities: ["Que permita ejecutar programas exigentes"],
    });

    expect(rec.budgetNote).toContain("ajustado");
    expect(rec.computers.length).toBe(3);
  });

  it("has valid unique IDs and MXN prices across catalog items", () => {
    const ids = new Set(TEKIA_CATALOG.map((c) => c.id));
    expect(ids.size).toBe(TEKIA_CATALOG.length);
    for (const c of TEKIA_CATALOG) {
      expect(c.priceMxn).toBeGreaterThan(5000);
    }
  });

  it("marks comparator advantages accurately on only the winning side", () => {
    expect(hasAdvantage(16, 8, true)).toBe(true);
    expect(hasAdvantage(8, 16, true)).toBe(false);
    expect(hasAdvantage(7490, 10990, false)).toBe(true);
    expect(hasAdvantage(10990, 7490, false)).toBe(false);
    expect(hasAdvantage(16, 16, true)).toBe(false);
  });
});