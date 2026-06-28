import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-4">
            <img
              src="https://www.flickr.com/photo_download.gne?size=w&id=55362381650&secret=bb1e885c44" 
              alt="Ummah Movers"
              className="h-16 w-auto"
            />
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-blue-700">
                
              </h1>
              <p className="text-sm text-gray-600 -mt-1"></p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 text-lg">
            <Link to="/" className="hover:text-blue-600 transition-colors font-medium">Home</Link>
            <Link to="/about" className="hover:text-blue-600 transition-colors font-medium">About</Link>
            <Link to="/services" className="hover:text-blue-600 transition-colors font-medium">Services</Link>
            <Link to="/gallery" className="hover:text-blue-600 transition-colors font-medium">Gallery</Link>
            <Link to="/quote" className="hover:text-blue-600 transition-colors font-medium">Get Quote</Link>
            <Link to="/contact" className="hover:text-blue-600 transition-colors font-medium">Contact</Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-3xl text-blue-700 focus:outline-none"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t py-6">
            <div className="flex flex-col gap-6 text-center text-lg">
              <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-blue-600">Home</Link>
              <Link to="/about" onClick={() => setIsOpen(false)} className="hover:text-blue-600">About</Link>
              <Link to="/services" onClick={() => setIsOpen(false)} className="hover:text-blue-600">Services</Link>
              <Link to="/gallery" onClick={() => setIsOpen(false)} className="hover:text-blue-600">Gallery</Link>
              <Link to="/quote" onClick={() => setIsOpen(false)} className="hover:text-blue-600">Get Quote</Link>
              <Link to="/contact" onClick={() => setIsOpen(false)} className="hover:text-blue-600">Contact</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;