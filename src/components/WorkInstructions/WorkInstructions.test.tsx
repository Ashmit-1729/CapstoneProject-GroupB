import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import WorkInstructionsDemo from "./index";
import * as instructionsService from "src/services/instructionsAPI";

jest.mock("src/services/instructionsAPI");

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
    Spin: () => <div data-testid="loading-spinner">Loading...</div>,
  };
});

describe("WorkInstructionsDemo", () => {
  const mockData = [
    { step: 1, title: "Turn Off Power", instruction: "Inst 1" },
    { step: 2, title: "Remove Motor Cover", instruction: "Inst 2" },
    { step: 3, title: "Inspect Internal Components", instruction: "Inst 3" },
    { step: 4, title: "Replace Fan Blade", instruction: "Inst 4" },
    { step: 5, title: "Reassemble and Test", instruction: "Inst 5" },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    (instructionsService.getInstructionsAPI as jest.Mock).mockResolvedValue(mockData);
    localStorage.clear();
  });

  test("should render content after loading", async () => {
    render(<WorkInstructionsDemo />);
    
    expect(await screen.findByText("Work Instructions - Engine A")).toBeInTheDocument();
    expect(await screen.findByText("Step 1: Turn Off Power")).toBeInTheDocument();
  });

  test("should move to next step when mark as completed is clicked", async () => {
    render(<WorkInstructionsDemo />);

    const nextButton = await screen.findByRole("button", { name: /mark as completed/i });
    fireEvent.click(nextButton);

    expect(await screen.findByText("Step 2: Remove Motor Cover")).toBeInTheDocument();
  });

  test("should show completion modal after final step", async () => {
    render(<WorkInstructionsDemo />);

    const nextButton = await screen.findByRole("button", { name: /mark as completed/i });

    // Click 5 times
    for (let i = 0; i < 5; i++) {
      fireEvent.click(nextButton);
    }

    expect(await screen.findByTestId("completion-modal")).toBeInTheDocument();
    expect(screen.getByText("Congratulations!")).toBeInTheDocument();
  });
});