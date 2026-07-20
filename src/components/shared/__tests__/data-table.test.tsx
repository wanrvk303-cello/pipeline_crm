import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DataTable, type Column } from "@/components/shared/data-table";

interface TestItem {
  id: string;
  name: string;
  value: number;
}

const columns: Column<TestItem>[] = [
  { key: "name", header: "Name", sortable: true, render: (item) => item.name },
  { key: "value", header: "Value", render: (item) => `$${item.value}` },
];

const testData: TestItem[] = [
  { id: "1", name: "Alpha Deal", value: 5000 },
  { id: "2", name: "Beta Deal", value: 10000 },
  { id: "3", name: "Gamma Deal", value: 2500 },
];

describe("DataTable", () => {
  it("renders column headers", () => {
    render(<DataTable columns={columns} data={testData} />);
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Value")).toBeInTheDocument();
  });

  it("renders all rows", () => {
    render(<DataTable columns={columns} data={testData} />);
    expect(screen.getByText("Alpha Deal")).toBeInTheDocument();
    expect(screen.getByText("Beta Deal")).toBeInTheDocument();
    expect(screen.getByText("Gamma Deal")).toBeInTheDocument();
  });

  it("renders empty message when no data", () => {
    render(
      <DataTable columns={columns} data={[]} emptyMessage="No deals found" />
    );
    expect(screen.getByText("No deals found")).toBeInTheDocument();
  });

  it("calls onRowClick when a row is clicked", async () => {
    const user = userEvent.setup();
    const onRowClick = vi.fn();
    render(
      <DataTable columns={columns} data={testData} onRowClick={onRowClick} />
    );
    await user.click(screen.getByText("Alpha Deal"));
    expect(onRowClick).toHaveBeenCalledWith(testData[0]);
  });

  it("filters data based on search query", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        columns={columns}
        data={testData}
        searchKey="name"
        searchPlaceholder="Search deals..."
      />
    );
    const input = screen.getByPlaceholderText("Search deals...");
    await user.type(input, "Beta");
    expect(screen.getByText("Beta Deal")).toBeInTheDocument();
    expect(screen.queryByText("Alpha Deal")).not.toBeInTheDocument();
    expect(screen.queryByText("Gamma Deal")).not.toBeInTheDocument();
  });

  it("shows no results message when search has no matches", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        columns={columns}
        data={testData}
        searchKey="name"
        emptyMessage="No data found"
      />
    );
    const input = screen.getByPlaceholderText("Search...");
    await user.type(input, "ZZZ");
    expect(screen.getByText("No results found")).toBeInTheDocument();
  });
});
