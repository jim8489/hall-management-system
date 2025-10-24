// Gallery.jsx - Enhanced design
import { useEffect, useState } from "react";
import { PublicAPI } from "../../api/api";
import { motion, AnimatePresence } from "framer-motion";

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("all"); // "all", "rooms", "common", "events"

  useEffect(() => {
    PublicAPI.gallery()
      .then((res) => {
        // Add sample categories for demonstration
        const imagesWithCategories = res.data.map((img, index) => ({
          ...img,
          category: index % 4 === 0 ? "rooms" : index % 4 === 1 ? "common" : index % 4 === 2 ? "events" : "campus"
        }));
        setImages(imagesWithCategories);
      })
      .catch((err) => {
        console.error("Error fetching gallery:", err);
        // Sample data for demonstration
        setImages([
          {
            id: 1,
            image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1000&auto=format&fit=crop",
            title: "Main Hall Building",
            category: "campus"
          },
          {
            id: 2,
            image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1000&auto=format&fit=crop",
            title: "Student Room",
            category: "rooms"
          },
          {
            id: 3,
            image: "https://images.unsplash.com/photo-1493663284031-b7e3aaa4c4b1?q=80&w=1000&auto=format&fit=crop",
            title: "Study Room",
            category: "common"
          },
          {
            id: 4,
            image: "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?q=80&w=1000&auto=format&fit=crop",
            title: "Dining Hall",
            category: "common"
          },
          {
            id: 5,
            image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1000&auto=format&fit=crop",
            title: "Cultural Event",
            category: "events"
          },
          {
            id: 6,
            image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1000&auto=format&fit=crop",
            title: "Sports Facility",
            category: "campus"
          }
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredImages = filter === "all" 
    ? images 
    : images.filter(img => img.category === filter);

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
          <i className="fas fa-images text-blue-600"></i>
          Hall Gallery
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore our facilities, rooms, and events through our photo gallery
        </p>
      </div>

      {/* Filter buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        <button 
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === "all" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          All Photos
        </button>
        <button 
          onClick={() => setFilter("rooms")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${filter === "rooms" ? "bg-green-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          <i className="fas fa-bed"></i>
          Rooms
        </button>
        <button 
          onClick={() => setFilter("common")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${filter === "common" ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          <i className="fas fa-building"></i>
          Common Areas
        </button>
        <button 
          onClick={() => setFilter("events")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${filter === "events" ? "bg-orange-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          <i className="fas fa-calendar-alt"></i>
          Events
        </button>
        <button 
          onClick={() => setFilter("campus")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${filter === "campus" ? "bg-teal-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          <i className="fas fa-school"></i>
          Campus
        </button>
      </div>

      {filteredImages.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <i className="fas fa-camera text-4xl text-gray-300 mb-4"></i>
          <h3 className="text-lg font-medium text-gray-700 mb-2">No images found</h3>
          <p className="text-gray-500">There are no images in this category at the moment.</p>
        </div>
      ) : (
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          layout
        >
          <AnimatePresence>
            {filteredImages.map((img, i) => (
              <motion.div
                key={img.id || i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                layout
                className="group cursor-pointer"
                onClick={() => setSelectedImage(img)}
              >
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-blue-200">
                  <div className="relative overflow-hidden">
                    <img
                      src={img.image}
                      alt={img.title || `Gallery ${i + 1}`}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-1 bg-white bg-opacity-90 rounded-full text-xs text-gray-700">
                        <i className="fas fa-expand mr-1"></i>
                      </span>
                    </div>
                  </div>
                  {img.title && (
                    <div className="p-4">
                      <h3 className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors">{img.title}</h3>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center p-4 z-50" onClick={() => setSelectedImage(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-4xl w-full max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white text-2xl hover:text-blue-300 transition-colors"
              >
                <i className="fas fa-times"></i>
              </button>
              
              <div className="bg-white rounded-lg overflow-hidden">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title || "Gallery Image"}
                  className="w-full max-h-[70vh] object-contain"
                />
                
                {selectedImage.title && (
                  <div className="p-4 bg-white border-t border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-800">{selectedImage.title}</h3>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}