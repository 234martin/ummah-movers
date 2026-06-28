function Quote() {
  return (
    <section className="max-w-4xl mx-auto py-20 px-6">
      
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Get Your Free Moving Quote
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Tell us about your move and we’ll provide a transparent, no-obligation quote within 24 hours. 
          Our experienced team is ready to make your relocation smooth and stress-free.
        </p>
      </div>

      <div className="bg-white shadow-xl rounded-3xl p-10 md:p-12 border border-gray-100">
        <form className="space-y-8">
          
          {/* Personal Information */}
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-900">Personal Information</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="John Smith"
                  className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              required
            />
          </div>

          {/* Moving Details */}
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-900">Moving Details</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Moving From <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Current Address or City"
                  className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Moving To <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Destination Address or City"
                  className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preferred Moving Date
              </label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>
          </div>

          {/* Additional Information */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tell us more about your move
            </label>
            <textarea
              rows="6"
              placeholder="e.g. Number of bedrooms, heavy furniture, fragile items, packing services needed, storage requirements, etc."
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-y"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <button 
              type="submit"
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg px-12 py-5 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 mx-auto"
            >
              Get Free Quote Now
              <span>→</span>
            </button>
            <p className="text-center text-sm text-gray-500 mt-6">
              We respect your privacy. You will receive a response within 24 hours.
            </p>
          </div>
        </form>
      </div>

    </section>
  );
}

export default Quote;