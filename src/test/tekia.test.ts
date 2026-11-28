import { describe, expect, it } from "vitest";
import { BUDGET_PRESETS, PRIORITY_OPTIONS, USE_CASES, buildRecommendation, type AdvisorAnswers } from "@/lib/tekia-advisor";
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
      priorities: ["Que tenga una pantalla grande"],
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

    expect(rec.budgetNote).toBeDefined();
    expect(rec.computers).toHaveLength(0);
    expect(rec.alternatives).toHaveLength(0);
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

const baseAnswers: AdvisorAnswers = {
  useCase: "estudio", activities: ["Microsoft Office"], otherActivities: "",
  budgetMxn: 35000, budgetPresetLabel: "", priorities: [],
};

describe("Advisor budget and requirement corrections", () => {
  it("never exceeds any selected or entered maximum budget", () => {
    const finitePresetLimits: number[] = BUDGET_PRESETS.flatMap((preset) =>
      preset.maxBudgetMxn === null ? [] : [preset.maxBudgetMxn],
    );
    for (const budgetMxn of [3000, 6000, 7490, 10989, 21489, ...finitePresetLimits]) {
      for (const use of USE_CASES) {
        const rec = buildRecommendation({ ...baseAnswers, useCase: use.id, budgetMxn });
        for (const computer of [...rec.computers, ...rec.alternatives.map((item) => item.computer)]) {
          expect(computer.priceMxn).toBeLessThanOrEqual(budgetMxn);
          expect(TEKIA_CATALOG).toContain(computer);
        }
      }
    }
  });

  it("uses the real upper limit for each bounded preset and no maximum for the open range", () => {
    expect(BUDGET_PRESETS.map((preset) => preset.maxBudgetMxn)).toEqual([8000, 12000, 18000, 25000, null]);
  });

  it("does not impose an invented maximum for the more-than-$25,000 range", () => {
    const rec = buildRecommendation({ ...baseAnswers, budgetMxn: null, budgetPresetLabel: "Más de $25,000" });
    expect(rec.computers).toHaveLength(3);
    expect(rec.budgetNote).toBeUndefined();
  });

  it("uses the cheapest suitable computer even with a large budget", () => {
    const rec = buildRecommendation(baseAnswers);
    expect(rec.computers[0]?.id).toBe("acer-aspire-3-go");
    expect(rec.computers[0]?.priceMxn).toBe(7490);
  });

  it("does not recommend cheap integrated graphics for selected 3D programs", () => {
    const rec = buildRecommendation({ ...baseAnswers, activities: ["Blender y programas 3D"], budgetMxn: 12000 });
    expect(rec.computers).toHaveLength(0);
    expect(rec.alternatives.length).toBeGreaterThan(0);
    for (const item of rec.alternatives) {
      expect(item.computer.priceMxn).toBeLessThanOrEqual(12000);
      expect(item.limitations.length).toBeGreaterThan(0);
    }
    expect(rec.budgetNote).toBeDefined();
  });

  it("requires 16 GB RAM and sufficient CPU and storage for programming", () => {
    const rec = buildRecommendation({ ...baseAnswers, activities: ["Visual Studio Code y herramientas de programación"] });
    expect(rec.computers.length).toBeGreaterThan(0);
    for (const computer of rec.computers) {
      expect(computer.ramGb).toBeGreaterThanOrEqual(16);
      expect(computer.processorTier).toBeGreaterThanOrEqual(2);
      expect(computer.storageGb).toBeGreaterThanOrEqual(512);
    }
  });

  const priorityChecks: Record<string, (computer: (typeof TEKIA_CATALOG)[number]) => boolean> = {
    "Que sea ligera y fácil de transportar": (computer) => computer.weightKg <= 1.5,
    "Que tenga buena duración de batería": (computer) => computer.batteryHours >= 10,
    "Que sea rápida y tenga buen rendimiento": (computer) => computer.scores.performance >= 80,
    "Que tenga una pantalla grande": (computer) => computer.screenInches >= 15.6,
    "Que permita ejecutar programas exigentes": (computer) => computer.processorTier >= 3 && computer.ramGb >= 16,
    "Que pueda actualizarse en el futuro": (computer) => computer.upgradeable,
  };
  for (const priority of PRIORITY_OPTIONS) {
    it(`respects selected priority: ${priority}`, () => {
      const rec = buildRecommendation({ ...baseAnswers, priorities: [priority] });
      const check = priorityChecks[priority];
      expect(rec.computers.length).toBeGreaterThan(0);
      if (!check) throw new Error("Missing priority check");
      for (const computer of rec.computers) expect(check(computer)).toBe(true);
    });
  }

  it("does not claim a match when selected characteristics cannot be combined", () => {
    const rec = buildRecommendation({ ...baseAnswers, useCase: "arquitectura", priorities: ["Que sea ligera y fácil de transportar"] });
    expect(rec.computers).toHaveLength(0);
    expect(rec.budgetNote).toBeDefined();
  });

  it("recalculates results when budget or activities change", () => {
    const low = buildRecommendation({ ...baseAnswers, useCase: "video", budgetMxn: 12000 });
    const high = buildRecommendation({ ...baseAnswers, useCase: "video", budgetMxn: 21490 });
    const study = buildRecommendation({ ...baseAnswers, budgetMxn: 12000 });
    expect(low.computers).toHaveLength(0);
    expect(low.alternatives.every((item) => item.computer.priceMxn <= 12000 && item.explanation.length > 0)).toBe(true);
    expect(high.computers.map((computer) => computer.id)).toEqual(["lenovo-loq-15-rtx"]);
    expect(study.computers[0]?.id).toBe("acer-aspire-3-go");
  });

  it("recognizes demanding programs entered in other activities", () => {
    const rec = buildRecommendation({ ...baseAnswers, activities: ["Otros"], otherActivities: "Blender", budgetMxn: 21490 });
    expect(rec.computers.map((computer) => computer.id)).toEqual(["lenovo-loq-15-rtx"]);
  });

  it("does not invent compatibility for unknown programs", () => {
    const rec = buildRecommendation({ ...baseAnswers, activities: ["Otros"], otherActivities: "Programa especializado sin requisitos disponibles" });
    expect(rec.computers).toHaveLength(0);
    expect(rec.alternatives.length).toBeGreaterThan(0);
    expect(rec.alternatives.every((item) => item.limitations.length > 0)).toBe(true);
  });
});