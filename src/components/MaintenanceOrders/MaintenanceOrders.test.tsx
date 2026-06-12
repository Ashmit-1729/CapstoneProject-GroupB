import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import MaintenanceOrders from "./index";
import * as ordersAPI from "src/services/getOrdersAPI";

jest.mock("src/services/getOrdersAPI");

jest.mock("antd", () => {
  const actual = jest.requireActual("antd");
  return {
    ...actual,
    Row: ({ children }: any) => <div>{children}</div>,
    Col: ({ children }: any) => <div>{children}</div>,
  };
});

describe("MaintenanceOrders Component", () => {
  const mockOrdersData = [
    { id: "ORD-001", asset: "Engine A", part: "Fan Blade", issue: "Crack", priority: "High", status: "Open" },
  ];

  beforeEach(() => {
    (ordersAPI.getOrdersAPI as jest.Mock).mockResolvedValue(mockOrdersData);
    sessionStorage.clear();
  });

  test("should render page title", async () => {
    render(<MaintenanceOrders />);
    const title = await screen.findByText("Maintenance Orders");
    expect(title).toBeInTheDocument();
  });

  test("should render orders after loading", async () => {
    render(<MaintenanceOrders />);

    const asset = await screen.findByText("Engine A");
    expect(asset).toBeInTheDocument();
    expect(screen.getByText(/ORD-001/i)).toBeInTheDocument();
  });

  test("should display order details after loading", async () => {
    render(<MaintenanceOrders />);

    expect(await screen.findByText(/Fan Blade/i)).toBeInTheDocument();
    expect(screen.getByText(/Crack/i)).toBeInTheDocument();
    expect(screen.getByText(/High/i)).toBeInTheDocument();
  });

  test("should render correct number of cards after loading", async () => {
    render(<MaintenanceOrders />);

    await waitFor(() => {
      const cards = screen.getAllByLabelText(/Maintenance order .* for/i);
      expect(cards.length).toBe(mockOrdersData.length);
    });
  });
});