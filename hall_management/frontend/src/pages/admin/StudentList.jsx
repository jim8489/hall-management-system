import { useEffect, useState } from "react";
import { WardenAPI } from "../../api/api";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [session, setSession] = useState("");
  const [room, setRoom] = useState("");
  const [mobile, setMobile] = useState("");
  const [photo, setPhoto] = useState(null);
  const [password, setPassword] = useState("");

  // Fetch students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await WardenAPI.students();
      setStudents(res.data); 
    } catch (err) {
      console.error("Failed to fetch students", err);
      setError("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add student
  const addStudent = async (e) => {
    e.preventDefault();
    try {
      const res = await WardenAPI.addStudent({
        name,
        student_id: studentId,
        email,
        department,
        session,
        room_number: room,
        password,
        phone: mobile,
        photo,
      });
      setStudents((prev) => [...prev, res.data]);
      setShowAddModal(false);
      setName(""); setStudentId(""); setEmail(""); setDepartment("");
      setSession(""); setRoom(""); setMobile(""); setPhoto(null); setPassword("");
    } catch (err) {
      console.error("Failed to add student", err);
      alert(err.response?.data?.detail || "Failed to add student");
    }
  };

  // Approve student
  const approveStudent = async (userId) => {
    try {
      await WardenAPI.approve(userId);
      setStudents((prev) =>
        prev.map((s) => (s.user === userId || s.user.id === userId ? { ...s, approved: true } : s))
      );
    } catch (err) {
      console.error("Failed to approve", err);
      alert("Failed to approve student");
    }
  };

  // Delete student
  const deleteStudent = async (userId) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await WardenAPI.remove(userId);
      setStudents((prev) => prev.filter((s) => s.user.id !== userId));
    } catch (err) {
      console.error("Failed to delete", err);
      alert("Failed to delete student");
    }
  };

  // Download Excel
  const downloadExcel = () => {
    const token = localStorage.getItem("access");
    fetch("http://localhost:8000/api/warden/students/?export=xlsx", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "students.xlsx";
        a.click();
        window.URL.revokeObjectURL(url);
      })
      .catch((err) => console.error("Download failed:", err));
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Students</h2>
        <div className="space-x-2">
          <button className="btn bg-blue-600 text-white" onClick={() => setShowAddModal(true)}>Add Student</button>
          <button className="btn bg-green-600 text-white" onClick={downloadExcel}>Download Excel</button>
        </div>
      </div>

      {/* Student Table */}
      <div className="overflow-x-auto">
        <table className="table-auto w-full border-collapse border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Student ID</th>
              <th className="border p-2">Department</th>
              <th className="border p-2">Session</th>
              <th className="border p-2">Room</th>
              <th className="border p-2">Approved</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.user.id} className="hover:bg-gray-50">
                <td className="border p-2">{s.name}</td>
                <td className="border p-2">{s.student_id}</td>
                <td className="border p-2">{s.department}</td>
                <td className="border p-2">{s.session}</td>
                <td className="border p-2">{s.room_number}</td>
                <td className="border p-2">{s.approved ? "Yes" : "No"}</td>
                <td className="border p-2 space-x-1">
                  {!s.approved && (
                    <button className="btn bg-green-500 text-white text-xs" onClick={() => approveStudent(s.id)}>Approve</button>
                  )}
                  <button className="btn bg-red-500 text-white text-xs" onClick={() => deleteStudent(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded shadow-md w-96">
            <h3 className="text-lg font-semibold mb-4">Add Student</h3>
            <form onSubmit={addStudent} className="space-y-3">
              <input className="form-input w-full" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
              <input className="form-input w-full" placeholder="Student ID" value={studentId} onChange={e => setStudentId(e.target.value)} required />
              <input className="form-input w-full" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
              <input className="form-input w-full" placeholder="Department" value={department} onChange={e => setDepartment(e.target.value)} required />
              <input className="form-input w-full" placeholder="Session" value={session} onChange={e => setSession(e.target.value)} required />
              <input className="form-input w-full" placeholder="Room" value={room} onChange={e => setRoom(e.target.value)} />
              <input className="form-input w-full" placeholder="Mobile" value={mobile} onChange={e => setMobile(e.target.value)} />
              <input type="file" onChange={e => setPhoto(e.target.files[0])} />
              <input className="form-input w-full" placeholder="Password (optional)" value={password} onChange={e => setPassword(e.target.value)} />
              <div className="flex justify-end space-x-2 mt-3">
                <button type="button" className="btn bg-gray-400" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn bg-blue-600 text-white">Add</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
