import { render, screen } from "@testing-library/react";
import { ForgetPasswordModal } from "./ForgetPasswordModal";

jest.mock("src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled", () => ({
  ToastMessage: { error: jest.fn(), success: jest.fn() },
}));

jest.mock("antd", () => {
  const actual = jest.requireActual("antd");
  const FormMock = ({ children }: any) => <div>{children}</div>;
  FormMock.Item = ({ children }: any) => <div>{children}</div>;
  return {
    ...actual,
    Form: FormMock,
    Modal: ({ open, title, children }: any) =>
      open ? <div><div>{title}</div>{children}</div> : null,
    Flex: ({ children }: any) => <div>{children}</div>,
    Button: ({ children, onClick, htmlType, "aria-label": ariaLabel }: any) => (
      <button onClick={onClick} type={htmlType || "button"} aria-label={ariaLabel}>
        {children}
      </button>
    ),
  };
});

const mockCancel = jest.fn();

const renderModal = (isOpen = true) =>
  render(<ForgetPasswordModal isOpen={isOpen} onCancel={mockCancel} />);

test("should render modal title", () => {
  renderModal();
  expect(screen.getByText("Reset Password")).toBeInTheDocument();
});

test("should render instructions text", () => {
  renderModal();
  expect(screen.getByText(/Enter the email address associated with your account/i)).toBeInTheDocument();
});

test("should render email field", () => {
  renderModal();
  expect(screen.getByPlaceholderText("Enter your email")).toBeInTheDocument();
});

test("should render send reset link button", () => {
  renderModal();
  expect(screen.getByRole("button", { name: /send password reset link/i })).toBeInTheDocument();
});

test("should not render modal when closed", () => {
  renderModal(false);
  expect(screen.queryByText("Reset Password")).not.toBeInTheDocument();
});