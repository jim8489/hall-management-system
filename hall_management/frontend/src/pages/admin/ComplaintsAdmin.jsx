import { useEffect, useState } from "react";
import { WardenAPI } from "../../api/api";

export default function ComplaintsAdmin() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all complaints for warden
  const fetchComplaints = async () => {
    try {
      const res = await WardenAPI.complaints();
      setComplaints(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error loading complaints:", err);
      setError("Failed to load complaints");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  // Mark complaint as resolved
  const resolveComplaint = async (id) => {
    try {
      await WardenAPI.resolveComplaint(id);
      // Refresh list after resolving
      fetchComplaints();
    } catch (err) {
      console.error("Error resolving complaint:", err);
      setError("Failed to resolve complaint");
    }
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="page">
      <h2 className="text-2xl font-semibold mb-4">All Complaints</h2>
      {complaints.length === 0 ? (
        <p className="text-sm text-gray-500">No complaints found.</p>
      ) : (
        <div className="card divide-y">
          {complaints.map((c) => (
            <div
              key={c.id}
              className="py-3 px-4 flex flex-col md:flex-row justify-between items-start md:items-center"
            >
              <div className="flex-1">
                <div className="font-medium">{c.subject}</div>
                <div className="text-xs text-slate-500">Student ID: {c.student_id}</div>
                <div className="text-sm text-slate-700 mt-1 whitespace-pre-wrap">{c.message}</div>
                {c.resolved_at && (
                  <div className="text-xs text-green-600 mt-1">
                    Resolved at: {new Date(c.resolved_at).toLocaleString()}
                  </div>
                )}
              </div>

              <div className="mt-2 md:mt-0 md:ml-4 flex gap-2">
                <span
                  className={`px-2 py-1 text-xs rounded ${
                    c.status === "RESOLVED"
                      ? "bg-green-100 text-green-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {c.status}
                </span>
                {c.status === "OPEN" && (
                  <button
                    className="btn btn-sm bg-blue-600 text-white hover:bg-blue-700"
                    onClick={() => resolveComplaint(c.id)}
                  >
                    Mark Resolved
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
