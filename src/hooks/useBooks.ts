import { useState } from "react";
import type { IBook, IFormValues } from "../types/interfaces";
import { GENRES } from "../types/interfaces";

// Calculates how old a book is (in years) based on its publication date
const calculateAge = (publicationDate: string): number => {
  const year = new Date(publicationDate).getFullYear();
  // Guard against invalid dates — treat them as age 0
  if (isNaN(year)) return 0;
  // Prevent negative age if the publication date is in the future
  return Math.max(0, new Date().getFullYear() - year);
};

// Derives aggregate statistics from the full book list (total count, most common genre)
const computeStats = (books: IBook[]) => {
  const total = books.length;
  // Return defaults when the library is empty
  if (total === 0) return { total: 0, topGenre: "-" };

  // Build a frequency map for each genre to find the most popular one
  const counts: Record<string, number> = {};
  GENRES.forEach((g) => (counts[g] = 0));
  books.forEach((b) => {
    if (counts[b.genre] !== undefined) counts[b.genre]++;
  });

  // Walk the counts to find the genre with the highest frequency
  let topGenre = "-";
  let max = 0;
  for (const [key, val] of Object.entries(counts)) {
    if (val > max) {
      max = val;
      topGenre = key;
    }
  }

  return { total, topGenre };
};

// Central hook that owns all book state, CRUD operations, filtering, and derived stats
export function useBooks() {
  const [books, setBooks] = useState<IBook[]>([]); // Master list of all books
  const [editingBook, setEditingBook] = useState<IBook | null>(null); // The book currently being edited (null = add mode)
  const [searchTerm, setSearchTerm] = useState(""); // Current search query string
  const [genre, setGenre] = useState("All"); // Active genre filter ("All" = no filter)
  const [sortBy, setSortBy] = useState("dateAdded"); // Active sort criterion

  // Creates a new book from form values and appends it to the list
  const addBook = (values: IFormValues) => {
    const newBook: IBook = {
      id: crypto.randomUUID(), // Generate a unique ID for the new entry
      title: values.title,
      author: values.author,
      isbn: values.isbn,
      publicationDate: values.publicationDate,
      genre: values.genre as IBook["genre"],
      type: values.type as IBook["type"],
      // Conditionally set type-specific fields: pageCount for Printed, fileSize for EBook
      pageCount: values.type === "Printed" ? Number(values.extra) : undefined,
      fileSize: values.type === "EBook" ? values.extra : undefined,
    };
    setBooks((prev) => [...prev, newBook]);
  };

  // Replaces the currently-editing book with updated values, then exits edit mode
  const updateBook = (values: IFormValues) => {
    if (!editingBook) return; // Safety check — nothing to update if no book is being edited
    const updated: IBook = {
      ...editingBook, // Preserve the original id (and any other fields not in the form)
      title: values.title,
      author: values.author,
      isbn: values.isbn,
      publicationDate: values.publicationDate,
      genre: values.genre as IBook["genre"],
      type: values.type as IBook["type"],
      pageCount: values.type === "Printed" ? Number(values.extra) : undefined,
      fileSize: values.type === "EBook" ? values.extra : undefined,
    };
    // Swap only the matching book in the list, leave everything else untouched
    setBooks((prev) =>
      prev.map((b) => (b.id === editingBook.id ? updated : b)),
    );
    setEditingBook(null); // Clear edit mode after saving
  };

  // Removes a book by its ID
  const deleteBook = (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  // Enters edit mode for a given book (populates the form with its data)
  const startEdit = (book: IBook) => {
    setEditingBook(book);
  };

  // Exits edit mode without saving any changes
  const cancelEdit = () => {
    setEditingBook(null);
  };

  // Applies sort → search → genre filter pipeline and returns the resulting book list
  const getFilteredBooks = (): IBook[] => {
    let list = [...books]; // Work on a shallow copy so we don't mutate state

    // --- Step 1: Sort ---
    if (sortBy === "dateAdded") {
      list.reverse(); // Most recently added first (books are appended, so reverse = newest on top)
    } else if (sortBy === "title") {
      list.sort((a, b) => a.title.localeCompare(b.title)); // Alphabetical A → Z
    } else if (sortBy === "age-asc") {
      list.sort(
        (a, b) =>
          calculateAge(a.publicationDate) - calculateAge(b.publicationDate), // Newest books first (lowest age)
      );
    } else if (sortBy === "age-desc") {
      list.sort(
        (a, b) =>
          calculateAge(b.publicationDate) - calculateAge(a.publicationDate), // Oldest books first (highest age)
      );
    }

    // --- Step 2: Search — match against title, author, or ISBN (case-insensitive) ---
    const q = searchTerm.toLowerCase().trim();
    if (q) {
      list = list.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.isbn.includes(q),
      );
    }

    // --- Step 3: Genre filter — skip when "All" is selected ---
    if (genre !== "All") {
      list = list.filter((b) => b.genre === genre);
    }

    return list;
  };

  // Checks whether an ISBN already exists in the library (used for duplicate validation)
  // Optionally excludes a specific book ID so editing a book doesn't flag its own ISBN
  const isbnExists = (isbn: string, excludeId?: string) => {
    return books.some((b) => b.isbn === isbn && b.id !== excludeId);
  };

  // Pre-compute stats and filtered list so consumers get ready-to-render values
  const stats = computeStats(books);
  const filteredBooks = getFilteredBooks();

  return {
    books,
    filteredBooks,
    stats,
    editingBook,
    searchTerm,
    setSearchTerm,
    genre,
    setGenre,
    sortBy,
    setSortBy,
    addBook,
    updateBook,
    deleteBook,
    startEdit,
    cancelEdit,
    isbnExists,
  };
}
