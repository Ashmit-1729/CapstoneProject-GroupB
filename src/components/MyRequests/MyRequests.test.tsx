import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import MyRequests from "./index";
import * as requestsService from "src/services/getRequestsAPI";

jest.mock("src/services/getRequestsAPI");

jest.mock("antd", () => {
  const actual = jest.requireActual("antd");
  return {
    ...actual,
    Row: ({ children }: any) => <div>{children}</div>,
    Col: ({ children }: any) => <div>{children}</div>,
    Spin: () => <div data-testid="loading-spinner">Loading...</div>,
  };
});

describe("MyRequests Component", () => {
  const mockRequestsData = [
    { key: "1", partName: "Compressor", quantity: 2, status: "Pending", requestedOn: "2025-04-28" },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.clear();
    (requestsService.getRequestsAPI as jest.Mock).mockResolvedValue(mockRequestsData);
  });

  test("should render page title and add request button", async () => {
    render(<MyRequests />);
    expect(await screen.findByText(/my requests/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /add request/i })).toBeInTheDocument();
  });

  test("should render requests after loading", async () => {
    render(<MyRequests />);
    expect(await screen.findByText(/compressor/i)).toBeInTheDocument();
  });


//   test("should display request details information", () => {
//     render(<MyRequests />);

//     const detailsButtons =
//       screen.getAllByText(/view details/i);

//     fireEvent.click(detailsButtons[0]);

//     expect(
//       screen.getByText(/power rating/i)
//     ).toBeInTheDocument();
//   });
});