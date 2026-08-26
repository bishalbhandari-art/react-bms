import { useNavigate } from "react-router-dom";
import { useBookContext } from "../context/BookContext";

export default function DashboardPage() {
  const navigate = useNavigate();

  const { books, stats } = useBookContext();

  const printedBooks = books.filter(
    (book) => book.type === "Printed",
  ).length;

  const ebookBooks = books.filter(
    (book) => book.type === "EBook",
  ).length;

  const recentlyAdded = [...books].reverse().slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold">Dashboard</h2>
        <p className="text-slate-500 mt-1">
          Organize and manage your personal library with ease.
        </p>
      </div>

      {/* Statistics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <p className="text-sm text-slate-500">Total Books</p>
          <p className="text-3xl font-bold mt-2">{stats.total}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <p className="text-sm text-slate-500">Printed Books</p>
          <p className="text-3xl font-bold mt-2">{printedBooks}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <p className="text-sm text-slate-500">Ebooks</p>
          <p className="text-3xl font-bold mt-2">{ebookBooks}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <p className="text-sm text-slate-500">Top Genre</p>
          <p className="text-2xl font-bold mt-2">{stats.topGenre}</p>
        </div>
      </section>

      {/* Buttons */}
      <section className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => navigate("/add-book")}
          className="rounded-lg bg-green-500 px-5 py-3 font-semibold text-white hover:bg-green-600 transition"
        >
          + Add New Book
        </button>

        <button
          onClick={() => navigate("/books")}
          className="rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold hover:bg-slate-50 transition"
        >
          View All Books
        </button>
      </section>

      {/* Recently Added */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-xl font-semibold">
            Recently Added Books
          </h3>

          <button
            onClick={() => navigate("/books")}
            className="text-sm text-green-600 font-medium hover:underline"
          >
            View all
          </button>
        </div>

        {recentlyAdded.length === 0 ? (
          <p className="text-slate-500">
            No books have been added yet. Organize and manage your personal library with ease.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="p-3 text-sm text-slate-500">
                    Title
                  </th>
                  <th className="p-3 text-sm text-slate-500">
                    Author
                  </th>
                  <th className="p-3 text-sm text-slate-500">
                    Genre
                  </th>
                  <th className="p-3 text-sm text-slate-500">
                    Type
                  </th>
                </tr>
              </thead>

              <tbody>
                {recentlyAdded.map((book) => (
                  <tr
                    key={book.id}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <td className="p-3 font-medium">
                      {book.title}
                    </td>

                    <td className="p-3">
                      {book.author}
                    </td>

                    <td className="p-3">
                      {book.genre}
                    </td>

                    <td className="p-3">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-sm">
                        {book.type}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}