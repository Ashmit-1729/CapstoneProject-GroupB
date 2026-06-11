import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import RegisterPage from "./index";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

jest.mock(
  "../ProfilePictureUploadModal/ProfilePictureUploadModal",
  () => ({
    ProfilePicUploadModal: ({ isOpen }: any) =>
      isOpen ? <div>Profile Picture Modal</div> : null,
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

  const StepsMock = ({ current }: any) => (
    <div data-testid="steps">
      Current Step: {current}
    </div>
  );

  return {
    ...actual,
    Form: FormMock,
    Steps: StepsMock,
    Flex: ({ children }: any) => <div>{children}</div>,
    Card: ({ children }: any) => <div>{children}</div>,
    Divider: ({ children }: any) => <div>{children}</div>,
  };
});
const renderRegister = () =>
  render(
    <MemoryRouter>
      <RegisterPage />
    </MemoryRouter>,
  );


test("should render register page title", () => {
  renderRegister();

  expect(
    screen.getByText("Let's get signed up!")
  ).toBeInTheDocument();
});



test("should start on step 0", () => {
  renderRegister();

  expect(
    screen.getByTestId("steps")
  ).toHaveTextContent("Current Step: 0");
});

test("should render first name field", () => {
  renderRegister();

  expect(
    screen.getByPlaceholderText("First Name")
  ).toBeInTheDocument();
});

test("should navigate to login page", () => {
  renderRegister();

  fireEvent.click(
    screen.getByRole("button", {
      name: /already a user\? sign in/i,
    })
  );

  expect(mockNavigate).toHaveBeenCalledWith("/");
});

test("should render sign in navigation button", () => {
  renderRegister();

  expect(
    screen.getByRole("button", {
      name: /already a user\? sign in/i,
    })
  ).toBeInTheDocument();
});