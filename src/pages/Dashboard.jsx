import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const emptyForm = {
  title: "", author: "", isbn: "", category: "", description: "", publisher: "",
  publishedYear: "", image: "", copies: 1, price: 0
};

export default function Dashboard() {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const endpoint = user?.role === "admin" ? "/dashboard/admin" : "/dashboard/member";
      const [dashboard, catalog] = await Promise.all([
        api.get(endpoint),
        api.get("/books", { params: { limit: 100 } })
      ]);
      setStats(dashboard.data);
      setBooks(catalog.data.books || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load dashboard");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!user) return undefined;
    const timer = window.setTimeout(() => load(), 0);
    return () => window.clearTimeout(timer);
  }, [user, load]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(""); setMessage("");
    try {
      const payload = {
        ...form,
        copies: Number(form.copies),
        price: Number(form.price),
        publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined
      };
      const response = editingId
        ? await api.put(`/books/${editingId}`, payload)
        : await api.post("/books", payload);
      setMessage(response.data.message);
      setEditingId(null);
      setForm(emptyForm);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save book");
    }
  };

  const editBook = (book) => {
    setEditingId(book._id);
    setForm({
      title: book.title, author: book.author, isbn: book.isbn, category: book.category,
      description: book.description || "", publisher: book.publisher || "",
      publishedYear: book.publishedYear || "", image: book.image || "",
      copies: book.totalStock ?? book.copies ?? 0, price: book.price || 0
    });
  };

  const adjustStock = async (book, action) => {
    const quantity = Number(window.prompt(`Enter quantity to ${action}:`, "1"));
    if (!quantity || quantity < 1) return;
    try {
      const response = await api.put(`/books/${book._id}`, { stockAction: action, stockQuantity: quantity });
      setMessage(response.data.message);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update stock");
    }
  };

  const deleteBook = async (book) => {
    if (!window.confirm(`Remove "${book.title}" safely?`)) return;
    try {
      const response = await api.delete(`/books/${book._id}`);
      setMessage(response.data.message);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to remove book");
    }
  };

  if (loading) return <main className="mx-auto min-h-[60vh] max-w-6xl p-8"><div className="h-40 animate-pulse rounded-xl bg-slate-100"/></main>;

  const adminCards = stats ? [
    ["Different books", stats.totalTitles],
    ["Physical copies", stats.totalCopies],
    ["Available", stats.availableCopies],
    ["Borrowed", stats.borrowedCopies],
    ["Sold", stats.soldCopies],
    ["Members", stats.totalMembers],
    ["Purchases", stats.totalPurchases],
    ["Borrows", stats.totalBorrows],
    ["Overdue", stats.overdueBooks]
  ] : [];

  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-6 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><p className="text-sm font-semibold text-blue-700">{user?.role === "admin" ? "Admin workspace" : "Member workspace"}</p><h1 className="mt-1 text-3xl font-bold">Welcome, {user?.name}</h1></div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold capitalize">{user?.role}</span>
      </div>
      {message && <p className="mt-6 rounded-lg bg-emerald-50 p-3 text-emerald-700">{message}</p>}
      {error && <p className="mt-6 rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}

      {user?.role === "admin" ? (
        <section className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {adminCards.map(([label, value]) => <div key={label} className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-3xl font-bold text-blue-800">{value}</p></div>)}
        </section>
      ) : (
        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          {[["Purchases", stats?.totalPurchases], ["Current borrowed copies", stats?.currentBorrows], ["Overdue books", stats?.overdueBooks]].map(([label, value]) => <div key={label} className="rounded-xl border bg-white p-5"><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-3xl font-bold text-blue-800">{value}</p></div>)}
        </section>
      )}

      {user?.role === "admin" && (
        <section className="mt-10 rounded-xl border bg-white p-6">
          <h2 className="text-xl font-bold">{editingId ? "Edit book" : "Add a new book"}</h2>
          <form onSubmit={handleSubmit} className="mt-5 grid gap-4 md:grid-cols-2">
            {[
              ["title","Book title","text"],["author","Author","text"],["isbn","ISBN (optional)","text"],["category","Category","text"],
              ["publisher","Publisher","text"],["publishedYear","Published year","number"],["image","Cover image URL","url"],["copies","Physical copies","number"],["price","Price","number"]
            ].map(([name, label, type]) => <label key={name} className="text-sm font-semibold">{label}<input name={name} type={type} min={type === "number" ? 0 : undefined} value={form[name]} onChange={(event) => setForm((current) => ({ ...current, [name]: event.target.value }))} required={["title","author","category","copies"].includes(name)} className="mt-1 w-full rounded-lg border p-3"/></label>)}
            <label className="text-sm font-semibold md:col-span-2">Description<textarea value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} className="mt-1 min-h-24 w-full rounded-lg border p-3"/></label>
            <button type="submit" className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white md:col-span-2">{editingId ? "Save changes" : "Add book"}</button>
          </form>
        </section>
      )}

      <section className="mt-10">
        <div className="flex items-center justify-between"><h2 className="text-xl font-bold">{user?.role === "admin" ? "Manage inventory" : "My library shortcuts"}</h2>{user?.role !== "admin" && <Link to="/books" className="text-sm font-semibold text-blue-700">Browse books</Link>}</div>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <article key={book._id} className="rounded-xl border bg-white p-5">
              <p className="text-xs font-semibold uppercase text-blue-700">{book.category}</p>
              <h3 className="mt-2 text-lg font-bold"><Link to={`/books/${book._id}`}>{book.title}</Link></h3>
              <p className="text-sm text-slate-500">{book.author}</p>
              <p className="mt-3 text-sm font-semibold text-emerald-700">{book.availableQuantity ?? book.availableCopies} available of {book.totalStock ?? book.copies}</p>
              {user?.role === "admin" && <div className="mt-4 flex flex-wrap gap-2"><button onClick={() => editBook(book)} className="rounded border px-3 py-2 text-sm">Edit</button><button onClick={() => adjustStock(book, "increase")} className="rounded border px-3 py-2 text-sm text-emerald-700">Add stock</button><button onClick={() => adjustStock(book, "decrease")} className="rounded border px-3 py-2 text-sm text-amber-700">Reduce stock</button><button onClick={() => deleteBook(book)} className="rounded border px-3 py-2 text-sm text-red-700">Remove</button></div>}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
