import { render, screen, fireEvent } from "@testing-library/react";
import { ForgetPasswordModal } from "./ForgetPasswordModal";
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

    Modal: ({ open, title, children }: any) =>
      open ? (
        <div>
          <div>{title}</div>
          {children}
        </div>
      ) : null,
  };
});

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
    StyledInput: (props: any) => (
      <input {...props} />
    ),
  })
);

jest.mock(
  "src/asserts/UI_components/ButtonComponent/button.styled",
  () => {
    return ({ children, onClick, htmlType }: any) => (
      <button
        onClick={onClick}
        type={htmlType || "button"}
      >
        {children}
      </button>
    );
  }
);

jest.mock(
  "src/asserts/UI_components/Icon/icon.styled",
  () => ({
    StyledIconWrapper: ({ children }: any) => (
      <span>{children}</span>
    ),
  })
);

const mockCancel = jest.fn();

const renderModal = () =>
  render(
    <ForgetPasswordModal
      isOpen={true}
      onCancel={mockCancel}
    />
  );

test("should render modal title", () => {
  renderModal();

  expect(
    screen.getByText("Reset Password")
  ).toBeInTheDocument();
});

test("should render instructions text", () => {
  renderModal();

  expect(
    screen.getByText(
      /Enter the email address associated with your account/i
    )
  ).toBeInTheDocument();
});

test("should render email field", () => {
  renderModal();

  expect(
    screen.getByPlaceholderText(
      "Enter your email"
    )
  ).toBeInTheDocument();
});

test("should render send reset link button", () => {
  renderModal();

  expect(
    screen.getByRole("button", {
      name: /send reset link/i,
    })
  ).toBeInTheDocument();
});

test("should not render modal when closed", () => {
  render(
    <ForgetPasswordModal
      isOpen={false}
      onCancel={mockCancel}
    />
  );

  expect(
    screen.queryByText("Reset Password")
  ).not.toBeInTheDocument();
});