import { createContext, useContext, type ReactNode } from "react";
import { useBooks } from "../hooks/useBooks";

type BookContextType = ReturnType<typeof useBooks>;

const BookContext = createContext<BookContextType | null>(null);

interface BookProviderProps {
  children: ReactNode;
}

export function BookProvider({ children }: BookProviderProps) {
  const bookState = useBooks();

  return (
    <BookContext.Provider value={bookState}>
      {children}
    </BookContext.Provider>
  );
}

export function useBookContext() {
  const context = useContext(BookContext);

  if (!context) {
    throw new Error("useBookContext must be used inside BookProvider");
  }

  return context;
}