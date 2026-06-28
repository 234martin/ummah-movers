function Contact() {
  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Hero Header */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-gray-900 mb-6 tracking-tight">
            Let's Move Together
          </h1>
          <p className="text-2xl text-gray-600 max-w-2xl mx-auto">
            Get a free, no-obligation quote in under 24 hours. 
            Our expert team is ready to handle your move with care and professionalism.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          
          {/* Contact Form - Left Side */}
          <div className="lg:col-span-3 bg-white rounded-3xl shadow-xl p-10 md:p-14">
            <h2 className="text-3xl font-semibold mb-8 text-gray-900">Request Your Quote</h2>
            
            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                  <input type="text" placeholder="John Smith" required
                    className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                  <input type="tel" placeholder="+1 (555) 123-4567" required
                    className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <input type="email" placeholder="your@email.com" required
                  className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Moving From *</label>
                  <input type="text" placeholder="Current City / Address" required
                    className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Moving To *</label>
                  <input type="text" placeholder="Destination City / Address" required
                    className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Moving Date</label>
                <input type="date" 
                  className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tell Us About Your Move</label>
                <textarea rows="5" placeholder="e.g. 3 bedroom apartment, need packing service, have piano, storage required..."
                  className="w-full px-6 py-4 border border-gray-200 rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all resize-y"></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-xl py-6 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-2xl"
              >
                Get My Free Quote Now
              </button>

              <p className="text-center text-sm text-gray-500 mt-4">
                ✅ Your information is safe with us • Response within 24 hours
              </p>
            </form>
          </div>

          {/* Right Sidebar - Contact Info + Social */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Quick Contact */}
            <div className="bg-white rounded-3xl p-10 shadow-xl">
              <h3 className="font-semibold text-2xl mb-8">Get In Touch Directly</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">📍</div>
                  <div>
                    <p className="font-medium">Visit Our Office</p>
                    <p className="text-gray-600">123 Moving Street, Ummah City, ST 12345</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-3xl">📞</div>
                  <div>
                    <p className="font-medium">Call Us</p>
                    <p className="text-gray-600 text-lg font-semibold">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-3xl">✉️</div>
                  <div>
                    <p className="font-medium">Email Us</p>
                    <p className="text-gray-600">info@ummahmovers.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-3xl p-10 shadow-xl">
              <h3 className="font-semibold text-2xl mb-8">Follow Our Journey</h3>
              <div className="flex flex-wrap gap-6 text-5xl justify-center">
                <a href="https://facebook.com/ummahmovers" target="_blank" rel="noopener noreferrer" className="hover:scale-125 transition-transform text-blue-600"><i className="fab fa-facebook-f"></i></a>
                <a href="https://instagram.com/ummahmovers" target="_blank" rel="noopener noreferrer" className="hover:scale-125 transition-transform text-pink-600"><i className="fab fa-instagram"></i></a>
                <a href="https://linkedin.com/company/ummahmovers" target="_blank" rel="noopener noreferrer" className="hover:scale-125 transition-transform text-blue-700"><i className="fab fa-linkedin-in"></i></a>
                <a href="https://twitter.com/ummahmovers" target="_blank" rel="noopener noreferrer" className="hover:scale-125 transition-transform text-gray-900"><i className="fab fa-x-twitter"></i></a>
                <a href="https://youtube.com/@ummahmovers" target="_blank" rel="noopener noreferrer" className="hover:scale-125 transition-transform text-red-600"><i className="fab fa-youtube"></i></a>
                <a href="https://tiktok.com/@ummahmovers" target="_blank" rel="noopener noreferrer" className="hover:scale-125 transition-transform"><i className="fab fa-tiktok"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;