import { Routes, Route } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

// Public Pages
import Home from "./pages/public/Home.jsx";
import About from "./pages/public/About.jsx";
import Gallery from "./pages/public/Gallery.jsx";
import NoticeBoardPage from "./pages/public/NoticeBoardPage.jsx";
import ProvostInfo from "./pages/public/ProvostInfo.jsx";
import EmployeesInfo from "./pages/public/EmployeesInfo.jsx";

// Auth
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import ForgotPassword from "./pages/auth/ForgotPassword.jsx";

// Student Pages
import Profile from "./pages/student/Profile.jsx";
import Bills from "./pages/student/Bills.jsx";
import PaymentHistory from "./pages/student/PaymentHistory.jsx";
import Complaints from "./pages/student/Complaints.jsx";

// Warden Pages
import StudentList from "./pages/admin/StudentList.jsx";
import ApproveAccounts from "./pages/admin/ApproveAccounts.jsx";
import WardenPayments from "./pages/admin/WardenPayments.jsx";
import Supplies from "./pages/admin/Supplies.jsx";
import ComplaintsAdmin from "./pages/admin/ComplaintsAdmin.jsx";
import NoticeManager from "./pages/admin/NoticeManager.jsx";
import Sidebar from "./components/Sidebar.jsx";

export default function App() {
  const { user } = useAuth();

  // If warden, wrap content with sidebar
  if (user && user.role === "warden") {
    return (
      <div className="flex min-h-screen">
        <Sidebar /> {/* Warden sidebar */}
        <div className="flex-1 flex flex-col bg-slate-50">
          <div className="flex-1 p-4">
            <Routes>
              <Route path="/warden/students" element={<ProtectedRoute role="warden"><StudentList /></ProtectedRoute>} />
              <Route path="/warden/approve" element={<ProtectedRoute role="warden"><ApproveAccounts /></ProtectedRoute>} />
              <Route path="/warden/transactions" element={<ProtectedRoute role="warden"><WardenPayments/></ProtectedRoute>} />              <Route path="/warden/supplies" element={<ProtectedRoute role="warden"><Supplies /></ProtectedRoute>} />
              <Route path="/warden/complaints" element={<ProtectedRoute role="warden"><ComplaintsAdmin /></ProtectedRoute>} />
              <Route path="/warden/notices" element={<ProtectedRoute role="warden"><NoticeManager /></ProtectedRoute>} />
              <Route path="*" element={<ProtectedRoute role="warden"><StudentList /></ProtectedRoute>} />
            </Routes>
          </div>
        </div>
      </div>
    );
  }

  // Default: public/student layout
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar user={user} />
      <div className="flex-1 p-4">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/notices" element={<NoticeBoardPage />} />
          <Route path="/provost" element={<ProvostInfo />} />
          <Route path="/employees" element={<EmployeesInfo />} />

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Student */}
          <Route path="/profile" element={<ProtectedRoute role="student"><Profile /></ProtectedRoute>} />
          <Route path="/bills" element={<ProtectedRoute role="student"><Bills /></ProtectedRoute>} />
          <Route path="/payments" element={<ProtectedRoute role="student"><PaymentHistory /></ProtectedRoute>} />
          <Route path="/complaints" element={<ProtectedRoute role="student"><Complaints /></ProtectedRoute>} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
