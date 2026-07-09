"use client";

import { useEffect, useState } from "react";
import { BookCreate } from "@/services/bookService";

// interface BookFormProps {
//   initialData?: BookCreate;
//   onSubmit: (book: BookCreate) => void;
//   onCancel: () => void;
// }   
interface BookFormProps {
  initialData?: BookCreate;
  onSubmit: (book: BookCreate) => void;
  onCancel: () => void;
  title?: string;
}

const emptyBook: BookCreate = {
  title: "",
  author: "",
  isbn: "",
  category: "",
  published_year: new Date().getFullYear(),
  total_copies: 1,
  available_copies: 1,
};

export default function BookForm({
  initialData,
  onSubmit,
  onCancel,
  title,
}: BookFormProps) {
  const [book, setBook] = useState<BookCreate>(emptyBook);

  useEffect(() => {
    if (initialData) {
      setBook(initialData);
    } else {
      setBook(emptyBook);
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setBook((prev) => ({
      ...prev,
      [name]:
        name === "published_year" ||
        name === "total_copies" ||
        name === "available_copies"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(book);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded-lg p-6 mb-6 bg-gray-50"
    >
        <h2 className="text-2xl font-semibold mb-4">
            {title || "Book Form"}
        </h2>
      <div className="grid grid-cols-2 gap-4">

        <input
          name="title"
          placeholder="Title"
          value={book.title}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          name="isbn"
          placeholder="ISBN"
          value={book.isbn}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          name="category"
          placeholder="Category"
          value={book.category}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="number"
          name="published_year"
          value={book.published_year}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="number"
          name="total_copies"
          value={book.total_copies}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="number"
          name="available_copies"
          value={book.available_copies}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

      </div>

      <div className="mt-4 flex gap-3">

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>

      </div>
    </form>
  );
}