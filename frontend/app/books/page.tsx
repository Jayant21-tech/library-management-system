"use client";

import { useEffect, useState } from "react";

import BookForm from "@/components/BookForm";

import { Book } from "@/types/book";

import {
  BookCreate,
  getBooks,
  createBook,
  updateBook,
} from "@/services/bookService";

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);

  const [showForm, setShowForm] = useState(false);

  const [editingBookId, setEditingBookId] = useState<number | null>(null);

  const [editingBook, setEditingBook] = useState<
    BookCreate | undefined
  >(undefined);

  useEffect(() => {
    loadBooks();
  }, []);

  async function loadBooks() {
    try {
      const data = await getBooks();
      setBooks(data);
    } catch (error) {
      console.error("Failed to load books:", error);
    }
  }

  async function handleCreate(book: BookCreate) {
    try {
      await createBook(book);

      await loadBooks();

      setShowForm(false);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleUpdate(book: BookCreate) {
    if (editingBookId === null) return;

    try {
      await updateBook(editingBookId, book);

      await loadBooks();

      setEditingBook(undefined);
      setEditingBookId(null);
      setShowForm(false);
    } catch (error) {
      console.error(error);
    }
  }

  function openAddForm() {
    setEditingBook(undefined);
    setEditingBookId(null);
    setShowForm(true);
  }

  function openEditForm(book: Book) {
    setEditingBookId(book.id);

    setEditingBook({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category,
      published_year: book.published_year,
      total_copies: book.total_copies,
      available_copies: book.available_copies,
    });

    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingBook(undefined);
    setEditingBookId(null);
  }

  return (
    <main className="max-w-6xl mx-auto p-8">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Books
        </h1>

        <button
          onClick={openAddForm}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
        >
          + Add Book
        </button>

      </div>

      {showForm && (
        <BookForm
          title={editingBook ? "Edit Book" : "Add Book"}
          initialData={editingBook}
          onSubmit={editingBook ? handleUpdate : handleCreate}
          onCancel={closeForm}
        />
      )}

      <table className="w-full border">

        <thead className="bg-gray-200">

          <tr>

            <th className="border p-2">Title</th>

            <th className="border p-2">Author</th>

            <th className="border p-2">Category</th>

            <th className="border p-2">Available</th>

            <th className="border p-2">Action</th>

          </tr>

        </thead>

        <tbody>

          {books.map((book) => (

            <tr key={book.id}>

              <td className="border p-2">
                {book.title}
              </td>

              <td className="border p-2">
                {book.author}
              </td>

              <td className="border p-2">
                {book.category}
              </td>

              <td className="border p-2">
                {book.available_copies} / {book.total_copies}
              </td>

              <td className="border p-2">

                <button
                  onClick={() => openEditForm(book)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </main>
  );
}