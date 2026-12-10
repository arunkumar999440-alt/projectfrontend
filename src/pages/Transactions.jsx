import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Transactions() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [type, setType] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      api.get(user?.role === "admin" ? "/purchases" : "/purchases/my"),
      api.get(user?.role === "admin" ? "/borrows" : "/borrows/my")
    ]).then(([purchases, borrows]) => {
      const purchaseRows = (purchases.data.purchases || []).map((item) => ({ ...item, transactionType: "Purchase", date: item.transactionDate, quantity: item.quantity }));
      const borrowRows = (borrows.data.borrows || []).map((item) => ({ ...item, transactionType: "Borrow", date: item.borrowDate, quantity: item.borrowedQuantity }));
      setRows([...purchaseRows, ...borrowRows].sort((a, b) => new Date(b.date) - new Date(a.date)));
    }).catch((err) => setError(err.response?.data?.message || "Unable to load transactions"))
      .finally(() => setLoading(false));
  }, [user]);

  const filtered = rows.filter((row) => {
    if (type !== "all" && row.transactionType !== type) return false;
    const haystack = `${row.member?.name || ""} ${row.book?.title || ""}`.toLowerCase();
    return haystack.includes(search.toLowerCase());
  });

  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-6 py-8">
      <h1 className="text-3xl font-bold">Transaction History</h1>
      <div className="mt-6 flex flex-wrap gap-3">
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search member or book" className="rounded-lg border p-3"/>
        <select value={type} onChange={(event) => setType(event.target.value)} className="rounded-lg border p-3"><option value="all">All types</option><option value="Purchase">Purchase</option><option value="Borrow">Borrow</option></select>
      </div>
      {loading ? <p className="mt-8 text-slate-500">Loading transactions...</p> : error ? <p className="mt-8 rounded-lg bg-red-50 p-4 text-red-700">{error}</p> : (
        <div className="mt-6 overflow-x-auto rounded-xl border bg-white">
          <table className="w-full text-left text-sm"><thead className="border-b bg-slate-50"><tr><th className="p-3">Transaction</th><th className="p-3">Member</th><th className="p-3">Book</th><th className="p-3">Quantity</th><th className="p-3">Date</th><th className="p-3">Status / Amount</th></tr></thead>
            <tbody>{filtered.map((row) => <tr key={row._id} className="border-b last:border-0"><td className="p-3 font-semibold">{row.transactionType}</td><td className="p-3">{row.member?.name || "-"}</td><td className="p-3">{row.book?.title || "-"}</td><td className="p-3">{row.quantity}</td><td className="p-3">{new Date(row.date).toLocaleString()}</td><td className="p-3">{row.transactionType === "Purchase" ? `$${Number(row.totalAmount || 0).toFixed(2)}` : row.status}</td></tr>)}</tbody>
          </table>
          {filtered.length === 0 && <p className="p-8 text-center text-slate-500">No transactions found.</p>}
        </div>
      )}
    </main>
  );
}
