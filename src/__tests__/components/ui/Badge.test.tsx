import React from "react";
import { render, screen } from "@testing-library/react";
import { Badge } from "@/components/ui/Badge";

describe("Badge", () => {
  it("renders children text", () => {
    render(<Badge>Available</Badge>);
    expect(screen.getByText("Available")).toBeInTheDocument();
  });

  it("applies dark variant classes by default", () => {
    const { container } = render(<Badge>Test</Badge>);
    const badge = container.querySelector("span")!;
    expect(badge.className).toContain("bg-white/10");
  });

  it("applies light variant classes when dark=false", () => {
    const { container } = render(<Badge dark={false}>Test</Badge>);
    const badge = container.querySelector("span")!;
    expect(badge.className).toContain("bg-black/5");
  });

  it("applies success variant", () => {
    const { container } = render(<Badge variant="success">OK</Badge>);
    const badge = container.querySelector("span")!;
    expect(badge.className).toContain("text-unit-available");
  });

  it("applies warning variant", () => {
    const { container } = render(<Badge variant="warning">Warn</Badge>);
    const badge = container.querySelector("span")!;
    expect(badge.className).toContain("text-unit-reserved");
  });

  it("applies muted variant", () => {
    const { container } = render(<Badge variant="muted">Muted</Badge>);
    const badge = container.querySelector("span")!;
    expect(badge.className).toContain("text-unit-sold");
  });

  it("applies accent variant", () => {
    const { container } = render(<Badge variant="accent">Accent</Badge>);
    const badge = container.querySelector("span")!;
    expect(badge.className).toContain("text-accent-light");
  });

  it("applies custom className", () => {
    const { container } = render(<Badge className="extra-class">Custom</Badge>);
    const badge = container.querySelector("span")!;
    expect(badge.className).toContain("extra-class");
  });

  it("renders as inline-flex span with uppercase styling", () => {
    const { container } = render(<Badge>Text</Badge>);
    const badge = container.querySelector("span")!;
    expect(badge.className).toContain("inline-flex");
    expect(badge.className).toContain("uppercase");
    expect(badge.className).toContain("rounded-full");
  });

  it("applies light success variant when dark=false", () => {
    const { container } = render(
      <Badge variant="success" dark={false}>
        Light Success
      </Badge>
    );
    const badge = container.querySelector("span")!;
    expect(badge.className).toContain("text-green-700");
  });
});
