import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import WorkInstructionsDemo from "./index";

// Mock problematic AntD components
jest.mock("antd", () => {
  const actual = jest.requireActual("antd");

  return {
    ...actual,

    Steps: ({ items, current }: any) => (
      <div data-testid="steps">
        {items.map((item: any, index: number) => (
          <div key={index}>
            {index === current && item.title}
          </div>
        ))}
      </div>
    ),

    Modal: ({ open, children }: any) =>
      open ? <div data-testid="completion-modal">{children}</div> : null,
  };
});

describe("WorkInstructionsDemo", () => {
  test("should render page title", () => {
    render(<WorkInstructionsDemo />);

    expect(
      screen.getByText("Work Instructions - Engine A")
    ).toBeInTheDocument();
  });

  test("should render description text", () => {
    render(<WorkInstructionsDemo />);

    expect(
      screen.getByText(
        "Follow these steps to repair the selected motor."
      )
    ).toBeInTheDocument();
  });

  test("should display first step initially", () => {
    render(<WorkInstructionsDemo />);

    expect(
      screen.getByText("Step 1: Turn Off Power")
    ).toBeInTheDocument();
  });

  test("should render navigation buttons", () => {
    render(<WorkInstructionsDemo />);

    expect(
      screen.getByRole("button", {
        name: /mark as completed/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: /go back to previous step/i,
      })
    ).toBeInTheDocument();
  });

  test("should move to next step when mark as completed is clicked", () => {
    render(<WorkInstructionsDemo />);

    fireEvent.click(
      screen.getByRole("button", {
        name: /mark as completed/i,
      })
    );

    expect(
      screen.getByText("Step 2: Remove Motor Cover")
    ).toBeInTheDocument();
  });

  test("should move back to previous step", () => {
    render(<WorkInstructionsDemo />);

    fireEvent.click(
      screen.getByRole("button", {
        name: /mark as completed/i,
      })
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: /go back to previous step/i,
      })
    );

    expect(
      screen.getByText("Step 1: Turn Off Power")
    ).toBeInTheDocument();
  });

  test("should not go below first step", () => {
    render(<WorkInstructionsDemo />);

    fireEvent.click(
      screen.getByRole("button", {
        name: /go back to previous step/i,
      })
    );

    expect(
      screen.getByText("Step 1: Turn Off Power")
    ).toBeInTheDocument();
  });

  test("should show completion modal after final step", () => {
    render(<WorkInstructionsDemo />);

    const nextButton = screen.getByRole("button", {
      name: /mark as completed/i,
    });

    for (let i = 0; i < 5; i++) {
      fireEvent.click(nextButton);
    }

    expect(
      screen.getByTestId("completion-modal")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Congratulations!")
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "You have successfully completed the task."
      )
    ).toBeInTheDocument();
  });
});