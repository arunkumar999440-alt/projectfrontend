import { useEffect, useState } from "react";
import BookCard from "../components/BookCard";
import api from "../services/api";

function Books() {

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [sort, setSort] = useState("newest");
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const [page, setPage] = useState(1);

  useEffect(() => {
    api.get("/books/categories")
      .then((response) => setCategories(response.data.categories || []))
      .catch((error) => setError(error.response?.data?.message || "Unable to load book categories"));
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(async () => {
      try {
        setLoading(true);
        setError("");
        const response = await api.get("/books", {
          params: { search, category, sort, page, limit: 12 }
        });
        setBooks(response.data.books);
        setPagination(response.data.pagination || { page: 1, pages: 1 });
      } catch (error) {
        setError(error.response?.data?.message || "Unable to load books");
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => window.clearTimeout(timeout);
  }, [search, category, sort, page]);

  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-3xl font-bold text-blue-950">Browse the Library</h1>
      <div className="mt-6 grid gap-3 md:grid-cols-[1fr_180px_180px]">
        <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search title, author, or ISBN" className="rounded-lg border border-slate-200 bg-white p-3" />
        <select value={category} onChange={(event) => { setCategory(event.target.value); setPage(1); }} className="rounded-lg border border-slate-200 bg-white p-3">
          <option value="">All categories</option>
          {categories.map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
        <select value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }} className="rounded-lg border border-slate-200 bg-white p-3">
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="title">Title A-Z</option>
          <option value="available">Most available</option>
        </select>
      </div>

      {loading && <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3">{[1,2,3].map((item) => <div key={item} className="h-72 animate-pulse rounded-xl bg-slate-100" />)}</div>}
      {error && <p className="mt-8 rounded-lg bg-red-50 p-4 text-red-700">{error}</p>}

      {!loading && !error && <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">

        {books.length > 0 ? (

          books.map((book) => (
            <BookCard key={book._id} book={book} />
          ))

        ) : (

          <p className="text-gray-500">
            No books available.
          </p>

        )}

      </div>}
      {!loading && books.length > 0 && pagination.pages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button disabled={page <= 1} onClick={() => setPage((value) => value - 1)} className="rounded-lg border px-4 py-2 disabled:opacity-40">Previous</button>
          <span className="text-sm text-slate-600">Page {pagination.page} of {pagination.pages}</span>
          <button disabled={page >= pagination.pages} onClick={() => setPage((value) => value + 1)} className="rounded-lg border px-4 py-2 disabled:opacity-40">Next</button>
        </div>
      )}

    </div>
  );
}

export default Books;
