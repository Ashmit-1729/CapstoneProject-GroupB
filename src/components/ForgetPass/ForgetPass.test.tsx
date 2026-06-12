import { render, screen, fireEvent } from "@testing-library/react";
import  ForgetPage  from "./index";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
  useParams: () => ({
    token: "test-token",
  }),
}));

jest.mock("src/services/authService", () => ({
  authService: {
    getSessionToken: jest.fn(() => null),
  },
}));

jest.mock(
  "src/asserts/UI_components/Flex/flex.styled",
  () => ({
    StyledFlex: ({ children }: any) => (
      <div>{children}</div>
    ),
  })
);

jest.mock(
  "src/asserts/UI_components/Input/input.styled",
  () => ({
    StyledInput: {
      Password: (props: any) => (
        <input {...props} />
      ),
    },
  })
);

jest.mock(
  "src/asserts/UI_components/ButtonComponent/button.styled",
  () => {
    return ({ children }: any) => (
      <button>{children}</button>
    );
  }
);

jest.mock(
  "src/asserts/UI_components/FormItem/formItem.styled",
  () => ({
    StyledFormItem: ({ children }: any) => (
      <div>{children}</div>
    ),
  })
);

jest.mock(
  "src/asserts/UI_components/Card/logincard.styled",
  () => ({
    StyledCard: ({ children }: any) => (
      <div>{children}</div>
    ),
  })
);

jest.mock(
  "src/asserts/UI_components/Logo/logo.styled",
  () => ({
    StyledLogo: () => (
      <img alt="deloitte-logo" />
    ),
  })
);

jest.mock("antd", () => {
  const actual = jest.requireActual("antd");

  const FormMock = ({ children }: any) => (
    <div>{children}</div>
  );

  FormMock.Item = ({ children }: any) => (
    <div>{children}</div>
  );

  return {
    ...actual,

    Form: FormMock,

    Flex: ({ children }: any) => (
      <div>{children}</div>
    ),

    Spin: () => <div>Loading...</div>,
  };
});

test("should render page title", async () => {
  render(<ForgetPage />);

  expect(
    await screen.findByText(
      "Let's Change Your Password"
    )
  ).toBeInTheDocument();
});

test("should render subtitle", async () => {
  render(<ForgetPage />);

  expect(
    screen.getByText(
      "Please enter a new password to change to."
    )
  ).toBeInTheDocument();
});

test("should render new password field", async () => {
  render(<ForgetPage />);

  expect(
    screen.getByPlaceholderText(
      "New Password"
    )
  ).toBeInTheDocument();
});

test("should render confirm password field", async () => {
  render(<ForgetPage />);

  expect(
    screen.getByPlaceholderText(
      "Confirm New Password"
    )
  ).toBeInTheDocument();
});

test("should render reset password button", async () => {
  render(<ForgetPage />);

  expect(
    screen.getByRole("button", {
      name: /reset password/i,
    })
  ).toBeInTheDocument();
});
