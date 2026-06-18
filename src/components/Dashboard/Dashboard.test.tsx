import { getDashboardAPI } from "src/services/dashboardAPI";
import Dashboard from "./index";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const mockGetDashboardAPI = getDashboardAPI as jest.Mock;

jest.mock("src/services/dashboardAPI", () => ({
  getDashboardAPI: jest.fn(),
}));

jest.mock("antd", () => {
  const actual = jest.requireActual("antd");

  const FormMock = ({ children }: any) => <div>{children}</div>;
  FormMock.Item = ({ children }: any) => <div>{children}</div>;
  FormMock.useForm = () => [
    {
      setFieldsValue: jest.fn(),
      resetFields: jest.fn(),
      getFieldsValue: jest.fn(),
    },
  ];

  const TabsMock = ({ items }: any) => (
    <div>
      {items.map((item: any) => (
        <div key={item.key}>
          <div>{item.label}</div>
          {item.children}
        </div>
      ))}
    </div>
  );

  const SelectMock = ({ children }: any) => <select>{children}</select>;
  SelectMock.Option = ({ children }: any) => <option>{children}</option>;

  const ListMock = ({ dataSource, renderItem }: any) => (
    <div>
      {dataSource?.map((item: any, index: number) => (
        <div key={index}>{renderItem(item)}</div>
      ))}
    </div>
  );
  ListMock.Item = ({ children }: any) => <div>{children}</div>;

  return {
    ...actual,
    Form: FormMock,
    Tabs: TabsMock,
    Select: SelectMock,
    List: ListMock,
    Row: ({ children }: any) => <div>{children}</div>,
    Col: ({ children }: any) => <div>{children}</div>,
    Card: ({ children, title }: any) => <div>{title}{children}</div>,
    Flex: ({ children }: any) => <div>{children}</div>,
    Badge: ({ children }: any) => <div>{children}</div>,
    Avatar: ({ children }: any) => <div>{children}</div>,
    DatePicker: () => <input />,
    Spin: () => <div data-testid="loading-spinner">Loading...</div>,
    Progress: () => <div />,
    Alert: ({ message }: any) => <div>{message}</div>,
  };
});

const renderDashboard = () =>
  render(
    <MemoryRouter>
      <Dashboard />
    </MemoryRouter>
  );

beforeEach(() => {
  mockGetDashboardAPI.mockResolvedValue({
    dashboardSummary: {
      totalOrders: 100,
      completed: 70,
      pending: 20,
      inProgress: 10,
    },
    topAssets: [
      { name: "Motor A", efficiency: "95%" },
      { name: "Pump B", efficiency: "92%" },
    ],
    recentActivity: ["Order #101 completed", "Order #102 assigned"],
    systemAlerts: ["All systems healthy"],
  });
  localStorage.clear();
});

test("should render dashboard title", async () => {
  renderDashboard();
  expect(await screen.findByText("Welcome Back 👋")).toBeInTheDocument();
});

test("should render dashboard subtitle", async () => {
  renderDashboard();
  expect(await screen.findByText("Maintenance Dashboard")).toBeInTheDocument();
});

test("should render recent activity section", async () => {
  renderDashboard();
  expect(await screen.findByText("Recent Activity")).toBeInTheDocument();
  expect(screen.getByText("Order #101 completed")).toBeInTheDocument();
  expect(screen.getByText("Order #102 assigned")).toBeInTheDocument();
});

test("should render quick action buttons", async () => {
  renderDashboard();
  expect(await screen.findByRole("button", { name: /check orders/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /check reports/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /get instructions/i })).toBeInTheDocument();
});