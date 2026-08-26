import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";
import { useBookContext } from "../context/BookContext";
import type { IFormValues } from "../types/interfaces";

export default function AddBookPage() {
  const navigate = useNavigate();

  const {
    editingBook,
    isbnExists,
    addBook,
    updateBook,
    cancelEdit,
  } = useBookContext();

  const handleSubmit = (values: IFormValues) => {
    if (editingBook) {
      updateBook(values);
    } else {
      addBook(values);
    }

    navigate("/books");
  };

  const handleCancel = () => {
    cancelEdit();
    navigate("/books");
  };

  return (
    <div className="max-w-3xl mx-auto">
      <BookForm
        editingBook={editingBook}
        isbnExists={isbnExists}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}