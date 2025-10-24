// ProvostInfo.jsx - Enhanced design
import { useEffect, useState } from "react";
import { PublicAPI } from "../../api/api";
import { motion } from "framer-motion";

export default function Provost() {
  const [provosts, setProvosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProvost, setSelectedProvost] = useState(null);

  useEffect(() => {
    PublicAPI.provost()
      .then((res) => {
        setProvosts(Array.isArray(res.data) ? res.data : [res.data]);
      })
      .catch((err) => {
        console.error("Error fetching provost:", err);
        // Sample data for demonstration
        setProvosts([
          {
            id: 1,
            name: "Dr. Ahmed Rahman",
            designation: "Hall Provost",
            phone: "+880 1712-345678",
            email: "ahmed.rahman@university.edu",
            bio: "Professor of Computer Science with 15 years of experience. Dedicated to creating a supportive environment for students.",
            photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=500&auto=format&fit=crop",
            office: "Room 101, Admin Building",
            office_hours: "Mon-Wed-Fri: 10:00 AM - 12:00 PM"
          },
          {
            id: 2,
            name: "Dr. Fatima Khan",
            designation: "Deputy Provost",
            phone: "+880 1712-345679",
            email: "fatima.khan@university.edu",
            bio: "Associate Professor of Mathematics. Focused on student welfare and academic excellence.",
            photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=500&auto=format&fit=crop",
            office: "Room 102, Admin Building",
            office_hours: "Tue-Thu: 2:00 PM - 4:00 PM"
          },
          {
            id: 3,
            name: "Dr. Rajesh Sharma",
            designation: "Assistant Provost",
            phone: "+880 1712-345680",
            email: "rajesh.sharma@university.edu",
            bio: "Senior Lecturer in Physics. Committed to maintaining hall discipline and student development.",
            photo: "https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=500&auto=format&fit=crop",
            office: "Room 103, Admin Building",
            office_hours: "Mon-Fri: 3:00 PM - 5:00 PM"
          }
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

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
          <i className="fas fa-user-tie text-blue-600"></i>
          Hall Provost & Administration
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Meet our dedicated leadership team committed to providing a supportive and enriching living environment
        </p>
      </div>

      {provosts.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <i className="fas fa-user-slash text-4xl text-gray-300 mb-4"></i>
          <h3 className="text-lg font-medium text-gray-700 mb-2">No provost information available</h3>
          <p className="text-gray-500">Provost information will be updated soon.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {provosts.map((p, i) => (
            <motion.div
              key={p.id || i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all hover:shadow-md hover:border-blue-200 group"
            >
              <div className="relative">
                <img
                  src={p.photo || `https://i.pravatar.cc/300?u=provost${i}`}
                  alt={p.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <button 
                    onClick={() => setSelectedProvost(p)}
                    className="px-4 py-2 bg-white text-blue-600 rounded-lg font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    View Details
                  </button>
                </div>
              </div>
              
              <div className="p-6 text-center">
                <h3 className="font-semibold text-xl text-gray-800 mb-1">{p.name}</h3>
                <div className="text-blue-600 font-medium mb-3">{p.designation}</div>
                
                {p.phone && (
                  <div className="text-sm text-gray-600 mb-2 flex items-center justify-center gap-2">
                    <i className="fas fa-phone text-gray-400"></i>
                    {p.phone}
                  </div>
                )}
                
                <button 
                  onClick={() => setSelectedProvost(p)}
                  className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center gap-1 mx-auto"
                >
                  <i className="fas fa-info-circle"></i>
                  More Information
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Provost Detail Modal */}
      {selectedProvost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedProvost(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedProvost.photo || `https://i.pravatar.cc/400?u=provost`}
                alt={selectedProvost.name}
                className="w-full h-64 object-cover"
              />
              <button
                onClick={() => setSelectedProvost(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800 shadow-md"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="p-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-1">{selectedProvost.name}</h2>
                <div className="text-blue-600 font-medium text-lg">{selectedProvost.designation}</div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {selectedProvost.phone && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <i className="fas fa-phone"></i>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Phone</div>
                        <div className="font-medium">{selectedProvost.phone}</div>
                      </div>
                    </div>
                  </div>
                )}
                
                {selectedProvost.email && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <i className="fas fa-envelope"></i>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Email</div>
                        <div className="font-medium">{selectedProvost.email}</div>
                      </div>
                    </div>
                  </div>
                )}
                
                {selectedProvost.office && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <i className="fas fa-door-open"></i>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Office</div>
                        <div className="font-medium">{selectedProvost.office}</div>
                      </div>
                    </div>
                  </div>
                )}
                
                {selectedProvost.office_hours && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <i className="fas fa-clock"></i>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Office Hours</div>
                        <div className="font-medium">{selectedProvost.office_hours}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {selectedProvost.bio && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <i className="fas fa-user-circle text-blue-600"></i>
                    About
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{selectedProvost.bio}</p>
                </div>
              )}
              
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  onClick={() => setSelectedProvost(null)}
                  className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
                {selectedProvost.email && (
                  <a
                    href={`mailto:${selectedProvost.email}`}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                  >
                    <i className="fas fa-envelope"></i>
                    Send Email
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}