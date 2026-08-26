import type { IBook } from "../types/interfaces";
import BookCard from "./BookCard";

interface BookListProps {
  books: IBook[];
  onEdit: (book: IBook) => void;
  onDelete: (id: string) => void;
}

export default function BookList({ books, onEdit, onDelete }: BookListProps) {
  return (
    <section className="bg-green-100 -2xl p-6 shadow-sm">
      <div className="flex justify-between items-center border-b border-slate-300 pb-4 mb-6">
        <h3 className="text-2xl font-semibold">Your Book Collection</h3>
        <span className="bg-green-300 px-3 py-1 rounded-full text-sm font-medium">
          {books.length} books
        </span>
      </div>

      {books.length === 0 ? (
        <div>
          <h4 className="text-left font-semibold mb-1">No books found</h4>
          <p className="text-left text-sm text-slate-600">
            Start by adding books to your collection using the form on the left,
            or try adjusting your search criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {books.map(book => (
            <BookCard
              key={book.id}
              book={book}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}
