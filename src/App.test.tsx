import { render,screen } from "@testing-library/react";
import App from "./App";
jest.mock("./components/Login", () => () => (
  <div>Login Page</div>
));

jest.mock("./components/Register", () => () => (
  <div>Register Page</div>
));

jest.mock("./components/Dashboard", () => () => (
  <div>Dashboard Page</div>
));

jest.mock("./utils/404", () => () => (
  <div>Not Found Page</div>
));

jest.mock("./utils/403", () => () => (
  <div>No Access Page</div>
));

jest.mock("./protected_routes/ProtectedRoutes", () => {
  return ({ children }: any) => <>{children}</>;
});

jest.mock("./protected_routes/ProtectedRoutes", () => {
  return ({ children }: any) => <>{children}</>;
});

jest.mock("./context/appContext", () => ({
  AppContextProvider: ({ children }: any) => (
    <>{children}</>
  ),
}));

test("should render login page", async () => {
  window.history.pushState({}, "", "/login");

  render(<App />);

  expect(
    await screen.findByText("Login Page")
  ).toBeInTheDocument();
});

test("should render register page", async () => {
  window.history.pushState({}, "", "/register");

  render(<App />);

  expect(
    await screen.findByText("Register Page")
  ).toBeInTheDocument();
});

test("should render 404 page", async () => {
  window.history.pushState(
    {},
    "",
    "/some-random-page"
  );

  render(<App />);

  expect(
    await screen.findByText("Not Found Page")
  ).toBeInTheDocument();
});
