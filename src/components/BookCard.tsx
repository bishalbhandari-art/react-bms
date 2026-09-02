import type { IBook } from "../types/interfaces.js";

interface BookCardProps {
  book: IBook;
  onEdit: (book: IBook) => void;
  onDelete: (id: string) => void;
}

const calculateAge = (publicationDate: string): number =>
  new Date().getFullYear() - new Date(publicationDate).getFullYear();


const getExtraInfo = (book: IBook): string =>
  book.type === "Printed"
    ? `${book.pageCount ?? 0} pages`
    : `${book.fileSize ?? "0"} MB`;

export default function BookCard({ book, onEdit, onDelete }: BookCardProps) {
  const age = calculateAge(book.publicationDate);   

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
      <h3 className="font-semibold text-lg mb-2">{book.title}</h3>
      <p className="text-sm mb-1">Author: {book.author}</p>
      <p className="text-sm mb-1">ISBN: {book.isbn}</p>
      <p className="text-sm mb-1">Genre: {book.genre}</p>
      <p className="text-sm mb-1">Publication: {book.publicationDate}</p>
      <p className="text-sm mb-1">Book Age: {isNaN(age) ? 0 : age} yrs</p>
      <p className="text-sm mb-1">Type: {book.type}</p>
      <p className="text-sm mb-4">Info: {getExtraInfo(book)}</p>
      <button
        onClick={() => onEdit(book)}
        className="px-3 py-1 rounded border bg-green-100 hover:bg-green-200 mr-2 text-sm transition"
      >
        ✍️ Edit
      </button>
      <button
        onClick={() => onDelete(book.id)}
        className="px-3 py-1 rounded border bg-red-100 hover:bg-red-200 text-sm transition"
      >
        🗑️ Delete
      </button>
    </div>
  );
}
