import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import BookCard from "./BookCard";
import userEvent from "@testing-library/user-event";

describe("BookCard", () => {
  const book = {
    id: "1",
    title: "Harry Potter",
    author: "J.K. Rowling",
    isbn: "1234567890",
    publicationDate: "2000-01-01",
    genre: "Fiction" as const,
    type: "Printed" as const,
    pageCount: 300,
  };

  it("renders the book information", () => {
    render(
      <BookCard
        book={book}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    );

    expect(
      screen.getByText("Harry Potter")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Author: J.K. Rowling")
    ).toBeInTheDocument();

    expect(
      screen.getByText("ISBN: 1234567890")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Genre: Fiction")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Publication: 2000-01-01")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Type: Printed")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Info: 300 pages")
    ).toBeInTheDocument();
  });
  it("calls onEdit with the book when Edit button is clicked", async () => {
  const user = userEvent.setup();

  const onEdit = vi.fn();

  render(
    <BookCard
      book={book}
      onEdit={onEdit}
      onDelete={vi.fn()}
    />
  );

  await user.click(
    screen.getByRole("button", {
      name: /edit/i,
    })
  );

  expect(onEdit).toHaveBeenCalledWith(book);
  expect(onEdit).toHaveBeenCalledTimes(1);
});
it("calls onDelete with the book id when Delete button is clicked", async () => {
  const user = userEvent.setup();

  const onDelete = vi.fn();

  render(
    <BookCard
      book={book}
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
  expect(onDelete).toHaveBeenCalledTimes(1);
});
it("shows file size information for an EBook", () => {
  const ebook = {
    id: "2",
    title: "React Guide",
    author: "John Doe",
    isbn: "1234567890123",
    publicationDate: "2022-01-01",
    genre: "Non-Fiction" as const,
    type: "EBook" as const,
    fileSize: "5",
  };

  render(
    <BookCard
      book={ebook}
      onEdit={vi.fn()}
      onDelete={vi.fn()}
    />
  );

  expect(
    screen.getByText("Info: 5 MB")
  ).toBeInTheDocument();
});
});