import { useEffect, useState } from "react";
import { StudentAPI } from "../../api/api";

export default function Bills() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      const res = await StudentAPI.bills();
      setBills(res.data);
    } catch (err) {
      console.error("Failed to fetch bills", err);
    } finally {
      setLoading(false);
    }
  };

  const handlePay = async (billId) => {
    try {
      const res = await StudentAPI.payBill(billId, "ssl"); // gateway
      const { gateway_url } = res.data;
      if (gateway_url) {
        window.location.href = gateway_url; // redirect to SSLCommerz
      }
    } catch (err) {
      console.error("Payment initiation failed", err);
      alert("Failed to start payment. Check console.");
    }
  };

  if (loading) return <div>Loading bills...</div>;
  if (bills.length === 0) return <div>No bills found</div>;

  return (
    <div className="page">
      <h2 className="text-2xl font-semibold mb-4">Bills</h2>
      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-left text-slate-600">
            <tr>
              <th>Month</th>
              <th>Amount</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {bills.map((b) => (
              <tr key={b.id} className="border-t">
                <td>{new Date(b.month).toLocaleString("default", { month: "short", year: "numeric" })}</td>
                <td>৳ {b.amount}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded ${
                      b.status === "Paid" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {b.status}
                  </span>
                </td>
                <td className="text-right">
                  {b.status === "Unpaid" && (
                    <button className="btn bg-blue-500 text-white px-3 py-1 rounded" onClick={() => handlePay(b.id)}>
                      Pay now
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
