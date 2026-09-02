import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BookProvider, useBookContext } from "./BookContext";

describe("BookContext", () => {
  it("provides book state to child components", () => {
    function TestComponent() {
      const { books } = useBookContext();

      return <p>{books.length} books</p>;
    }

    render(
      <BookProvider>
        <TestComponent />
      </BookProvider>
    );

    expect(screen.getByText("0 books")).toBeInTheDocument();
  });
  it("throws an error when used outside BookProvider", () => {
  function TestComponent() {
    useBookContext();

    return <p>Test</p>;
  }

  expect(() => {
    render(<TestComponent />);
  }).toThrow(
    "useBookContext must be used inside BookProvider"
  );
});
});