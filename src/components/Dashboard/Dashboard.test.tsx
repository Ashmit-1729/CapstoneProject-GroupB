import { getDashboardAPI } from "src/services/dashboardAPI";
import Dashboard from "./index";
import { render, screen, fireEvent } from "@testing-library/react";

const mockGetDashboardAPI = getDashboardAPI as jest.Mock;

jest.mock("src/services/dashboardAPI", () => ({
  getDashboardAPI: jest.fn(),
}));

jest.mock("antd", () => {
  const actual = jest.requireActual("antd");

const FormMock = ({ children }: any) => (
  <div>{children}</div>
);

FormMock.Item = ({ children }: any) => (
  <div>{children}</div>
);

FormMock.useForm = () => [
  {
    setFieldsValue: jest.fn(),
    resetFields: jest.fn(),
    getFieldsValue: jest.fn(),
  },
];

  FormMock.Item = ({ children }: any) => (
    <div>{children}</div>
  );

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

  const SelectMock = ({ children }: any) => (
  <select>{children}</select>
);

const ListMock = ({ dataSource, renderItem }: any) => (
  <div>
    {dataSource?.map((item: any, index: number) => (
      <div key={index}>{renderItem(item)}</div>
    ))}
  </div>
);

ListMock.Item = ({ children }: any) => (
  <div>{children}</div>
);

SelectMock.Option = ({ children }: any) => (
  <option>{children}</option>
);
  return {
    ...actual,
    Form: FormMock,
    Tabs: TabsMock,
    Select: SelectMock,
    List: ListMock,
    Row: ({ children }: any) => <div>{children}</div>,
    Col: ({ children }: any) => <div>{children}</div>,
    Card: ({ children }: any) => <div>{children}</div>,
    Flex: ({ children }: any) => <div>{children}</div>,
    Badge: ({ children }: any) => <div>{children}</div>,
Avatar: ({ children }: any) => <div>{children}</div>,
DatePicker: () => <input />,
  };
});

beforeEach(() => {
  mockGetDashboardAPI.mockResolvedValue({
    dashboardSummary: {
      totalOrders: 100,
      completed: 70,
      pending: 20,
      inProgress: 10,
    },
    topAssets: [
      {
        name: "Motor A",
        efficiency: "95%",
      },
      {
        name: "Pump B",
        efficiency: "92%",
      },
    ],
    recentActivity: [
      "Order #101 completed",
      "Order #102 assigned",
    ],
    systemAlerts: [
      "All systems healthy",
    ],
  });
});

test("should render dashboard title", () => {
  try {
    render(<Dashboard />);
  } catch (err) {
    console.error("FULL ERROR:", err);
    throw err;
  }
});

test("should render dashboard subtitle", async () => {
  render(<Dashboard />);

  expect(
    await screen.findByText(
      "Maintenance Dashboard"
    )
  ).toBeInTheDocument();
});

test("should render recent activity section", async () => {
  render(<Dashboard />);

  expect(
    await screen.findByText(
      "Recent Activity"
    )
  ).toBeInTheDocument();

  expect(
    screen.getByText(
      "Order #101 completed"
    )
  ).toBeInTheDocument();

  expect(
    screen.getByText(
      "Order #102 assigned"
    )
  ).toBeInTheDocument();
});

test("should render quick action buttons", async () => {
  render(<Dashboard />);

  expect(
    screen.getByRole("button", {
      name: /create order/i,
    })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: /view reports/i,
    })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: /assign technician/i,
    })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: /schedule maintenance/i,
    })
  ).toBeInTheDocument();
});