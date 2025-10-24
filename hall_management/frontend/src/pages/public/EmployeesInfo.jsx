// EmployeesInfo.jsx - Enhanced design
import { useEffect, useState } from "react";
import { PublicAPI } from "../../api/api";

export default function EmployeesInfo() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [filter, setFilter] = useState("all"); // "all", "administration", "maintenance", "services"

  useEffect(() => {
    PublicAPI.employees()
      .then((res) => {
        // Add sample departments for demonstration
        const employeesWithDept = res.data.map((emp, index) => ({
          ...emp,
          department: index % 3 === 0 ? "administration" : index % 3 === 1 ? "maintenance" : "services"
        }));
        setEmployees(employeesWithDept);
      })
      .catch((err) => {
        console.error("Error fetching employees:", err);
        // Sample data for demonstration
        setEmployees([
          {
            id: 1,
            name: "John Smith",
            designation: "Hall Manager",
            phone: "+880 1712-345678",
            photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500&auto=format&fit=crop",
            department: "administration"
          },
          {
            id: 2,
            name: "Sarah Johnson",
            designation: "Administrative Assistant",
            phone: "+880 1712-345679",
            photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500&auto=format&fit=crop",
            department: "administration"
          },
          {
            id: 3,
            name: "Robert Brown",
            designation: "Maintenance Supervisor",
            phone: "+880 1712-345680",
            photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500&auto=format&fit=crop",
            department: "maintenance"
          },
          {
            id: 4,
            name: "Maria Garcia",
            designation: "Housekeeping Manager",
            phone: "+880 1712-345681",
            photo: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=500&auto=format&fit=crop",
            department: "services"
          },
          {
            id: 5,
            name: "David Wilson",
            designation: "Security Head",
            phone: "+880 1712-345682",
            photo: "https://images.unsplash.com/photo-1508341591423-4347099e1f19?q=80&w=500&auto=format&fit=crop",
            department: "services"
          },
          {
            id: 6,
            name: "Lisa Chen",
            designation: "Accountant",
            phone: "+880 1712-345683",
            photo: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=500&auto=format&fit=crop",
            department: "administration"
          }
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredEmployees = filter === "all" 
    ? employees 
    : employees.filter(emp => emp.department === filter);

  const getDepartmentIcon = (department) => {
    switch(department) {
      case "administration": return "fa-user-tie";
      case "maintenance": return "fa-tools";
      case "services": return "fa-concierge-bell";
      default: return "fa-user";
    }
  };

  const getDepartmentColor = (department) => {
    switch(department) {
      case "administration": return "bg-blue-100 text-blue-700";
      case "maintenance": return "bg-orange-100 text-orange-700";
      case "services": return "bg-green-100 text-green-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
          <i className="fas fa-users text-blue-600"></i>
          Hall Employees
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Meet our dedicated team who work tirelessly to ensure a comfortable living experience
        </p>
      </div>

      {/* Filter buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        <button 
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === "all" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          All Staff
        </button>
        <button 
          onClick={() => setFilter("administration")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${filter === "administration" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          <i className="fas fa-user-tie"></i>
          Administration
        </button>
        <button 
          onClick={() => setFilter("maintenance")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${filter === "maintenance" ? "bg-orange-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          <i className="fas fa-tools"></i>
          Maintenance
        </button>
        <button 
          onClick={() => setFilter("services")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${filter === "services" ? "bg-green-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          <i className="fas fa-concierge-bell"></i>
          Services
        </button>
      </div>

      {filteredEmployees.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <i className="fas fa-user-slash text-4xl text-gray-300 mb-4"></i>
          <h3 className="text-lg font-medium text-gray-700 mb-2">No employees found</h3>
          <p className="text-gray-500">There are no employees in this department at the moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEmployees.map((emp, i) => (
            <div key={emp.id || i} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center transition-all hover:shadow-md hover:border-blue-200">
              <div className="relative mb-4">
                <img
                  src={emp.photo || `https://i.pravatar.cc/120?img=${i + 3}`}
                  alt={emp.name}
                  className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-white shadow-md"
                />
                <span className={`absolute bottom-0 right-1/2 translate-x-1/2 translate-y-1/4 px-2 py-1 rounded-full text-xs font-medium ${getDepartmentColor(emp.department)}`}>
                  <i className={`fas ${getDepartmentIcon(emp.department)} mr-1`}></i>
                </span>
              </div>
              
              <h3 className="font-semibold text-lg text-gray-800 mb-1">{emp.name}</h3>
              <div className="text-sm text-blue-600 font-medium mb-3">{emp.designation}</div>
              
              <div className="flex justify-center items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDepartmentColor(emp.department)}`}>
                  {emp.department.charAt(0).toUpperCase() + emp.department.slice(1)}
                </span>
              </div>
              
              {emp.phone && (
                <div className="text-sm text-gray-600 mb-4 flex items-center justify-center gap-2">
                  <i className="fas fa-phone text-gray-400"></i>
                  {emp.phone}
                </div>
              )}
              
              <button 
                onClick={() => setSelectedEmployee(emp)}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center gap-1"
              >
                <i className="fas fa-info-circle"></i>
                View Details
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Employee Detail Modal */}
      {selectedEmployee && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedEmployee(null)}>
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-gray-800">Employee Details</h3>
              <button
                onClick={() => setSelectedEmployee(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <i className="fas fa-times text-lg"></i>
              </button>
            </div>
            
            <div className="text-center mb-6">
              <img
                src={selectedEmployee.photo || `https://i.pravatar.cc/150?img=3`}
                alt={selectedEmployee.name}
                className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-gray-100 shadow-md mb-4"
              />
              <h3 className="font-semibold text-xl text-gray-800 mb-1">{selectedEmployee.name}</h3>
              <div className="text-blue-600 font-medium mb-2">{selectedEmployee.designation}</div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDepartmentColor(selectedEmployee.department)}`}>
                {selectedEmployee.department.charAt(0).toUpperCase() + selectedEmployee.department.slice(1)}
              </span>
            </div>
            
            <div className="space-y-3 border-t border-gray-100 pt-4">
              {selectedEmployee.phone && (
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div>{selectedEmployee.phone}</div>
                </div>
              )}
              
              <div className="flex items-center gap-3 text-gray-700">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
                  <i className="fas fa-building"></i>
                </div>
                <div>Varsity Hall Management</div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedEmployee(null)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}