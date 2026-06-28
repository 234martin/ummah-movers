import { FaTruck, FaUsers, FaHandshake, FaShieldAlt } from "react-icons/fa";

function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About Ummah Movers
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
            Moving Kenya with trust, care, and professionalism since day one
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              Your Trusted Moving Partner
            </h2>
            <div className="space-y-6 text-lg leading-relaxed text-gray-700">
              <p>
                Ummah Movers is a Kenyan-owned moving company committed to 
                delivering stress-free relocation experiences across the country.
              </p>
              <p>
                We specialize in <strong>household moving</strong>, <strong>office relocation</strong>, 
                secure storage solutions, furniture assembly, and installation services.
              </p>
              <p>
                "Kuhama Ni Sisi" is more than just our slogan — it's our promise 
                that we stand with you throughout your entire moving journey.
              </p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a9c" 
              alt="Our Team" 
              className="rounded-2xl w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">Our Core Values</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6 hover:scale-110 transition-transform">
                <FaTruck size={40} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Reliability</h3>
              <p className="text-gray-600">We show up on time and deliver as promised.</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 hover:scale-110 transition-transform">
                <FaShieldAlt size={40} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Safety First</h3>
              <p className="text-gray-600">Your belongings are handled with the utmost care.</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6 hover:scale-110 transition-transform">
                <FaUsers size={40} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Professionalism</h3>
              <p className="text-gray-600">Trained, uniformed, and courteous crew.</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6 hover:scale-110 transition-transform">
                <FaHandshake size={40} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Integrity</h3>
              <p className="text-gray-600">Honest pricing with no hidden charges.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-green-400 font-semibold mb-4">OUR MISSION</h3>
            <p className="text-2xl leading-tight">
              To make every move in Kenya seamless, safe, and stress-free through 
              exceptional service and care.
            </p>
          </div>
          <div>
            <h3 className="text-green-400 font-semibold mb-4">OUR VISION</h3>
            <p className="text-2xl leading-tight">
              To be the most trusted and preferred moving company in East Africa.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;