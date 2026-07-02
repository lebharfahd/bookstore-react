// FILE: App.test.jsx
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("add todo and clear todos", () => {
  render(<App />);

  // Add todo
  const descInput = screen.getByPlaceholderText("Description");
  fireEvent.change(descInput, { target: { value: "Learn testing" } });

  const addButton = screen.getByText("Add");
  fireEvent.click(addButton);

  // Verify todo appears
  expect(screen.getByText("Learn testing")).toBeInTheDocument();

  // Clear todos
  const clearButton = screen.getByText("Clear");
  fireEvent.click(clearButton);

  // Verify todo is removed
  expect(screen.queryByText("Learn testing")).not.toBeInTheDocument();
});

