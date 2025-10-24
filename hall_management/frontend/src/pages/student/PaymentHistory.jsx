import { useState, useEffect } from "react";
import { StudentAPI } from "../../api/api";

export default function PaymentHistory() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const res = await StudentAPI.payments();
      setPayments(res.data);
    } catch (err) {
      console.error("Failed to fetch payments", err);
    } finally {
      setLoading(false);
    }
  };

  const downloadInvoice = (txnId) => {
    // Redirect to backend invoice PDF
    window.open(`http://localhost:8000/api/payments/ssl/success/${txnId}/`, "_blank");
  };

  if (loading) return <div>Loading payments...</div>;
  if (payments.length === 0) return <div>No payments found.</div>;

  return (
    <div className="page">
      <h2 className="text-2xl font-semibold mb-4">Payment History</h2>
      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-left text-slate-600">
            <tr>
              <th className="py-2">Bill Month</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
              <th>Invoice</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id} className="border-t">
                <td>{new Date(p.bill?.month).toLocaleString("default", { month: "short", year: "numeric" })}</td>
                <td>৳ {p.amount}</td>
                <td>{p.method}</td>
                <td>
                  <span className={`px-2 py-1 rounded ${p.status === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {p.status || "Pending"}
                  </span>
                </td>
                <td>
                  {p.status === "success" && (
                    <button className="btn bg-blue-500 text-white px-3 py-1 rounded" onClick={() => downloadInvoice(p.transaction_id)}>
                      Download
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
