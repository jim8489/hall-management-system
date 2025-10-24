// About.jsx - Enhanced design
export default function About(){
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <i className="fas fa-info-circle text-blue-500"></i> About Varsity Hall
        </h2>
        <div className="prose prose-lg text-gray-600 leading-relaxed">
          <p className="mb-4">
            Varsity Hall provides comfortable and secure residence for students with a focus on safety,
            inclusivity, and academic support. Our mission is to create a home away from home where
            students can thrive both academically and personally.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 my-8">
            <div className="flex items-start gap-3">
              <div className="bg-blue-500 text-blue-600 p-3 rounded-full">
                <i className="fas fa-wifi text-lg"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">High-Speed Internet</h3>
                <p className="text-sm text-gray-600">Reliable Wi-Fi throughout the hall</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="bg-green-500 text-green-600 p-3 rounded-full">
                <i className="fas fa-utensils text-lg"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Dining Facilities</h3>
                <p className="text-sm text-gray-600">Nutritious meals served daily</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="bg-purple-500 text-purple-600 p-3 rounded-full">
                <i className="fas fa-book-open text-lg"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Study Rooms</h3>
                <p className="text-sm text-gray-600">Quiet spaces for academic work</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="bg-red-500 text-red-600 p-3 rounded-full">
                <i className="fas fa-shield-alt text-lg"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">24/7 Security</h3>
                <p className="text-sm text-gray-600">Round-the-clock safety measures</p>
              </div>
            </div>
          </div>
          
          <p>
            We believe in fostering a vibrant community where students from diverse backgrounds can
            connect, collaborate, and grow together. Our dedicated staff and management team work
            tirelessly to ensure all residents have a positive and productive living experience.
          </p>
        </div>
      </div>
    </div>
  );
}