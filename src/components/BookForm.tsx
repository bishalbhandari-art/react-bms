import { useState, useEffect, type ChangeEvent } from "react";
import type { SubmitEvent } from "react";

//useState : helps store data that can change and when it changes, it gets updated on the screen
//useEffect : runs the code when something specific changes for ex. when the user edits a book

import type { IBook, IFormValues } from "../types/interfaces"; //type is used to tell TS that they r used for typechecking and dont exist at runtime
import { GENRES } from "../types/interfaces"; //real runtime data so no type

//Props are basically the parent component passing the data and instructions to child component
//BookForm is child and App is parent here
interface BookFormProps {
  editingBook: IBook | null; //either edit or dont(add)
  isbnExists: (isbn: string, excludeId?: string) => boolean; //duplicate isbn check
  onSubmit: (values: IFormValues) => void;
  onCancel: () => void;
}

type FieldKey = keyof IFormValues; //keyof is to create union of all property names of IFormValues as string literals

//FieldConfig defines how each form field should look and behave
interface FieldConfig {
  key: FieldKey; //which property of IFormValues to map for ex "title"
  label: string;
  type: "text" | "date" | "select" | "dynamic"; //text : regular text input, date : publish date, select: dropdown, dynamic: pagecount/filesize
  placeholder?: string;
  options?: { value: string; label: string }[]; //array of objects with value(what is stored) and label(what user sees)
}

const EMPTY_FORM: IFormValues = {
  //clearForm basically
  title: "",
  author: "",
  isbn: "",
  publicationDate: "",
  genre: "",
  type: "",
  extra: "",
};

//FIELDS array drives the form rendering — each object maps to one form input
const FIELDS: FieldConfig[] = [
  {
    key: "title",
    label: "Book Title",
    type: "text",
    placeholder: "e.g. The Great Gatsby",
  },
  {
    key: "author",
    label: "Author",
    type: "text",
    placeholder: "e.g. F. Scott Fitzgerald",
  },
  {
    key: "isbn",
    label: "ISBN Number",
    type: "text",
    placeholder: "9780743274 (10 or 13 digits)",
  },
  { key: "publicationDate", label: "Publication Date", type: "date" },
  {
    key: "genre",
    label: "Genre",
    type: "select",
    options: [
      { value: "", label: "Select genre" },
      ...GENRES.map((g) => ({ value: g, label: g })), //spread GENRES array into dropdown options
    ],
  },
  {
    key: "type",
    label: "Book Type",
    type: "select",
    options: [
      { value: "", label: "Select Type" },
      { value: "Printed", label: "Printed" },
      { value: "EBook", label: "E-book" },
    ],
  },
  { key: "extra", label: "", type: "dynamic" }, //dynamic = shows pageCount or fileSize based on book type
];

//all fields that must be filled before submitting
const REQUIRED_FIELDS: FieldKey[] = [
  "title",
  "author",
  "isbn",
  "publicationDate",
  "genre",
  "type",
  "extra",
];

//reusable CSS classes — inputClass changes border color based on validation error
const inputClass = (hasError: boolean) =>
  `w-full rounded-lg border bg-green-100 px-4 py-3 text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-green-400 ${hasError ? "border-red-500" : "border-slate-300"}`;

const labelClass = "block text-sm font-medium mb-1";
const errorClass = "text-red-500 text-sm mt-1";

export default function BookForm({
  editingBook,
  isbnExists,
  onSubmit,
  onCancel,
}: BookFormProps) {
  const [values, setValues] = useState<IFormValues>(EMPTY_FORM); //single state object for all form fields instead of separate useState for each
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({}); //Partial means not all fields need to have an error

  const isEditMode = editingBook !== null;

  //when editingBook changes, fill form with its data or clear it
  useEffect(() => {
    setValues(
      editingBook
        ? {
            title: editingBook.title,
            author: editingBook.author,
            isbn: editingBook.isbn,
            publicationDate: editingBook.publicationDate,
            genre: editingBook.genre,
            type: editingBook.type,
            extra:
              editingBook.type === "Printed"
                ? String(editingBook.pageCount ?? "") //pageCount for printed books
                : (editingBook.fileSize ?? ""), //fileSize for ebooks
          }
        : EMPTY_FORM,
    );
    setErrors({});
  }, [editingBook]);

  //checks all fields and returns true if valid, false if not
  const validate = (): boolean => {
    const newErrors: Partial<Record<FieldKey, string>> = {};

    //check each required field is not empty
    REQUIRED_FIELDS.forEach((field) => {
      if (field === "extra" && !values.type) return; //skip extra if no book type selected yet
      if (!values[field]?.toString().trim()) {
        newErrors[field] =
          `*${FIELDS.find((f) => f.key === field)?.label || "This field"} is required`;
      }
    });

    //ISBN must be numbers only and either 10 or 13 digits
    const isbnVal = values.isbn.trim();
    if (isbnVal && !/^\d+$/.test(isbnVal)) {
      newErrors.isbn = "*ISBN must contain numbers only";
    } else if (isbnVal && isbnVal.length !== 10 && isbnVal.length !== 13) {
      newErrors.isbn = "*ISBN must be 10 or 13 digits";
    }

    //check for duplicate ISBN (exclude current book when editing)
    if (isbnVal && isbnExists(isbnVal, editingBook?.id)) {
      newErrors.isbn = "*ISBN already exists";
    }

    //publication date validation — must be valid and not in the future
    if (values.publicationDate) {
      const pubDate = new Date(values.publicationDate);
      if (isNaN(pubDate.getTime())) {
        newErrors.publicationDate = "*Publication date is invalid";
      } else if (pubDate > new Date()) {
        newErrors.publicationDate = "*Publication date cannot be in the future";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; //valid if no errors
  };

  //unified handler for all inputs — updates the matching field in the values object
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: name === "isbn" ? value.replace(/[^0-9]/g, "") : value, //strip non-numbers from ISBN
    }));
    setErrors((prev) => ({ ...prev, [name]: "" })); //clear error for this field when user types
  };

  //form submission — validates, confirms, then calls parent's onSubmit
  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const confirmMsg = isEditMode
      ? `Do you want to update "${values.title}"?`
      : `Do you want to add "${values.title}"?`;
    if (!window.confirm(confirmMsg)) return;

    onSubmit(values);
    setValues(EMPTY_FORM); //clear form after successful submit
    setErrors({});
  };

  //renders a single form field based on its FieldConfig
  const renderField = (field: FieldConfig) => {
    // Dynamic field
    if (field.type === "dynamic") {
      if (!values.type) return null;

      const isEBook = values.type === "EBook";

      return (
        <div key="extra">
          <label htmlFor="extra" className={labelClass}>
            {isEBook ? "File Size (MB)" : "Page Count"}
          </label>

          <input
            id="extra"
            name="extra"
            value={values.extra}
            onChange={handleChange}
            placeholder={isEBook ? "e.g. 5" : "e.g. 350"}
            className={inputClass(!!errors.extra)}
          />

          {errors.extra && <p className={errorClass}>{errors.extra}</p>}
        </div>
      );
    }

    // Regular fields
    return (
      <div key={field.key}>
        <label htmlFor={field.key} className={labelClass}>
          {field.label}
        </label>

        {field.type === "select" ? (
          <select
            id={field.key}
            name={field.key}
            value={values[field.key]}
            onChange={handleChange}
            className={inputClass(!!errors[field.key])}
          >
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={field.key}
            type={field.type}
            name={field.key}
            value={values[field.key]}
            onChange={handleChange}
            placeholder={field.placeholder}
            className={inputClass(!!errors[field.key])}
          />
        )}

        {errors[field.key] && <p className={errorClass}>{errors[field.key]}</p>}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <h3 className="text-xl font-semibold">
        {isEditMode ? "Edit Book" : "Add New Book"}
      </h3>
      <p className="text-sm text-slate-500 mt-1 mb-6">
        {isEditMode
          ? "Modify the details of your book below."
          : "Enter the book details below to add it to your collection."}
      </p>

      {/* FIELDS.map(renderField) loops through the FIELDS array and renders each field */}
      <form className="space-y-4" onSubmit={handleSubmit}>
        {FIELDS.map(renderField)}

        {/* Submit and Cancel buttons */}
        <div className="space-y-3 pt-2">
          <button
            type="submit"
            className="w-full rounded-lg bg-green-500 px-4 py-3 font-semibold text-white hover:bg-green-600 transition"
          >
            {isEditMode ? "Update Book" : "Add Book"}
          </button>
          {isEditMode && (
            <button
              type="button"
              onClick={onCancel}
              className="w-full rounded-lg border border-slate-300 bg-slate-100 px-4 py-3 font-medium text-slate-700 hover:bg-slate-200 transition"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
