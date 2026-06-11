import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import MyRequests from "./index";

jest.mock("antd", () => {
  const actual = jest.requireActual("antd");

  return {
    ...actual,
    Row: ({ children }: any) => <div>{children}</div>,
    Col: ({ children }: any) => <div>{children}</div>,
  };
});

beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: jest.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });
});

describe("MyRequests Component", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  test("should render page title and add request button", () => {
    render(<MyRequests />);

    expect(screen.getByText(/my requests/i)).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: /add request/i,
      })
    ).toBeInTheDocument();
  });

  test("should render default requests", () => {
    render(<MyRequests />);

    expect(screen.getByText(/compressor/i)).toBeInTheDocument();
    expect(screen.getByText(/fan blade/i)).toBeInTheDocument();
    expect(screen.getByText(/exhaust nozzle/i)).toBeInTheDocument();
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