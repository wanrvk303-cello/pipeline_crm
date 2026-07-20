import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { EmptyState } from "@/components/shared/empty-state";

describe("EmptyState", () => {
  it("renders title and description", () => {
    render(
      <EmptyState
        title="No deals found"
        description="Create your first deal to get started"
      />
    );
    expect(screen.getByText("No deals found")).toBeInTheDocument();
    expect(
      screen.getByText("Create your first deal to get started")
    ).toBeInTheDocument();
  });

  it("renders icon when provided", () => {
    render(
      <EmptyState
        icon={<span data-testid="icon">Icon</span>}
        title="Empty"
        description="Nothing here"
      />
    );
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  it("renders action when provided", () => {
    render(
      <EmptyState
        title="No contacts"
        description="Add a contact"
        action={<button>Add Contact</button>}
      />
    );
    expect(screen.getByRole("button", { name: "Add Contact" })).toBeInTheDocument();
  });

  it("hides icon when not provided", () => {
    render(<EmptyState title="Title" description="Desc" />);
    expect(screen.queryByTestId("icon")).not.toBeInTheDocument();
  });
});
