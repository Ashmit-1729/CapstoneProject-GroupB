import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import MaintenanceOrders from "./index";
import { mockOrders } from "../../stubs/maintenanceOrders";

// Mock Row/Col to avoid responsiveObserver issues
jest.mock("antd", () => {
  const actual = jest.requireActual("antd");

  return {
    ...actual,
    Row: ({ children }: any) => <div>{children}</div>,
    Col: ({ children }: any) => <div>{children}</div>,
  };
});

describe("MaintenanceOrders Component", () => {
  test("should render page title", () => {
    render(<MaintenanceOrders />);

    expect(
      screen.getByText("Maintenance Orders")
    ).toBeInTheDocument();
  });

  test("should render all maintenance orders initially", () => {
    render(<MaintenanceOrders />);

    mockOrders.forEach((order) => {
      expect(screen.getByText(order.asset)).toBeInTheDocument();
      expect(
        screen.getByText(new RegExp(order.id))
      ).toBeInTheDocument();
    });
  });

//   test("should render filter dropdown", () => {
//     render(<MaintenanceOrders />);

//     expect(
//       screen.getByLabelText("Filter maintenance orders by status")
//     ).toBeInTheDocument();
//   });

  test("should display order details", () => {
    render(<MaintenanceOrders />);

    const firstOrder = mockOrders[0];

    expect(
      screen.getByText(new RegExp(firstOrder.part))
    ).toBeInTheDocument();

    expect(
      screen.getByText(new RegExp(firstOrder.issue))
    ).toBeInTheDocument();

    expect(
      screen.getByText(firstOrder.priority)
    ).toBeInTheDocument();

    expect(
      screen.getByText(firstOrder.status)
    ).toBeInTheDocument();
  });

  test("should render maintenance order cards", () => {
    render(<MaintenanceOrders />);

    const cards = screen.getAllByLabelText(
      /Maintenance order .* for/i
    );

    expect(cards.length).toBe(mockOrders.length);
  });
});