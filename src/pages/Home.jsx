import { FaWhatsapp, FaTruck, FaShieldAlt, FaUsers, FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="h-screen bg-cover bg-center relative flex items-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600518464441-9154a4dea21b')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-white">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Moving Made Simple.<br />
              <span className="text-green-400">Kuhama Ni Sisi</span>
            </h1>

            <p className="text-xl md:text-2xl mb-10 text-gray-200">
              Kenya's most trusted moving company. Professional relocation, 
              safe handling, and affordable prices.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/quote"
                className="bg-green-600 hover:bg-green-700 px-10 py-4 rounded-xl text-lg font-semibold transition-all duration-300"
              >
                Get Free Quote
              </Link>
              <a
                href="https://wa.me/254757015484"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-black hover:bg-gray-100 px-8 py-4 rounded-xl text-lg font-semibold flex items-center gap-3 transition-all duration-300"
              >
                <FaWhatsapp className="text-2xl" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 hidden md:block">
          <div className="flex flex-col items-center text-white/70">
            <span className="text-sm mb-2">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-center justify-center">
              <div className="w-1 h-3 bg-white/70 rounded-full animate-bounce"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Ummah Movers?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We handle your move with care, professionalism, and integrity
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FaUsers size={32} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Expert Crew</h3>
              <p className="text-gray-600">Trained and experienced movers who treat your belongings like their own.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FaShieldAlt size={32} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Fully Insured</h3>
              <p className="text-gray-600">Your items are protected with comprehensive insurance coverage.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FaTruck size={32} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Modern Fleet</h3>
              <p className="text-gray-600">Well-maintained trucks equipped for safe and efficient transportation.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FaClock size={32} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">On Time Delivery</h3>
              <p className="text-gray-600">Punctual service with real-time updates throughout your move.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/254757015484"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl text-4xl z-50 transition-all hover:scale-110"
      >
        <FaWhatsapp />
      </a>
    </>
  );
}

export default Home;