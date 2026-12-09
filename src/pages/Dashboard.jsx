import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const emptyForm = {
  title: "",
  author: "",
  isbn: "",
  category: "",
  description: "",
  image: "",
  copies: 1
};

export default function Dashboard() {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const fetchBooks = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/books", { params: { limit: 100 } });
      setBooks(response.data.books || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const submitBook = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      const payload = { ...form, copies: Number(form.copies) };
      const response = editingId
        ? await api.put(`/books/${editingId}`, payload)
        : await api.post("/books", payload);

      setMessage(response.data.message);
      resetForm();
      await fetchBooks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save book");
    }
  };

  const editBook = (book) => {
    setEditingId(book._id);
    setForm({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category,
      description: book.description || "",
      image: book.image || "",
      copies: book.copies
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteBook = async (book) => {
    if (!window.confirm(`Delete "${book.title}"?`)) return;
    setError("");
    setMessage("");
    try {
      const response = await api.delete(`/books/${book._id}`);
      setMessage(response.data.message);
      await fetchBooks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete book");
    }
  };

  const totalCopies = books.reduce((total, book) => total + (book.copies || 0), 0);
  const availableCopies = books.reduce((total, book) => total + (book.availableCopies || 0), 0);

  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-6 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-blue-700">{user?.role === "admin" ? "Admin workspace" : "Member workspace"}</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Welcome, {user?.name}</h1>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold capitalize text-slate-600">{user?.role}</span>
      </div>

      {message && <p className="mt-6 rounded-lg border border-emerald-100 bg-emerald-50 p-3 text-emerald-700">{message}</p>}
      {error && <p className="mt-6 rounded-lg border border-red-100 bg-red-50 p-3 text-red-700">{error}</p>}

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ["Total titles", books.length, "text-blue-700"],
          ["Total copies", totalCopies, "text-emerald-700"],
          ["Available copies", availableCopies, "text-violet-700"]
        ].map(([label, value, color]) => (
          <div key={label} className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{label}</p>
            <p className={`mt-2 text-3xl font-bold ${color}`}>{loading ? "..." : value}</p>
          </div>
        ))}
      </section>

      {user?.role === "admin" && (
        <section className="mt-10 rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">{editingId ? "Edit book" : "Add a new book"}</h2>
            {editingId && <button type="button" onClick={resetForm} className="text-sm font-semibold text-slate-500">Cancel</button>}
          </div>
          <form onSubmit={submitBook} className="mt-5 grid gap-4 md:grid-cols-2">
            {[
              ["title", "Book title"],
              ["author", "Author"],
              ["isbn", "ISBN"],
              ["category", "Category"],
              ["image", "Cover image URL (optional)"],
              ["copies", "Number of copies"]
            ].map(([name, placeholder]) => (
              <input key={name} name={name} type={name === "copies" ? "number" : "text"} min={name === "copies" ? 1 : undefined} value={form[name]} onChange={handleChange} placeholder={placeholder} aria-label={placeholder} required={name !== "image"} className="rounded-lg border border-slate-200 px-3 py-3" />
            ))}
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Book description" aria-label="Book description" className="min-h-24 rounded-lg border border-slate-200 px-3 py-3 md:col-span-2" />
            <button type="submit" className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 md:col-span-2">{editingId ? "Save changes" : "Add book"}</button>
          </form>
        </section>
      )}

      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-900">{user?.role === "admin" ? "Manage books" : "Library catalog"}</h2>
        {loading ? (
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{[1,2,3].map((item) => <div key={item} className="h-44 animate-pulse rounded-xl bg-slate-100" />)}</div>
        ) : books.length === 0 ? (
          <div className="mt-5 rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
            No books are available yet.
          </div>
        ) : (
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {books.map((book) => (
              <article key={book._id} className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase text-blue-700">{book.category}</p>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{book.title}</h3>
                <p className="text-sm text-slate-500">{book.author}</p>
                <p className="mt-3 text-sm text-slate-600">ISBN: {book.isbn}</p>
                <p className="mt-1 text-sm font-semibold text-emerald-700">{book.availableCopies} available of {book.copies}</p>
                {user?.role === "admin" && (
                  <div className="mt-4 flex gap-2">
                    <button type="button" onClick={() => editBook(book)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold hover:bg-slate-50">Edit</button>
                    <button type="button" onClick={() => deleteBook(book)} className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
