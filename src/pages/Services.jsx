import { Link } from "react-router-dom";
import { 
  FaTruck, FaBuilding, FaBox, FaTools, 
  FaTv, FaWarehouse, FaRoad, FaHandsHelping, FaIndustry 
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaTruck size={40} />,
      title: "House Moving & Relocation",
      desc: "Safe and efficient moving of household items from one home to another across Kenya."
    },
    {
      icon: <FaBuilding size={40} />,
      title: "Office Relocation",
      desc: "Professional office and commercial space relocation with minimal business disruption."
    },
    {
      icon: <FaBox size={40} />,
      title: "Packing & Unpacking",
      desc: "Expert packing services using high-quality materials to protect your valuables."
    },
    {
      icon: <FaTools size={40} />,
      title: "Furniture Assembly",
      desc: "Professional assembly and disassembly of all types of furniture."
    },
    {
      icon: <FaTv size={40} />,
      title: "TV Mounting",
      desc: "Secure wall mounting of televisions and display screens."
    },
    {
      icon: <FaWarehouse size={40} />,
      title: "Storage Solutions",
      desc: "Secure short-term and long-term storage facilities for your belongings."
    },
    {
      icon: <FaRoad size={40} />,
      title: "Long Distance Moving",
      desc: "Reliable inter-county and long-distance relocation services."
    },
    {
      icon: <FaHandsHelping size={40} />,
      title: "Loading & Offloading",
      desc: "Fast and careful loading and offloading of goods and household items."
    },
    {
      icon: <FaIndustry size={40} />,
      title: "Commercial Relocation",
      desc: "Specialized moving services for businesses, shops, and institutions."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
            Professional moving solutions tailored for your needs across Kenya
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-md hover:shadow-xl p-8 transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">
                {service.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Move with Confidence?
          </h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto">
            Get a free, no-obligation quote today. We make moving simple and stress-free.
          </p>
          <Link
            to="/quote"
            className="inline-block bg-white text-green-600 hover:bg-gray-100 px-12 py-4 rounded-2xl text-xl font-semibold transition-all"
          >
            Get Your Free Quote Now
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Services;