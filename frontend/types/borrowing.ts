export interface Borrowing {
  id: number;
  member_id: number;
  book_id: number;
  borrow_date: string;
  due_date: string;
  return_date: string | null;
}

export interface BorrowBookRequest {
  member_id: number;
  book_id: number;
}

export interface ReturnBookRequest {
  borrowing_id: number;
}