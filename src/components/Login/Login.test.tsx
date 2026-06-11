import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import LoginPage from "./index";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

jest.mock("src/context/appContext", () => ({
  useAppContext: () => ({
    setUserDetails: jest.fn(),
  }),
}));

jest.mock("src/services/authService", () => ({
  authService: {
    getSessionToken: jest.fn(() => null),
    setSession: jest.fn(),
  },
}));

jest.mock("../ForgetPasswordModal/ForgetPasswordModal", () => ({
  ForgetPasswordModal: ({ isOpen }: any) =>
    isOpen ? <div>Forgot Password Modal</div> : null,
}));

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

    Button: ({ children, htmlType, onClick }: any) => (
      <button
        type={htmlType || "button"}
        onClick={onClick}
      >
        {children}
      </button>
    ),

    Flex: ({ children }: any) => <div>{children}</div>,
    Card: ({ children }: any) => <div>{children}</div>,
    Divider: ({ children }: any) => <div>{children}</div>,
  };
});
const renderLogin = () =>
  render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>,
  );

test("should render login page", () => {
  try {
    renderLogin();
  } catch (err) {
    console.error("FULL ERROR:", err);
    throw err;
  }
});

test("should render username field", async () => {
  renderLogin();

  expect(
    screen.getByPlaceholderText("Username")
  ).toBeInTheDocument();
});

test("should render password field", async () => {
  renderLogin();

  expect(
    screen.getByPlaceholderText("Password")
  ).toBeInTheDocument();
});

test("should render sign in button", async () => {
  renderLogin();

  expect(
    screen.getByRole("button", {
      name: /sign in/i,
    })
  ).toBeInTheDocument();
});
