function Gallery() {
  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Our Work in Action
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          See how we help families and businesses move with care, precision, and professionalism. 
          Every move is handled with the attention your belongings deserve.
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Image 1 */}
        <div className="group">
          <div className="overflow-hidden rounded-2xl shadow-lg mb-4">
            <img
              src="https://images.pexels.com/photos/7464643/pexels-photo-7464643.jpeg"
              alt="Professional movers carefully loading household items into a truck"
              className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <h3 className="font-semibold text-lg text-gray-900 mb-1">Careful Loading & Transport</h3>
          <p className="text-gray-600 text-sm">
            Our trained team ensures every item is securely loaded and protected during transit.
          </p>
        </div>

        {/* Image 2 */}
        <div className="group">
          <div className="overflow-hidden rounded-2xl shadow-lg mb-4">
            <img
              src="https://images.pexels.com/photos/7464232/pexels-photo-7464232.jpeg"
              alt="Movers carrying boxes with care during a residential move"
              className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <h3 className="font-semibold text-lg text-gray-900 mb-1">Expert Packing Services</h3>
          <p className="text-gray-600 text-sm">
            From fragile items to heavy furniture, we pack and handle everything with expertise.
          </p>
        </div>

        {/* Image 3 */}
        <div className="group">
          <div className="overflow-hidden rounded-2xl shadow-lg mb-4">
            <img
              src="https://images.pexels.com/photos/20706507/pexels-photo-20706507.jpeg"
              alt="Moving truck ready for a professional relocation service"
              className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <h3 className="font-semibold text-lg text-gray-900 mb-1">Reliable Fleet & Team</h3>
          <p className="text-gray-600 text-sm">
            Modern vehicles and experienced professionals delivering stress-free moves every time.
          </p>
        </div>

      </div>

      {/* Optional Call to Action */}
      <div className="text-center mt-16">
        <p className="text-gray-600 mb-6">
          Ready for a smooth and reliable move?
        </p>
        <a
          href="#contact"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition-colors"
        >
          Get Your Free Quote Today
        </a>
      </div>
    </section>
  );
}

export default Gallery;