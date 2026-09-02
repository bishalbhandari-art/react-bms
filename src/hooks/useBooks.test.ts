import { renderHook, act } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useBooks } from "./useBooks";

// ── Shared mock data (reused across tests to avoid repetition) ──────────────

const mockPrintedBook = {
  title: "Harry Potter",
  author: "J.K. Rowling",
  isbn: "1234567890",
  publicationDate: "2000-01-01",
  genre: "Fiction" as const,
  type: "Printed" as const,
  extra: "300",
};

const mockEBook = {
  title: "React Guide",
  author: "John Doe",
  isbn: "1234567890123",
  publicationDate: "2022-01-01",
  genre: "Non-Fiction" as const,
  type: "EBook" as const,
  extra: "5",
};

const mockBookEntity = {
  id: "1",
  title: "Harry Potter",
  author: "J.K. Rowling",
  isbn: "1234567890",
  publicationDate: "2000-01-01",
  genre: "Fiction" as const,
  type: "Printed" as const,
  pageCount: 300,
};

// ────────────────────────────────────────────────────────────────────────────

describe("useBooks", () => {
  it("starts with an empty book list", () => {
    const { result } = renderHook(() => useBooks());

    expect(result.current.books).toEqual([]);
    expect(result.current.filteredBooks).toEqual([]);
  });

  it("adds a new book", () => {
    const { result } = renderHook(() => useBooks());

    act(() => {
      result.current.addBook(mockPrintedBook);
    });

    expect(result.current.books).toHaveLength(1);
    expect(result.current.books[0]).toMatchObject({
      title: "Harry Potter",
      author: "J.K. Rowling",
      isbn: "1234567890",
      publicationDate: "2000-01-01",
      genre: "Fiction",
      type: "Printed",
      pageCount: 300,
    });
  });

  it("deletes a book by id", () => {
    const { result } = renderHook(() => useBooks());

    act(() => {
      result.current.addBook(mockPrintedBook);
    });

    const bookId = result.current.books[0].id;

    act(() => {
      result.current.deleteBook(bookId);
    });

    expect(result.current.books).toHaveLength(0);
  });

  it("updates an existing book", () => {
    const { result } = renderHook(() => useBooks());

    act(() => {
      result.current.addBook({
        title: "Old Title",
        author: "Old Author",
        isbn: "1234567890",
        publicationDate: "2020-01-01",
        genre: "Fiction",
        type: "Printed",
        extra: "100",
      });
    });

    const addedBook = result.current.books[0];

    act(() => {
      result.current.startEdit(addedBook);
    });

    act(() => {
      result.current.updateBook({
        title: "New Title",
        author: "New Author",
        isbn: "0987654321",
        publicationDate: "2021-01-01",
        genre: "Mystery",
        type: "Printed",
        extra: "200",
      });
    });

    expect(result.current.books[0].title).toBe("New Title");
    expect(result.current.books[0].author).toBe("New Author");
    expect(result.current.books[0].pageCount).toBe(200);
    expect(result.current.editingBook).toBeNull();
  });

  it("starts editing a book", () => {
    const { result } = renderHook(() => useBooks());

    act(() => {
      result.current.startEdit(mockBookEntity);
    });

    expect(result.current.editingBook).toEqual(mockBookEntity);
  });

  it("cancels editing a book", () => {
    const { result } = renderHook(() => useBooks());

    act(() => {
      result.current.startEdit(mockBookEntity);
    });

    expect(result.current.editingBook).toEqual(mockBookEntity);

    act(() => {
      result.current.cancelEdit();
    });

    expect(result.current.editingBook).toBeNull();
  });

  it("filters books by search term", () => {
    const { result } = renderHook(() => useBooks());

    act(() => {
      result.current.addBook(mockPrintedBook);
      result.current.addBook(mockEBook);
    });

    act(() => {
      result.current.setSearchTerm("Harry");
    });

    expect(result.current.filteredBooks).toHaveLength(1);
    expect(result.current.filteredBooks[0].title).toBe("Harry Potter");
  });

  it("filters books by genre", () => {
    const { result } = renderHook(() => useBooks());

    act(() => {
      result.current.addBook(mockPrintedBook);
      result.current.addBook(mockEBook);
    });

    act(() => {
      result.current.setGenre("Fiction");
    });

    expect(result.current.filteredBooks).toHaveLength(1);
    expect(result.current.filteredBooks[0].title).toBe("Harry Potter");
  });

  it("sorts books by title", () => {
    const { result } = renderHook(() => useBooks());

    act(() => {
      result.current.addBook({
        title: "Zebra Book",
        author: "Author One",
        isbn: "1234567890",
        publicationDate: "2020-01-01",
        genre: "Fiction" as const,
        type: "Printed" as const,
        extra: "100",
      });
      result.current.addBook({
        title: "Apple Book",
        author: "Author Two",
        isbn: "1234567890123",
        publicationDate: "2021-01-01",
        genre: "Non-Fiction" as const,
        type: "EBook" as const,
        extra: "5",
      });
    });

    act(() => {
      result.current.setSortBy("title");
    });

    expect(result.current.filteredBooks[0].title).toBe("Apple Book");
    expect(result.current.filteredBooks[1].title).toBe("Zebra Book");
  });

  it("sorts books by age from youngest to oldest", () => {
    const { result } = renderHook(() => useBooks());

    act(() => {
      result.current.addBook({
        title: "Old Book",
        author: "Author One",
        isbn: "1234567890",
        publicationDate: "2000-01-01",
        genre: "Fiction" as const,
        type: "Printed" as const,
        extra: "100",
      });
      result.current.addBook({
        title: "New Book",
        author: "Author Two",
        isbn: "1234567890123",
        publicationDate: "2024-01-01",
        genre: "Non-Fiction" as const,
        type: "EBook" as const,
        extra: "5",
      });
    });

    act(() => {
      result.current.setSortBy("age-asc");
    });

    expect(result.current.filteredBooks[0].title).toBe("New Book");
    expect(result.current.filteredBooks[1].title).toBe("Old Book");
  });

  it("sorts books by age from oldest to youngest", () => {
    const { result } = renderHook(() => useBooks());

    act(() => {
      result.current.addBook({
        title: "New Book",
        author: "Author One",
        isbn: "1234567890",
        publicationDate: "2024-01-01",
        genre: "Fiction" as const,
        type: "Printed" as const,
        extra: "100",
      });
      result.current.addBook({
        title: "Old Book",
        author: "Author Two",
        isbn: "1234567890123",
        publicationDate: "2000-01-01",
        genre: "Non-Fiction" as const,
        type: "EBook" as const,
        extra: "5",
      });
    });

    act(() => {
      result.current.setSortBy("age-desc");
    });

    expect(result.current.filteredBooks[0].title).toBe("Old Book");
    expect(result.current.filteredBooks[1].title).toBe("New Book");
  });

  it("checks whether an ISBN already exists", () => {
    const { result } = renderHook(() => useBooks());

    act(() => {
      result.current.addBook(mockPrintedBook);
    });

    expect(result.current.isbnExists("1234567890")).toBe(true);
    expect(result.current.isbnExists("9999999999")).toBe(false);
  });

  it("does not treat the same book ISBN as a duplicate when excluded", () => {
    const { result } = renderHook(() => useBooks());

    act(() => {
      result.current.addBook(mockPrintedBook);
    });

    const bookId = result.current.books[0].id;

    expect(result.current.isbnExists("1234567890", bookId)).toBe(false);
  });

  it("calculates total books and top genre", () => {
    const { result } = renderHook(() => useBooks());

    act(() => {
      result.current.addBook({
        title: "Book One",
        author: "Author One",
        isbn: "1111111111",
        publicationDate: "2020-01-01",
        genre: "Fiction" as const,
        type: "Printed" as const,
        extra: "100",
      });
      result.current.addBook({
        title: "Book Two",
        author: "Author Two",
        isbn: "2222222222",
        publicationDate: "2021-01-01",
        genre: "Fiction" as const,
        type: "EBook" as const,
        extra: "5",
      });
      result.current.addBook({
        title: "Book Three",
        author: "Author Three",
        isbn: "3333333333",
        publicationDate: "2022-01-01",
        genre: "Mystery" as const,
        type: "Printed" as const,
        extra: "200",
      });
    });

    expect(result.current.stats.total).toBe(3);
    expect(result.current.stats.topGenre).toBe("Fiction");
  });
});
