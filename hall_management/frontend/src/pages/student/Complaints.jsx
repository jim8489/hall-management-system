import { useEffect, useState } from "react";
import { StudentAPI } from "../../api/api";

export default function Complaints() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [readId, setReadId] = useState(null); 

  // Load complaints on mount
  useEffect(() => {
    StudentAPI.complaints()
      .then(res => {
        setList(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error loading complaints:", err);
        setError("Failed to load complaints");
        setLoading(false);
      });
  }, []);

  // Submit new complaint
  const submit = async (e) => {
    e.preventDefault();
    try {
      await StudentAPI.createComplaint({ subject, message });
      const res = await StudentAPI.complaints();
      setList(res.data);
      setSubject("");
      setMessage("");
    } catch (err) {
      console.error("Error submitting complaint:", err);
      setError("Failed to submit complaint");
    }
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="page grid gap-6 md:grid-cols-2">
      {/* Complaint form */}
      <form onSubmit={submit} className="card space-y-4">
        <h2 className="text-xl font-semibold">Submit Complaint</h2>
        <div>
          <label className="block text-sm mb-1">Subject</label>
          <input
            className="form-input w-full"
            value={subject}
            onChange={e => setSubject(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Message</label>
          <textarea
            rows="5"
            className="form-textarea w-full"
            value={message}
            onChange={e => setMessage(e.target.value)}
          />
        </div>
        <button className="btn">Submit</button>
      </form>

      {/* Complaints list */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">My Complaints</h2>
        {list.length === 0 ? (
          <p className="text-sm text-gray-500">No complaints yet.</p>
        ) : (
          <ul className="space-y-3">
            {list.map(c => (
              <li
                key={c.id}
                className="flex flex-col p-3 rounded-lg bg-slate-50"
              >
                <div className="flex justify-between items-start">
                  <div className="font-medium">{c.subject}</div>
                  <span
                    className={`px-2 py-1 text-xs rounded ${
                      c.status === "RESOLVED"
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {c.status}
                  </span>
                </div>

                {/* Read Button */}
                <button
                  className="text-blue-600 text-sm mt-2 hover:underline"
                  onClick={() =>
                    setReadId(readId === c.id ? null : c.id)
                  }
                >
                  {readId === c.id ? "Hide Details" : "Read"}
                </button>

                {/* Show full message if clicked */}
                {readId === c.id && (
                  <div className="mt-2 text-sm text-slate-700 whitespace-pre-wrap">
                    {c.message}
                    {c.resolved_at && (
                      <div className="text-xs text-green-600 mt-1">
                        Resolved at: {new Date(c.resolved_at).toLocaleString()}
                      </div>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
