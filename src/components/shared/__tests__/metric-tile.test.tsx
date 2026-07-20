import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MetricTile } from "@/components/shared/metric-tile";

describe("MetricTile", () => {
  it("renders label and value", () => {
    render(<MetricTile label="Total Pipeline" value="$125,000" />);
    expect(screen.getByText("Total Pipeline")).toBeInTheDocument();
    expect(screen.getByText("$125,000")).toBeInTheDocument();
  });

  it("renders positive change with green styling", () => {
    render(<MetricTile label="Win Rate" value="75%" change={12} />);
    expect(screen.getByText("+12%")).toBeInTheDocument();
  });

  it("renders negative change with red styling", () => {
    render(<MetricTile label="Win Rate" value="45%" change={-5} />);
    expect(screen.getByText("-5%")).toBeInTheDocument();
  });

  it("hides change when not provided", () => {
    render(<MetricTile label="Deals" value="10" />);
    expect(screen.queryByText("%")).not.toBeInTheDocument();
  });

  it("renders zero change as positive", () => {
    render(<MetricTile label="Value" value="$0" change={0} />);
    expect(screen.getByText("+0%")).toBeInTheDocument();
  });
});
