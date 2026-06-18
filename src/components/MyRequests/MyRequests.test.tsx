import { render, screen } from "@testing-library/react";
import MyRequests from "./index";
import * as requestsService from "src/services/getRequestsAPI";

jest.mock("src/services/getRequestsAPI");

jest.mock("src/context/appContext", () => ({
  useAppContext: () => ({
    userDetails: { user_unique_id: "USR001" },
  }),
}));

jest.mock("src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled", () => ({
  ToastMessage: {
    error: jest.fn(),
    success: jest.fn(),
  },
}));

jest.mock("antd", () => {
  const actual = jest.requireActual("antd");
  return {
    ...actual,
    Row: ({ children }: any) => <div>{children}</div>,
    Col: ({ children }: any) => <div>{children}</div>,
    Flex: ({ children }: any) => <div>{children}</div>,
    Spin: () => <div data-testid="loading-spinner">Loading...</div>,
    Select: ({ value, onChange, options }: any) => (
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options?.map((opt: any) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    ),
    Card: ({ children, title }: any) => <div><div>{title}</div>{children}</div>,
    Modal: ({ open, children }: any) => open ? <div>{children}</div> : null,
    Steps: () => <div />,
    Tag: ({ children }: any) => <div>{children}</div>,
    InputNumber: ({ value, onChange }: any) => (
      <input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} />
    ),
    Form: Object.assign(
      ({ children, onFinish }: any) => <form onSubmit={onFinish}>{children}</form>,
      { Item: ({ children }: any) => <div>{children}</div> }
    ),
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
    expect(screen.getByRole("button", { name: /add new part request/i })).toBeInTheDocument();
  });

  test("should render requests after loading", async () => {
    render(<MyRequests />);
    expect(await screen.findByText(/compressor/i)).toBeInTheDocument();
  });
});