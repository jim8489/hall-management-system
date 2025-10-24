import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { to: "/", label: "Home", icon: "fas fa-home" },
    { to: "/about", label: "About", icon: "fas fa-info-circle" },
    { to: "/gallery", label: "Gallery", icon: "fas fa-images" },
    { to: "/notices", label: "Notices", icon: "fas fa-bullhorn" },
    { to: "/provost", label: "Provost", icon: "fas fa-user-tie" },
    { to: "/employees", label: "Employees", icon: "fas fa-users" },
  ];

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors"
        >
          <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">M</div>
          <span>Mukhtar-elahi Hall</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 font-medium flex items-center gap-1"
                  : "text-gray-700 hover:text-blue-600 flex items-center gap-1 transition-colors"
              }
            >
              <i className={`${link.icon} text-sm`}></i> {link.label}
            </NavLink>
          ))}

          {!user && (
            <>
              <NavLink
                to="/login"
                className="text-gray-700 hover:text-blue-600 flex items-center gap-1 transition-colors"
              >
                <i className="fas fa-sign-in-alt mr-1"></i> Login
              </NavLink>
              <NavLink
                to="/register"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Create account
              </NavLink>
            </>
          )}

          {user && (
            <div className="flex items-center gap-4">
              {user.role === "student" && (
                <>
                  <NavLink
                    to="/profile"
                    className="text-gray-700 hover:text-blue-600 transition-colors text-sm"
                  >
                    <i className="fas fa-user-circle mr-1"></i> My Profile
                  </NavLink>
                  <NavLink
                    to="/bills"
                    className="text-gray-700 hover:text-blue-600 transition-colors text-sm"
                  >
                    <i className="fas fa-receipt mr-1"></i> Bills
                  </NavLink>
                  <NavLink
                    to="/complaints"
                    className="text-gray-700 hover:text-blue-600 transition-colors text-sm"
                  >
                    <i className="fas fa-exclamation-circle mr-1"></i> Complaints
                  </NavLink>
                </>
              )}

              {user.role === "admin" && (
                <>
                  <NavLink
                    to="/admin/students"
                    className="text-gray-700 hover:text-blue-600 transition-colors text-sm"
                  >
                    <i className="fas fa-user-graduate mr-1"></i> Students
                  </NavLink>
                  <NavLink
                    to="/admin/transactions"
                    className="text-gray-700 hover:text-blue-600 transition-colors text-sm"
                  >
                    <i className="fas fa-exchange-alt mr-1"></i> Transactions
                  </NavLink>
                  <NavLink
                    to="/admin/supplies"
                    className="text-gray-700 hover:text-blue-600 transition-colors text-sm"
                  >
                    <i className="fas fa-box-open mr-1"></i> Supplies
                  </NavLink>
                  <NavLink
                    to="/admin/complaints"
                    className="text-gray-700 hover:text-blue-600 transition-colors text-sm"
                  >
                    <i className="fas fa-exclamation-triangle mr-1"></i> Complaints
                  </NavLink>
                </>
              )}

              <button
                onClick={handleLogout}
                className="text-gray-600 hover:text-red-600 transition-colors text-sm flex items-center gap-1"
              >
                <i className="fas fa-sign-out-alt"></i> Logout
              </button>
            </div>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-600"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"} text-xl`}></i>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg px-4 py-3 flex flex-col gap-2 z-40">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={closeMenu}
              className="text-gray-700 hover:text-blue-600 flex items-center gap-2"
            >
              <i className={`${link.icon} mr-1`}></i> {link.label}
            </NavLink>
          ))}

          {!user && (
            <>
              <NavLink to="/login" onClick={closeMenu} className="text-gray-700 hover:text-blue-600 flex items-center gap-2">
                <i className="fas fa-sign-in-alt mr-1"></i> Login
              </NavLink>
              <NavLink to="/register" onClick={closeMenu} className="text-gray-700 hover:text-blue-600">
                Create account
              </NavLink>
            </>
          )}

          {user && (
            <>
              {user.role === "student" && (
                <>
                  <NavLink to="/profile" onClick={closeMenu} className="text-gray-700 hover:text-blue-600 flex items-center gap-2">
                    <i className="fas fa-user-circle mr-1"></i> My Profile
                  </NavLink>
                  <NavLink to="/bills" onClick={closeMenu} className="text-gray-700 hover:text-blue-600 flex items-center gap-2">
                    <i className="fas fa-receipt mr-1"></i> Bills
                  </NavLink>
                  <NavLink to="/complaints" onClick={closeMenu} className="text-gray-700 hover:text-blue-600 flex items-center gap-2">
                    <i className="fas fa-exclamation-circle mr-1"></i> Complaints
                  </NavLink>
                </>
              )}
              {user.role === "admin" && (
                <>
                  <NavLink to="/admin/students" onClick={closeMenu} className="text-gray-700 hover:text-blue-600 flex items-center gap-2">
                    <i className="fas fa-user-graduate mr-1"></i> Students
                  </NavLink>
                  <NavLink to="/admin/transactions" onClick={closeMenu} className="text-gray-700 hover:text-blue-600 flex items-center gap-2">
                    <i className="fas fa-exchange-alt mr-1"></i> Transactions
                  </NavLink>
                  <NavLink to="/admin/supplies" onClick={closeMenu} className="text-gray-700 hover:text-blue-600 flex items-center gap-2">
                    <i className="fas fa-box-open mr-1"></i> Supplies
                  </NavLink>
                  <NavLink to="/admin/complaints" onClick={closeMenu} className="text-gray-700 hover:text-blue-600 flex items-center gap-2">
                    <i className="fas fa-exclamation-triangle mr-1"></i> Complaints
                  </NavLink>
                </>
              )}
              <button onClick={handleLogout} className="text-gray-600 hover:text-red-600 transition-colors text-sm flex items-center gap-2">
                <i className="fas fa-sign-out-alt"></i> Logout
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
