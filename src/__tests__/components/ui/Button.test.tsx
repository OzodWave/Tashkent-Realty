import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "@/components/ui/Button";

describe("Button", () => {
  it("renders children text", () => {
    render(<Button>Click Me</Button>);
    expect(screen.getByText("Click Me")).toBeInTheDocument();
  });

  it("calls onClick handler when clicked", () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>Click</Button>);
    fireEvent.click(screen.getByText("Click"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("is disabled when disabled prop is true", () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByText("Disabled").closest("button")).toBeDisabled();
  });

  it("is disabled when loading is true", () => {
    render(<Button loading>Loading</Button>);
    expect(screen.getByText("Loading").closest("button")).toBeDisabled();
  });

  it("shows loading spinner when loading", () => {
    const { container } = render(<Button loading>Loading</Button>);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg!.getAttribute("class")).toContain("animate-spin");
  });

  it("applies primary variant by default", () => {
    const { container } = render(<Button>Primary</Button>);
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("bg-accent");
  });

  it("applies secondary variant", () => {
    const { container } = render(<Button variant="secondary">Secondary</Button>);
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("bg-canvas-card");
  });

  it("applies ghost variant", () => {
    const { container } = render(<Button variant="ghost">Ghost</Button>);
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("text-ink-muted");
  });

  it("applies outline variant", () => {
    const { container } = render(<Button variant="outline">Outline</Button>);
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("border");
  });

  it("applies map variant", () => {
    const { container } = render(<Button variant="map">Map</Button>);
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("bg-map-raised/90");
  });

  it("applies small size", () => {
    const { container } = render(<Button size="sm">Small</Button>);
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("px-3");
    expect(btn.className).toContain("text-xs");
  });

  it("applies medium size by default", () => {
    const { container } = render(<Button>Medium</Button>);
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("px-5");
    expect(btn.className).toContain("text-sm");
  });

  it("applies large size", () => {
    const { container } = render(<Button size="lg">Large</Button>);
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("px-6");
    expect(btn.className).toContain("text-base");
  });

  it("applies custom className", () => {
    const { container } = render(<Button className="my-custom">Custom</Button>);
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("my-custom");
  });

  it("does not call onClick when disabled", () => {
    const onClick = jest.fn();
    render(
      <Button disabled onClick={onClick}>
        No Click
      </Button>
    );
    fireEvent.click(screen.getByText("No Click"));
    expect(onClick).not.toHaveBeenCalled();
  });
});
