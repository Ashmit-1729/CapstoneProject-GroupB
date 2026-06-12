import { render, screen, fireEvent } from "@testing-library/react";
import { ChangePasswordModal } from "./ChangePasswordModal";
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
    <div data-testid="modal">
      <h2>{title}</h2>
      {children}
    </div>
  ) : null,
    Input: {
      Password: (props: any) => (
        <input {...props} />
      ),
    },
  };
});
const mockCancel = jest.fn();

const renderModal = () =>
  render(
    <ChangePasswordModal
      isOpen={true}
      user_unique_id="USR001"
      onCancel={mockCancel}
    />
  );

test("should render modal title", () => {
  renderModal();

  expect(
    screen.getByText("Change Password")
  ).toBeInTheDocument();
});

test("should render password fields", () => {
  renderModal();

  expect(
    screen.getByPlaceholderText(
      "Enter current password"
    )
  ).toBeInTheDocument();

  expect(
    screen.getByPlaceholderText(
      "Enter new password"
    )
  ).toBeInTheDocument();

  expect(
    screen.getByPlaceholderText(
      "Confirm new password"
    )
  ).toBeInTheDocument();
});

test("should render action buttons", () => {
  renderModal();

  expect(
    screen.getByRole("button", {
      name: /cancel/i,
    })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: /update password/i,
    })
  ).toBeInTheDocument();
});

test("should not render when modal closed", () => {
  render(
    <ChangePasswordModal
      isOpen={false}
      user_unique_id="USR001"
      onCancel={mockCancel}
    />
  );

  expect(
    screen.queryByText("Change Password")
  ).not.toBeInTheDocument();
});