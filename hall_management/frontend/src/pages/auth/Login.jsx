import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { AuthAPI } from "../../api/api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data } = await AuthAPI.login({ username, password });
      login(data);
      navigate(data.role === "warden" ? "/warden/students" : "/profile");
    } catch (err) {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page max-w-md mx-auto">
      <form onSubmit={onSubmit} className="card space-y-4">
        <h2 className="text-xl font-semibold">Log in</h2>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <div>
          <label className="block text-sm mb-1">Student Id / Username</label>
          <input className="form-input w-full" value={username} onChange={(e) => setUsername(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm mb-1">Password</label>
          <input type="password" className="form-input w-full" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button className="btn w-full" disabled={loading}>{loading ? "Signing in..." : "Log in"}</button>
        <div className="text-sm text-center">
          <Link to="/forgot-password" className="link">Forgot password?</Link> · <Link to="/register" className="link">Create account</Link>
        </div>
      </form>
    </div>
  );
}
