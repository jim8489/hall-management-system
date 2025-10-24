import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthAPI } from "../../api/api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    student_id: "",
    session: "",
    department: "",
    email: "",
    password: "",
    room_number: "",
    mobile: "",
    photo: null,
  });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await AuthAPI.register(form);
      alert("Registration submitted. Wait for approval.");
      navigate("/login");
    } catch (err) {
      console.error("Register failed:", err);
      alert(err.response?.data?.detail || "Registration failed");
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) setForm({ ...form, [name]: files[0] });
    else setForm({ ...form, [name]: value });
  };

  return (
    <div className="page max-w-2xl mx-auto">
      <form onSubmit={submit} className="card grid grid-cols-1 sm:grid-cols-2 gap-4 p-6">
        <h2 className="text-xl font-semibold col-span-full">Create Account (Student)</h2>

        {["name","student_id","session","department","email","room_number","mobile"].map((k) => (
          <div key={k}>
            <label className="block text-sm mb-1 capitalize">{k.replace("_"," ")}</label>
            <input name={k} className="form-input w-full" value={form[k]} onChange={handleChange} required />
          </div>
        ))}

        <div className="col-span-full">
          <label className="block text-sm mb-1">Password</label>
          <input type="password" name="password" className="form-input w-full" value={form.password} onChange={handleChange} required />
        </div>

        <div className="col-span-full">
          <label className="block text-sm mb-1">Photo</label>
          <input type="file" name="photo" accept="image/*" onChange={handleChange} />
        </div>

        <button className="btn col-span-full bg-blue-600 text-white">Submit</button>

        <div className="text-sm col-span-full">
          Already have an account? <Link className="link text-blue-600" to="/login">Login</Link>
        </div>
      </form>
    </div>
  );
}
