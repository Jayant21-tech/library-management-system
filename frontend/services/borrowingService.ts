import api from "./api";
import { Borrowing } from "@/types/borrowing";

export interface BorrowBookRequest {
  member_id: number;
  book_id: number;
}

export interface ReturnBookRequest {
  borrowing_id: number;
}

export async function getBorrowings(): Promise<Borrowing[]> {
  const response = await api.get("/borrowings/");
  return response.data;
}

export async function borrowBook(
  request: BorrowBookRequest
) {
  const response = await api.post(
    "/borrowings/borrow",
    request
  );

  return response.data;
}

export async function returnBook(
  request: ReturnBookRequest
) {
  const response = await api.post(
    "/borrowings/return",
    request
  );

  return response.data;
}