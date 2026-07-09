import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="max-w-6xl mx-auto flex gap-8">

        <Link href="/">Dashboard</Link>

        <Link href="/books">Books</Link>

        <Link href="/members">Members</Link>

        <Link href="/borrowings">Borrowings</Link>

      </div>
    </nav>
  );
}