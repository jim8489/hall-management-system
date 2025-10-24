// Sidebar.jsx - Enhanced design
import { NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Sidebar() {
  const { logout } = useAuth();

  const links = [
    { to: "/warden/students", label: "Students", icon: "user-graduate" },
    { to: "/warden/transactions", label: "Transactions", icon: "exchange-alt" },
    { to: "/warden/supplies", label: "Supplies", icon: "box-open" },
    { to: "/warden/complaints", label: "Complaints", icon: "exclamation-triangle" },
    { to: "/warden/notices", label: "Notices", icon: "bullhorn" },
  ];

  return (
    <div className="w-64 min-h-screen bg-gradient-to-b from-blue-800 to-blue-900 text-white flex flex-col p-5">
      <div className="text-xl font-bold mb-8 flex items-center gap-2 pt-4">
        <i className="fas fa-user-shield text-blue-300"></i> Warden Dashboard
      </div>
      
      <nav className="flex-1 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive 
                ? "bg-blue-700 text-white shadow-inner" 
                : "text-blue-100 hover:bg-blue-700/50"}`
            }
          >
            <i className={`fas fa-${link.icon} w-5 text-center`}></i>
            {link.label}
          </NavLink>
        ))}
      </nav>
      
      <div className="mt-auto pt-4 border-t border-blue-700/30">
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
        >
          <i className="fas fa-sign-out-alt"></i> Logout
        </button>
      </div>
    </div>
  );
}