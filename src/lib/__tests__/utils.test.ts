import { describe, it, expect } from "vitest";
import { cn, formatCurrency, formatDate, formatPercent } from "@/lib/utils";

describe("cn", () => {
  it("merges class names", () => {
    const result = cn("text-red-500", "text-blue-500");
    expect(result).toBe("text-blue-500");
  });

  it("handles conditional classes", () => {
    const result = cn("base", false && "hidden", "extra");
    expect(result).toContain("base");
    expect(result).toContain("extra");
    expect(result).not.toContain("hidden");
  });

  it("handles undefined and null", () => {
    const result = cn("base", undefined, null);
    expect(result).toBe("base");
  });
});

describe("formatCurrency", () => {
  it("formats zero", () => {
    expect(formatCurrency(0)).toBe("$0");
  });

  it("formats whole numbers", () => {
    expect(formatCurrency(1234)).toBe("$1,234");
  });

  it("formats large numbers", () => {
    expect(formatCurrency(1000000)).toBe("$1,000,000");
  });

  it("rounds decimal values", () => {
    expect(formatCurrency(1234.56)).toBe("$1,235");
  });

  it("handles negative values", () => {
    expect(formatCurrency(-500)).toBe("-$500");
  });
});

describe("formatDate", () => {
  it("formats a date string", () => {
    const result = formatDate("2026-01-15");
    expect(result).toBe("Jan 15, 2026");
  });

  it("formats a Date object", () => {
    const result = formatDate(new Date("2026-07-20"));
    expect(result).toBe("Jul 20, 2026");
  });

  it("formats month boundary dates", () => {
    expect(formatDate("2026-12-31")).toBe("Dec 31, 2026");
  });
});

describe("formatPercent", () => {
  it("formats whole percents", () => {
    expect(formatPercent(75)).toBe("75%");
  });

  it("rounds decimal percents", () => {
    expect(formatPercent(33.3)).toBe("33%");
  });

  it("formats zero", () => {
    expect(formatPercent(0)).toBe("0%");
  });

  it("formats 100%", () => {
    expect(formatPercent(100)).toBe("100%");
  });
});
