import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import BookList from "./BookList";
import userEvent from "@testing-library/user-event";

describe("BookList", () => {
  const singleBook = [
    {
      id: "1",
      title: "Harry Potter",
      author: "J.K. Rowling",
      isbn: "1234567890",
      publicationDate: "2000-01-01",
      genre: "Fiction" as const,
      type: "Printed" as const,
      pageCount: 300,
    },
  ];

  it("shows empty state when there are no books", () => {
    render(
      <BookList
        books={[]}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    );

    expect(
      screen.getByText("Your Book Collection")
    ).toBeInTheDocument();

    expect(
      screen.getByText("0 books")
    ).toBeInTheDocument();

    expect(
      screen.getByText("No books found")
    ).toBeInTheDocument();
  });
  it("renders all books and shows the correct book count", () => {
  const books = [
    {
      id: "1",
      title: "Harry Potter",
      author: "J.K. Rowling",
      isbn: "1234567890",
      publicationDate: "2000-01-01",
      genre: "Fiction" as const,
      type: "Printed" as const,
      pageCount: 300,
    },
    {
      id: "2",
      title: "React Guide",
      author: "John Doe",
      isbn: "1234567890123",
      publicationDate: "2022-01-01",
      genre: "Non-Fiction" as const,
      type: "EBook" as const,
      fileSize: "5",
    },
  ];

  render(
    <BookList
      books={books}
      onEdit={vi.fn()}
      onDelete={vi.fn()}
    />
  );

  expect(
    screen.getByText("2 books")
  ).toBeInTheDocument();

  expect(
    screen.getByText("Harry Potter")
  ).toBeInTheDocument();

  expect(
    screen.getByText("React Guide")
  ).toBeInTheDocument();
});
it("calls onEdit when a book Edit button is clicked", async () => {
  const user = userEvent.setup();

  const onEdit = vi.fn();

  const books = singleBook;

  render(
    <BookList
      books={books}
      onEdit={onEdit}
      onDelete={vi.fn()}
    />
  );

  await user.click(
    screen.getByRole("button", {
      name: /edit/i,
    })
  );

  expect(onEdit).toHaveBeenCalledWith(books[0]);
});
it("calls onDelete when a book Delete button is clicked", async () => {
  const user = userEvent.setup();

  const onDelete = vi.fn();

  const books = singleBook;

  render(
    <BookList
      books={books}
      onEdit={vi.fn()}
      onDelete={onDelete}
    />
  );

  await user.click(
    screen.getByRole("button", {
      name: /delete/i,
    })
  );

  expect(onDelete).toHaveBeenCalledWith("1");
});
});