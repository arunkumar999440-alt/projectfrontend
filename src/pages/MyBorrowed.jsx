import { useEffect, useState } from "react";
import api from "../services/api";

export default function MyBorrowed() {
  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = () => {
    setLoading(true);
    api.get("/borrows/my").then((response) => setBorrows(response.data.borrows || []))
      .catch((err) => setError(err.response?.data?.message || "Unable to load borrowed books"))
      .finally(() => setLoading(false));
  };
  useEffect(() => {
    const timer = window.setTimeout(load, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const returnCopies = async (borrow) => {
    const pending = borrow.borrowedQuantity - borrow.returnedQuantity;
    const quantity = Number(window.prompt(`Return how many copies? (${pending} pending)`, String(pending)));
    if (!quantity || quantity < 1 || quantity > pending) return;
    if (!window.confirm("Confirm return?")) return;
    try {
      const response = await api.post("/returns", { borrowId: borrow._id, quantity });
      setMessage(response.data.message); setError("");
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to return book");
    }
  };

  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-6 py-8">
      <h1 className="text-3xl font-bold">My Borrowed Books</h1>
      {message && <p className="mt-6 rounded-lg bg-emerald-50 p-3 text-emerald-700">{message}</p>}
      {error && <p className="mt-6 rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}
      {loading ? <p className="mt-8 text-slate-500">Loading borrowed books...</p> : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {borrows.map((borrow) => {
            const pending = borrow.borrowedQuantity - borrow.returnedQuantity;
            const overdue = borrow.status === "Overdue";
            return <article key={borrow._id} className="rounded-xl border bg-white p-5"><h2 className="text-lg font-bold">{borrow.book?.title}</h2><p className="mt-2 text-sm text-slate-500">Borrowed: {new Date(borrow.borrowDate).toLocaleString()}</p><p className="mt-1 text-sm text-slate-500">Due: {new Date(borrow.expectedReturnDate).toLocaleString()}</p><p className="mt-2">Borrowed {borrow.borrowedQuantity}, returned {borrow.returnedQuantity}, pending {pending}</p><p className={`mt-2 font-semibold ${overdue ? "text-red-700" : "text-blue-700"}`}>{borrow.status}{borrow.overdueDays ? ` - ${borrow.overdueDays} day(s) overdue` : ""}</p>{pending > 0 && <button onClick={() => returnCopies(borrow)} className="mt-4 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white">Return copies</button>}</article>;
          })}
          {borrows.length === 0 && <p className="col-span-full rounded-xl border border-dashed p-10 text-center text-slate-500">No borrowing records.</p>}
        </div>
      )}
    </main>
  );
}
