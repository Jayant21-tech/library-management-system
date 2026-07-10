"use client";
import { useEffect,useMemo,useState } from 'react';
import BorrowingForm from '@/components/BorrowingForm';
import { Book } from '@/types/book';
import { Member } from '@/types/member';
import { Borrowing } from '@/types/borrowing';
import { getBooks } from '@/services/bookService';
import { getMembers } from '@/services/memberService';
import { getBorrowings,borrowBook,returnBook } from '@/services/borrowingService';

export default function BorrowingsPage(){
const [books,setBooks]=useState<Book[]>([]);
const [members,setMembers]=useState<Member[]>([]);
const [borrowings,setBorrowings]=useState<Borrowing[]>([]);
useEffect(()=>{loadData();},[]);
async function loadData(){const [b,m,br]=await Promise.all([getBooks(),getMembers(),getBorrowings()]);setBooks(b);setMembers(m);setBorrowings(br);}
async function handleBorrow(memberId:number,bookId:number){await borrowBook({member_id:memberId,book_id:bookId});await loadData();}
async function handleReturn(id:number){if(!window.confirm('Return this book?'))return;await returnBook({borrowing_id:id});await loadData();}
const memberMap=useMemo(()=>Object.fromEntries(members.map(x=>[x.id,x.full_name])),[members]);
const bookMap=useMemo(()=>Object.fromEntries(books.map(x=>[x.id,x.title])),[books]);
return (<main className='max-w-6xl mx-auto p-8'><h1 className='text-3xl font-bold mb-6'>Borrowings</h1><BorrowingForm members={members} books={books} onSubmit={handleBorrow}/><table className='w-full border'><thead className='bg-gray-200'><tr><th className='border p-2'>Member</th><th className='border p-2'>Book</th><th className='border p-2'>Borrow Date</th><th className='border p-2'>Due Date</th><th className='border p-2'>Return</th><th className='border p-2'>Action</th></tr></thead><tbody>{borrowings.map(b=><tr key={b.id}><td className='border p-2'>{memberMap[b.member_id]??b.member_id}</td><td className='border p-2'>{bookMap[b.book_id]??b.book_id}</td><td className='border p-2'>{new Date(b.borrow_date).toLocaleDateString()}</td><td className='border p-2'>{new Date(b.due_date).toLocaleDateString()}</td><td className='border p-2'>{b.return_date?new Date(b.return_date).toLocaleDateString():'-'}</td><td className='border p-2'>{!b.return_date&&<button onClick={()=>handleReturn(b.id)} className='bg-green-600 text-white px-3 py-1 rounded'>Return</button>}</td></tr>)}</tbody></table></main>);
}
