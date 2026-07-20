import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StageBadge } from "@/components/shared/stage-badge";

describe("StageBadge", () => {
  it("renders Lead stage", () => {
    render(<StageBadge stage="lead" />);
    expect(screen.getByText("Lead")).toBeInTheDocument();
  });

  it("renders Contacted stage", () => {
    render(<StageBadge stage="contacted" />);
    expect(screen.getByText("Contacted")).toBeInTheDocument();
  });

  it("renders Proposal stage", () => {
    render(<StageBadge stage="proposal" />);
    expect(screen.getByText("Proposal")).toBeInTheDocument();
  });

  it("renders Won stage", () => {
    render(<StageBadge stage="won" />);
    expect(screen.getByText("Won")).toBeInTheDocument();
  });

  it("renders Lost stage", () => {
    render(<StageBadge stage="lost" />);
    expect(screen.getByText("Lost")).toBeInTheDocument();
  });

  it("applies correct color classes for won", () => {
    render(<StageBadge stage="won" />);
    const badge = screen.getByText("Won");
    expect(badge.className).toContain("bg-green-100");
  });

  it("applies correct color classes for lost", () => {
    render(<StageBadge stage="lost" />);
    const badge = screen.getByText("Lost");
    expect(badge.className).toContain("bg-red-100");
  });
});
