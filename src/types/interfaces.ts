export const GENRES = [
  "Fiction",
  "Non-Fiction",
  "Science Fiction",
  "Mystery",
] as const;

export type Genre = typeof GENRES[number];

export type BookType = "Printed" | "EBook";

export interface IBook {
  id: string;
  title: string;
  author: string;
  isbn: string;
  publicationDate: string;
  genre: Genre;
  type: BookType;
  pageCount?: number;
  fileSize?: string;
}

export interface IFormValues {
  title: string;
  author: string;
  isbn: string;
  publicationDate: string;
  genre: Genre | "";
  type: BookType | "";
  extra: string;
}
