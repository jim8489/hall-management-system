// Home.jsx - Enhanced design
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-800 to-purple-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/30 z-0"></div>
        <img
          src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1600&auto=format&fit=crop"
          alt="University Hall"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Welcome to <span className="text-blue-500">Mukhtar-elahi Hall</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Experience comfortable accommodation, efficient management, and a vibrant 
              student community designed for academic success and personal growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/notices" 
                className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center justify-center gap-2"
              >
                <i className="fas fa-bullhorn"></i>
                View Notices
              </Link>
              <Link 
                to="/gallery" 
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                <i className="fas fa-images"></i>
                Explore Gallery
              </Link>
            </div>
          </div>
        </div>
        
        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden z-10">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 text-white fill-current">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V56.44Z"></path>
          </svg>
        </div>
      </div>

      {/* Quick Links Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Hall Facilities & Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover everything our hall has to offer to make your university experience comfortable and productive
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Link 
            to="/notices" 
            className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-blue-100 hover:-translate-y-2"
          >
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 text-2xl mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <i className="fas fa-bullhorn"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
              Notices & Announcements
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Stay updated with the latest news, events, and important announcements from the hall administration.
            </p>
            <div className="mt-6 text-blue-600 font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
              Explore notices
              <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </div>
          </Link>

          <Link 
            to="/provost" 
            className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-purple-100 hover:-translate-y-2"
          >
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 text-2xl mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <i className="fas fa-user-tie"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors">
              Provost & Leadership
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Meet our dedicated provost and wardens who work tirelessly to ensure a great living experience.
            </p>
            <div className="mt-6 text-purple-600 font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
              Meet the team
              <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </div>
          </Link>

          <Link 
            to="/employees" 
            className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-green-100 hover:-translate-y-2"
          >
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 text-2xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
              <i className="fas fa-users"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-green-600 transition-colors">
              Support Staff
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Get to know our friendly support staff who are always ready to assist you with any needs.
            </p>
            <div className="mt-6 text-green-600 font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
              View staff
              <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}