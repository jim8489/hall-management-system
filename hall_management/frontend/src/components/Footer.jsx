// Footer.jsx - More modern design
export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <i className="fas fa-envelope text-blue-500"></i> Contact
          </div>
          <div className="text-sm text-gray-600 mb-1">info@varsityhall.com</div>
          <div className="text-sm text-gray-600">+880 1XXX-XXXXXX</div>
        </div>
        <div>
          <div className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <i className="fas fa-map-marker-alt text-blue-500"></i> Address
          </div>
          <div className="text-sm text-gray-600">1234 University Ave, City</div>
        </div>
        <div>
          <div className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <i className="fas fa-share-alt text-blue-500"></i> Connect With Us
          </div>
          <div className="flex gap-4">
            <a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">
              <i className="fab fa-facebook-f text-lg"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-400 transition-colors">
              <i className="fab fa-twitter text-lg"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-700 transition-colors">
              <i className="fab fa-linkedin-in text-lg"></i>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-100 pt-6 pb-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Varsity Hall Management System. All rights reserved.
      </div>
    </footer>
  );
}