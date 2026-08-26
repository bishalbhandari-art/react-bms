import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import { BookProvider } from "./context/BookContext";

const DashboardPage = lazy(
  () => import("./pages/DashboardPage"),
);

const AddBookPage = lazy(
  () => import("./pages/AddBookPage"),
);

const BookCollectionPage = lazy(
  () => import("./pages/BookCollectionPage"),
);

function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <p className="text-slate-500">Loading...</p>
    </div>
  );
}

export default function App() {
  return (
    <BookProvider>
      <div className="min-h-screen bg-green-200 text-slate-900">
        <Navbar />

        <main className="max-w-7xl mx-auto p-4 md:p-8">
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<DashboardPage />} />

              <Route
                path="/add-book"
                element={<AddBookPage />}
              />

              <Route
                path="/books"
                element={<BookCollectionPage />}
              />

              <Route
                path="*"
                element={<DashboardPage />}
              />
            </Routes>
          </Suspense>
        </main>
      </div>
    </BookProvider>
  );
}