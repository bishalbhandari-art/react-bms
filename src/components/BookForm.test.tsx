import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import BookForm from "./BookForm";
import userEvent from "@testing-library/user-event";

describe("BookForm", () => {
  const editingBook = {
    id: "1",
    title: "Harry Potter",
    author: "J.K. Rowling",
    isbn: "1234567890",
    publicationDate: "2000-01-01",
    genre: "Fiction" as const,
    type: "Printed" as const,
    pageCount: 300,
  };

  it("renders all initial form fields", () => {
    render(
      <BookForm
        editingBook={null}
        isbnExists={vi.fn()}
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    expect(
      screen.getByRole("heading", {
        name: "Add New Book",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("Book Title")
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("Author")
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("ISBN Number")
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("Publication Date")
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("Genre")
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("Book Type")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Add Book",
      })
    ).toBeInTheDocument();
  });
  it("accepts only numbers in the ISBN field", async () => {
  const user = userEvent.setup();

  render(
    <BookForm
      editingBook={null}
      isbnExists={vi.fn(() => false)}
      onSubmit={vi.fn()}
      onCancel={vi.fn()}
    />
  );

  const isbnInput = screen.getByLabelText("ISBN Number");

  await user.type(isbnInput, "123abc456");

  expect(isbnInput).toHaveValue("123456");
});
it("shows Page Count when Printed book type is selected", async () => {
  const user = userEvent.setup();

  render(
    <BookForm
      editingBook={null}
      isbnExists={vi.fn(() => false)}
      onSubmit={vi.fn()}
      onCancel={vi.fn()}
    />
  );

  const bookTypeSelect = screen.getByLabelText("Book Type");

  await user.selectOptions(bookTypeSelect, "Printed");

  expect(
    screen.getByLabelText("Page Count")
  ).toBeInTheDocument();
});
it("shows File Size when EBook type is selected", async () => {
  const user = userEvent.setup();

  render(
    <BookForm
      editingBook={null}
      isbnExists={vi.fn(() => false)}
      onSubmit={vi.fn()}
      onCancel={vi.fn()}
    />
  );

  const bookTypeSelect = screen.getByLabelText("Book Type");

  await user.selectOptions(bookTypeSelect, "EBook");

  expect(
    screen.getByLabelText("File Size (MB)")
  ).toBeInTheDocument();
});
it("shows an error for an ISBN that is not 10 or 13 digits", async () => {
  const user = userEvent.setup();

  render(
    <BookForm
      editingBook={null}
      isbnExists={vi.fn(() => false)}
      onSubmit={vi.fn()}
      onCancel={vi.fn()}
    />
  );

  const isbnInput = screen.getByLabelText("ISBN Number");

  await user.type(isbnInput, "12345");

  await user.click(
    screen.getByRole("button", {
      name: "Add Book",
    })
  );

  expect(
    screen.getByText("*ISBN must be 10 or 13 digits")
  ).toBeInTheDocument();
});
it("shows an error when the ISBN already exists", async () => {
  const user = userEvent.setup();

  render(
    <BookForm
      editingBook={null}
      isbnExists={vi.fn(() => true)}
      onSubmit={vi.fn()}
      onCancel={vi.fn()}
    />
  );

  const isbnInput = screen.getByLabelText("ISBN Number");

  await user.type(isbnInput, "1234567890");

  await user.click(
    screen.getByRole("button", {
      name: "Add Book",
    })
  );

  expect(
    screen.getByText("*ISBN already exists")
  ).toBeInTheDocument();
});
it("submits the form when all fields are valid", async () => {
  const user = userEvent.setup();

  const onSubmit = vi.fn();

  render(
    <BookForm
      editingBook={null}
      isbnExists={vi.fn(() => false)}
      onSubmit={onSubmit}
      onCancel={vi.fn()}
    />
  );

  await user.type(
    screen.getByLabelText("Book Title"),
    "The Great Gatsby"
  );

  await user.type(
    screen.getByLabelText("Author"),
    "F. Scott Fitzgerald"
  );

  await user.type(
    screen.getByLabelText("ISBN Number"),
    "1234567890"
  );

  await user.type(
    screen.getByLabelText("Publication Date"),
    "2020-01-01"
  );

  await user.selectOptions(
    screen.getByLabelText("Genre"),
    "Fiction"
  );

  await user.selectOptions(
    screen.getByLabelText("Book Type"),
    "Printed"
  );

  await user.type(
    screen.getByLabelText("Page Count"),
    "200"
  );

  vi.spyOn(window, "confirm").mockReturnValue(true);

  await user.click(
    screen.getByRole("button", {
      name: "Add Book",
    })
  );

  expect(onSubmit).toHaveBeenCalledWith({
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "1234567890",
    publicationDate: "2020-01-01",
    genre: "Fiction",
    type: "Printed" as const,
    extra: "200",
  });
});
it("shows edit mode when an editing book is provided", () => {
  render(
    <BookForm
      editingBook={editingBook}
      isbnExists={vi.fn(() => false)}
      onSubmit={vi.fn()}
      onCancel={vi.fn()}
    />
  );

  expect(
    screen.getByText("Edit Book")
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: "Update Book",
    })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: "Cancel Edit",
    })
  ).toBeInTheDocument();
});
it("prefills the form with the editing book data", () => {
  render(
    <BookForm
      editingBook={editingBook}
      isbnExists={vi.fn(() => false)}
      onSubmit={vi.fn()}
      onCancel={vi.fn()}
    />
  );

  expect(
    screen.getByLabelText("Book Title")
  ).toHaveValue("Harry Potter");

  expect(
    screen.getByLabelText("Author")
  ).toHaveValue("J.K. Rowling");

  expect(
    screen.getByLabelText("ISBN Number")
  ).toHaveValue("1234567890");

  expect(
    screen.getByLabelText("Page Count")
  ).toHaveValue("300");
});
it("calls onCancel when Cancel Edit button is clicked", async () => {
  const user = userEvent.setup();

  const onCancel = vi.fn();

  render(
    <BookForm
      editingBook={editingBook}
      isbnExists={vi.fn(() => false)}
      onSubmit={vi.fn()}
      onCancel={onCancel}
    />
  );

  await user.click(
    screen.getByRole("button", {
      name: "Cancel Edit",
    })
  );

  expect(onCancel).toHaveBeenCalledTimes(1);
});
});