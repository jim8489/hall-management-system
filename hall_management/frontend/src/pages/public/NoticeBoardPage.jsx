// NoticeBoardPage.jsx - Enhanced design
import React, { useEffect, useState } from "react";
import { PublicAPI } from "../../api/api";
import { motion, AnimatePresence } from "framer-motion";

export default function NoticeBoardPage() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [filter, setFilter] = useState("all"); // "all", "important", "general", "event"

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const res = await PublicAPI.notices();
        console.log("Notice API data:", res.data);
        // Add sample categories for demonstration
        const noticesWithCategories = res.data.map((notice, index) => ({
          ...notice,
          category: index % 3 === 0 ? "important" : index % 3 === 1 ? "event" : "general"
        }));
        setNotices(noticesWithCategories);
      } catch (err) {
        console.error("Failed to load notices:", err);
        // Sample data for demonstration
        setNotices([
          {
            id: 1,
            title: "Important: Hall Closure Notice",
            content: "The hall will be closed for maintenance from 15th to 17th of this month. All residents must vacate during this period.",
            created_at: new Date().toISOString(),
            category: "important"
          },
          {
            id: 2,
            title: "Annual Cultural Festival",
            content: "Join us for the annual cultural festival on 25th of this month. There will be food, music, and various competitions.",
            created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            category: "event"
          },
          {
            id: 3,
            title: "New WiFi Password",
            content: "The WiFi password has been updated. Please collect the new password from the hall office.",
            created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            category: "general"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchNotices();
  }, []);

  const filteredNotices = filter === "all" 
    ? notices 
    : notices.filter(notice => notice.category === filter);

  const getCategoryIcon = (category) => {
    switch(category) {
      case "important": return "fa-exclamation-circle";
      case "event": return "fa-calendar-alt";
      default: return "fa-info-circle";
    }
  };

  const getCategoryColor = (category) => {
    switch(category) {
      case "important": return "bg-red-100 text-red-700 border-red-200";
      case "event": return "bg-blue-100 text-blue-700 border-blue-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-3">
          <i className="fas fa-bullhorn text-blue-600"></i>
          Notice Board
        </h1>
        <p className="text-gray-600">Stay updated with the latest announcements and events</p>
      </div>

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-3 mb-8">
        <button 
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === "all" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          All Notices
        </button>
        <button 
          onClick={() => setFilter("important")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${filter === "important" ? "bg-red-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          <i className="fas fa-exclamation-circle"></i>
          Important
        </button>
        <button 
          onClick={() => setFilter("event")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${filter === "event" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          <i className="fas fa-calendar-alt"></i>
          Events
        </button>
        <button 
          onClick={() => setFilter("general")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${filter === "general" ? "bg-gray-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
        >
          <i className="fas fa-info-circle"></i>
          General
        </button>
      </div>

      {filteredNotices.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <i className="fas fa-inbox text-4xl text-gray-300 mb-4"></i>
          <h3 className="text-lg font-medium text-gray-700 mb-2">No notices found</h3>
          <p className="text-gray-500">There are no notices in this category at the moment.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          <AnimatePresence>
            {filteredNotices.map((notice) => (
              <motion.div
                key={notice.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                layout
              >
                <div
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 cursor-pointer hover:shadow-md transition-all hover:border-blue-200"
                  onClick={() => setSelectedNotice(notice)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(notice.category)}`}>
                        <i className={`fas ${getCategoryIcon(notice.category)} mr-1`}></i>
                        {notice.category.charAt(0).toUpperCase() + notice.category.slice(1)}
                      </span>
                      <span className="text-sm text-gray-500">
                        <i className="far fa-clock mr-1"></i>
                        {new Date(notice.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <button className="text-gray-400 hover:text-blue-600">
                      <i className="fas fa-external-link-alt"></i>
                    </button>
                  </div>
                  
                  <h2 className="text-xl font-semibold text-gray-800 mb-3">{notice.title}</h2>
                  <p className="text-gray-600 line-clamp-2 mb-4">
                    {notice.content || notice.body || "No content available"}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      Posted by Hall Administration
                    </div>
                    {notice.file && (
                      <div className="flex items-center gap-2 text-blue-600 text-sm">
                        <i className="fas fa-paperclip"></i>
                        Attachment available
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Modal for notice details */}
      <AnimatePresence>
        {selectedNotice && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(selectedNotice.category)}`}>
                    <i className={`fas ${getCategoryIcon(selectedNotice.category)} mr-1`}></i>
                    {selectedNotice.category.charAt(0).toUpperCase() + selectedNotice.category.slice(1)}
                  </span>
                  <button
                    onClick={() => setSelectedNotice(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <i className="fas fa-times text-lg"></i>
                  </button>
                </div>
                
                <h2 className="text-2xl font-bold text-gray-800 mb-4">{selectedNotice.title}</h2>
                
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                  <span>
                    <i className="far fa-clock mr-1"></i>
                    {new Date(selectedNotice.created_at).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                  <span>•</span>
                  <span>Posted by Hall Administration</span>
                </div>
              </div>
              
              <div className="p-6 overflow-y-auto max-h-[50vh]">
                <div className="prose prose-lg text-gray-700 whitespace-pre-line">
                  {selectedNotice.content || selectedNotice.body || "No content available"}
                </div>
                
                {selectedNotice.file && (
                  <div className="mt-8 pt-6 border-t border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Attachments</h3>
                    <a
                      href={selectedNotice.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200 transition-colors"
                    >
                      <i className="fas fa-file-download"></i>
                      Download Attachment
                    </a>
                  </div>
                )}
              </div>
              
              <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-end">
                <button
                  onClick={() => setSelectedNotice(null)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}