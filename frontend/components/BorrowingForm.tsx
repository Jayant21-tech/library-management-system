"use client";

import { useState } from "react";

interface MemberOption {
  id: number;
  full_name: string;
}

interface BookOption {
  id: number;
  title: string;
}

interface BorrowingFormProps {
  members: MemberOption[];
  books: BookOption[];
  onSubmit: (memberId: number, bookId: number) => void;
}

export default function BorrowingForm({
  members,
  books,
  onSubmit,
}: BorrowingFormProps) {
  const [memberId, setMemberId] = useState("");
  const [bookId, setBookId] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!memberId || !bookId) {
      alert("Please select both Member and Book.");
      return;
    }

    onSubmit(Number(memberId), Number(bookId));

    setMemberId("");
    setBookId("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded-lg p-6 mb-6 bg-gray-50"
    >
      <h2 className="text-2xl font-semibold mb-4">
        Borrow Book
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <select
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Member</option>

          {members.map((member) => (
            <option key={member.id} value={member.id}>
              {member.full_name}
            </option>
          ))}

        </select>

        <select
          value={bookId}
          onChange={(e) => setBookId(e.target.value)}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Book</option>

          {books.map((book) => (
            <option key={book.id} value={book.id}>
              {book.title}
            </option>
          ))}

        </select>

      </div>

      <div className="mt-4">

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
        >
          Borrow Book
        </button>

      </div>

    </form>
  );
}