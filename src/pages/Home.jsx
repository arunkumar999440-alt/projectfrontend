
import { Link } from "react-router-dom";
import { BookOpen, Search, ShieldCheck, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../services/api";
import BookCard from "../components/BookCard";

function Home() {
  const [books, setBooks] = useState([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    api.get("/books", { params: { limit: 3 } })
      .then((response) => {
        setBooks(response.data.books || []);
        setCount(response.data.pagination?.total || response.data.count || 0);
      })
      .catch(() => {});
  }, []);

  return (
    <main>
      <section className="bg-slate-50 px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700"><BookOpen size={16}/> Digital library access</p>
            <h1 className="text-4xl font-bold leading-tight text-blue-950 md:text-5xl">Discover your next great read.</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">Browse the catalog, check availability, and manage the collection from one modern library workspace.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/books" className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">Explore books</Link>
              <Link to="/register" className="rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-blue-700 hover:border-blue-300">Create account</Link>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-blue-950 p-5 text-white"><p className="text-sm text-blue-100">Catalog titles</p><p className="mt-2 text-4xl font-bold">{count}</p></div>
              <div className="rounded-xl bg-teal-50 p-5"><p className="text-sm text-teal-700">Library access</p><p className="mt-2 text-2xl font-bold text-teal-950">Online</p></div>
            </div>
            <div className="mt-4 rounded-xl border border-slate-100 p-5">
              <p className="font-bold text-slate-900">Find a book quickly</p>
              <p className="mt-2 text-sm text-slate-500">Search by title, author, or ISBN and filter by category.</p>
            </div>
          </div>
        </div>
      </section>

      {books.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex items-end justify-between">
            <div><p className="text-sm font-semibold text-blue-700">Catalog highlights</p><h2 className="mt-1 text-2xl font-bold text-slate-900">Featured books</h2></div>
            <Link to="/books" className="text-sm font-semibold text-blue-700">View all</Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">{books.map((book) => <BookCard key={book._id} book={book}/>)}</div>
        </section>
      )}

      <section className="border-y border-slate-100 bg-white px-6 py-14">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {[
            [Search, "Smart discovery", "Search and filter the collection with ease."],
            [ShieldCheck, "Role-based access", "Secure member and administrator workflows."],
            [Clock, "Live availability", "View real-time copy availability."]
          ].map(([Icon, title, text]) => (
            <div key={title} className="rounded-xl border border-slate-100 p-6"><Icon className="text-blue-700"/><h3 className="mt-4 font-bold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
