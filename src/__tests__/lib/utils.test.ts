import { formatPrice, formatPriceShort, formatDate, cn, getStatusLabel } from "@/lib/utils";

describe("formatPrice", () => {
  it("formats prices below 1 billion as millions", () => {
    expect(formatPrice(300_000_000)).toBe("300 mln UZS");
    expect(formatPrice(750_500_000)).toBe("751 mln UZS");
    expect(formatPrice(999_999_999)).toBe("1000 mln UZS");
  });

  it("formats prices at or above 1 billion with two decimals", () => {
    expect(formatPrice(1_000_000_000)).toBe("1.00 mlrd UZS");
    expect(formatPrice(1_500_000_000)).toBe("1.50 mlrd UZS");
    expect(formatPrice(2_437_980_000)).toBe("2.44 mlrd UZS");
  });

  it("handles zero", () => {
    expect(formatPrice(0)).toBe("0 mln UZS");
  });
});

describe("formatPriceShort", () => {
  it("formats prices below 1 billion as M", () => {
    expect(formatPriceShort(300_000_000)).toBe("300M");
    expect(formatPriceShort(750_000_000)).toBe("750M");
  });

  it("formats prices at or above 1 billion as B with one decimal", () => {
    expect(formatPriceShort(1_000_000_000)).toBe("1.0B");
    expect(formatPriceShort(1_500_000_000)).toBe("1.5B");
    expect(formatPriceShort(2_500_000_000)).toBe("2.5B");
  });

  it("handles zero", () => {
    expect(formatPriceShort(0)).toBe("0M");
  });
});

describe("formatDate", () => {
  it("formats YYYY-MM strings to Mon YYYY", () => {
    expect(formatDate("2026-11")).toBe("Nov 2026");
    expect(formatDate("2025-01")).toBe("Jan 2025");
    expect(formatDate("2027-06")).toBe("Jun 2027");
    expect(formatDate("2024-12")).toBe("Dec 2024");
  });

  it("handles all twelve months", () => {
    const expected = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    expected.forEach((mon, i) => {
      const month = String(i + 1).padStart(2, "0");
      expect(formatDate(`2025-${month}`)).toBe(`${mon} 2025`);
    });
  });
});

describe("cn", () => {
  it("joins truthy class strings with spaces", () => {
    expect(cn("foo", "bar", "baz")).toBe("foo bar baz");
  });

  it("filters out falsy values", () => {
    expect(cn("foo", false, undefined, null, "bar")).toBe("foo bar");
  });

  it("returns empty string when all values are falsy", () => {
    expect(cn(false, undefined, null)).toBe("");
  });

  it("handles a single class", () => {
    expect(cn("solo")).toBe("solo");
  });

  it("handles empty input", () => {
    expect(cn()).toBe("");
  });
});

describe("getStatusLabel", () => {
  it("maps known statuses to human-readable labels", () => {
    expect(getStatusLabel("under_construction")).toBe("Under Construction");
    expect(getStatusLabel("ready")).toBe("Ready to Move");
    expect(getStatusLabel("available")).toBe("Available");
    expect(getStatusLabel("sold")).toBe("Sold");
    expect(getStatusLabel("reserved")).toBe("Reserved");
  });

  it("returns the raw status for unknown values", () => {
    expect(getStatusLabel("unknown_status")).toBe("unknown_status");
    expect(getStatusLabel("")).toBe("");
  });
});
