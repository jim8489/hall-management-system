import { useState, useEffect } from "react";
import { WardenAPI } from "../../api/api";

export default function NoticeManager() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [file, setFile] = useState(null);
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all notices
  const fetchNotices = async () => {
    try {
      const res = await WardenAPI.notices();
      setNotices(res.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to load notices");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  // Handle new notice submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) return setError("Title is required");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("body", body);
    if (file) formData.append("file", file);

    try {
      await WardenAPI.addNotice(formData);
      setTitle("");
      setBody("");
      setFile(null);
      fetchNotices(); // refresh list
    } catch (err) {
      setError("Failed to add notice");
      console.error(err);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this notice?")) return;
    try {
      await WardenAPI.deleteNotice(id);
      setNotices(notices.filter((n) => n.id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      setError("Failed to delete notice");
    }
  };

  if (loading) return <div className="p-4">Loading notices...</div>;
  if (error) return <div className="p-4 text-red-600">{error}</div>;

  return (
    <div className="page grid md:grid-cols-2 gap-6">
      {/* Add Notice Form */}
      <form onSubmit={handleSubmit} className="card space-y-4">
        <h2 className="text-xl font-semibold">Add Notice</h2>
        <div>
          <label className="block text-sm mb-1">Title</label>
          <input
            type="text"
            className="form-input w-full"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Body</label>
          <textarea
            rows="4"
            className="form-textarea w-full"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm mb-1">File (optional)</label>
          <input type="file" className="form-input w-full" onChange={(e) => setFile(e.target.files[0])} />
        </div>
        <button className="btn w-full">Add Notice</button>
      </form>

      {/* List of Notices */}
      <div className="card space-y-4">
        <h2 className="text-xl font-semibold mb-4">Existing Notices</h2>
        {notices.length === 0 ? (
          <p className="text-sm text-gray-500">No notices yet.</p>
        ) : (
          <ul className="space-y-3">
            {notices.map((n) => (
              <li key={n.id} className="p-3 bg-slate-50 rounded-lg flex justify-between items-start">
                <div>
                  <div className="font-medium">{n.title}</div>
                  <div className="text-sm text-slate-600">{n.body}</div>
                  {n.file && (
                    <a
                      href={n.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline text-sm"
                    >
                      View File
                    </a>
                  )}
                </div>
                <button className="btn btn-red btn-sm" onClick={() => handleDelete(n.id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
