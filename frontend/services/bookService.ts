import api from "./api";
import { Book } from "@/types/book";

export interface BookCreate {
  title: string;
  author: string;
  isbn: string;
  category: string;
  published_year: number;
  total_copies: number;
  available_copies: number;
}

export async function getBooks(): Promise<Book[]> {
  const response = await api.get("/books/");
  return response.data;
}

export async function createBook(book: BookCreate) {
  const response = await api.post("/books/", book);
  return response.data;
}

export async function updateBook(id: number, book: BookCreate) {
  const response = await api.put(`/books/${id}`, book);
  return response.data;
}

export async function deleteBook(id: number) {
  const response = await api.delete(`/books/${id}`);
  return response.data;
}