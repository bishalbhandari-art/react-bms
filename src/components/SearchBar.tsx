import { GENRES } from "../types/interfaces";

interface SearchBarProps {
  searchTerm: string;
  genre: string;
  sortBy: string;
  onSearchChange: (v: string) => void;
  onGenreChange: (v: string) => void;
  onSortChange: (v: string) => void;
}

export default function SearchBar({
  searchTerm,
  genre,
  sortBy,
  onSearchChange,
  onGenreChange,
  onSortChange,
}: SearchBarProps) {
  return (
    <section className="bg-green-100 rounded-2xl p-6 shadow-sm">
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={searchTerm}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search by title, author, or ISBN..."
          className="flex-1 bg-white border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        {searchTerm && (
          <button
            onClick={() => onSearchChange("")}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg text-sm transition"
          >
            Clear
          </button>
        )}
      </div>
      <div className="flex flex-col md:flex-row gap-4">
        <select
          value={genre}
          onChange={e => onGenreChange(e.target.value)}
          className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3"
        >
          <option value="All">All Genres</option>
          {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
        <select
          value={sortBy}
          onChange={e => onSortChange(e.target.value)}
          className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3"
        >
          <option value="dateAdded">Sort by: Date Added</option>
          <option value="title">Sort by: Title (A-Z)</option>
          <option value="age-asc">Sort by: Age (Newest first)</option>
          <option value="age-desc">Sort by: Age (Oldest first)</option>
        </select>
      </div>
    </section>
  );
}
