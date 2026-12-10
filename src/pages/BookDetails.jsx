import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [dueDate, setDueDate] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    api.get(`/books/${id}`)
      .then((response) => setBook(response.data.book))
      .catch((err) => setError(err.response?.data?.message || "Unable to load book"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="mx-auto max-w-5xl p-8"><div className="h-96 animate-pulse rounded-xl bg-slate-100" /></div>;
  if (error) return <div className="mx-auto max-w-5xl p-8"><p className="rounded-lg bg-red-50 p-4 text-red-700">{error}</p></div>;
  if (!book) return null;
  const totalStock = book.totalStock ?? book.copies ?? 0;
  const available = book.availableQuantity ?? book.availableCopies ?? 0;
  const borrowOrBuy = async (action) => {
    if (!user) return setError("Please login to continue");
    setError("");
    setMessage("");
    try {
      if (!window.confirm(`Confirm ${action} of ${quantity} copy/copies?`)) return;
      const response = action === "purchase"
        ? await api.post("/purchases", { bookId: book._id, quantity })
        : await api.post("/borrows", { bookId: book._id, quantity, expectedReturnDate: dueDate || undefined });
      setMessage(response.data.message);
      const refreshed = await api.get(`/books/${id}`);
      setBook(refreshed.data.book);
    } catch (err) {
      setError(err.response?.data?.message || `Unable to ${action}`);
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <Link to="/books" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700"><ArrowLeft size={16}/> Back to books</Link>
      <div className="grid overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm md:grid-cols-[320px_1fr]">
        {book.image ? (
          <img src={book.image} alt={book.title} className="h-full min-h-96 w-full object-contain bg-slate-50 p-6" />
        ) : (
          <div className="flex min-h-96 items-center justify-center bg-blue-50 text-7xl">📚</div>
        )}
        <div className="p-8">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">{book.category}</span>
          <h1 className="mt-4 text-3xl font-bold text-slate-900">{book.title}</h1>
          <p className="mt-2 text-lg text-slate-500">by {book.author}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-slate-100 py-5">
            <div><dt className="text-sm text-slate-500">ISBN</dt><dd className="mt-1 font-semibold">{book.isbn}</dd></div>
            <div><dt className="text-sm text-slate-500">Availability</dt><dd className="mt-1 font-semibold text-emerald-700">{book.availableCopies} of {book.copies} copies</dd></div>
          </dl>
          <h2 className="mt-6 font-bold text-slate-900">Description</h2>
          <p className="mt-2 leading-7 text-slate-600">{book.description || "No description has been added."}</p>
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
            <div><dt className="text-slate-500">Total stock</dt><dd className="font-semibold">{totalStock}</dd></div>
            <div><dt className="text-slate-500">Price</dt><dd className="font-semibold">${Number(book.price || 0).toFixed(2)}</dd></div>
          </dl>
          {user && (
            <div className="mt-6 rounded-xl bg-slate-50 p-4">
              <div className="flex flex-wrap items-end gap-3">
                <label className="text-sm font-semibold">Quantity
                  <input type="number" min="1" max={available} value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} className="mt-1 block w-24 rounded-lg border p-2" />
                </label>
                <label className="text-sm font-semibold">Due date
                  <input type="datetime-local" value={dueDate} onChange={(event) => setDueDate(event.target.value)} className="mt-1 block rounded-lg border p-2" />
                </label>
              </div>
              <div className="mt-4 flex gap-3">
                <button type="button" disabled={available < 1} onClick={() => borrowOrBuy("purchase")} className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white disabled:opacity-40">Purchase (${((book.price || 0) * quantity).toFixed(2)})</button>
                <button type="button" disabled={available < 1} onClick={() => borrowOrBuy("borrow")} className="rounded-lg border border-blue-700 px-4 py-2 font-semibold text-blue-700 disabled:opacity-40">Borrow</button>
              </div>
              {available < 1 && <p className="mt-3 text-sm font-semibold text-red-700">Out of Stock</p>}
              {message && <p className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
              {error && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
