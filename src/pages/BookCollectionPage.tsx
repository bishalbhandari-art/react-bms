import { useNavigate } from "react-router-dom";
import BookList from "../components/BookList";
import SearchBar from "../components/SearchBar";
import { useBookContext } from "../context/BookContext";

export default function BookCollectionPage() {
  const navigate = useNavigate();

  const {
    filteredBooks,
    searchTerm,
    setSearchTerm,
    genre,
    setGenre,
    sortBy,
    setSortBy,
    startEdit,
    deleteBook,
  } = useBookContext();

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      deleteBook(id);
    }
  };

  const handleEdit = (book: Parameters<typeof startEdit>[0]) => {
    startEdit(book);
    navigate("/add-book");
  };

  return (
    <div className="space-y-6 mt-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-3xl font-bold">Book Collection</h2>
          <p className="text-slate-500 mt-1">
            Search and manage all your books.
          </p>
        </div>

        <button
          onClick={() => navigate("/add-book")}
          className="rounded-lg bg-green-500 px-5 py-3 font-semibold text-white hover:bg-green-600 transition"
        >
          + Add New Book
        </button>
      </div>

      <SearchBar
        searchTerm={searchTerm}
        genre={genre}
        sortBy={sortBy}
        onSearchChange={setSearchTerm}
        onGenreChange={setGenre}
        onSortChange={setSortBy}
      />

      <BookList
        books={filteredBooks}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}