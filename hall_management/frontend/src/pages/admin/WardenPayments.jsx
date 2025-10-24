// src/pages/warden/WardenTransactions.jsx
import { useEffect, useState } from "react";
import { PaymentAPI } from "../../api/api";

export default function WardenTransactions() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    PaymentAPI.wardenTransactions()
      .then(res => setRows(res.data || []))
      .catch(err => console.error("Failed to load transactions", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="page">
      <h2 className="text-2xl font-semibold mb-4">Transactions</h2>
      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-left text-slate-600">
            <tr>
              <th className="py-2">Date</th>
              <th>Student</th>
              <th>Student ID</th>
              <th>Room</th>
              <th>Bill</th>
              <th>Amount</th>
              <th>Gateway</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id} className="border-t">
                <td className="py-3">{new Date(r.created_at).toLocaleString()}</td>
                <td>{r.student_name || r.student_username}</td>
                <td>{r.student_student_id || "-"}</td>
                <td>{r.student_room || "-"}</td>
                <td>{r.bill ? r.bill : "-"}</td>
                <td>৳ {r.amount}</td>
                <td>{r.gateway}</td>
                <td>
                  <span className={`px-2 py-1 rounded ${r.status === "success" ? "bg-green-100 text-green-700" : r.status === "pending" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"}`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan="8" className="p-4 text-slate-500">No transactions yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
