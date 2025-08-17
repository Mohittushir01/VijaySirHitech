import React from "react";

const OurExpertise = () => {
  const expertise = [
    {
      title: "Computer & Laptop Repair",
      desc: "Expert diagnosis and repair for desktops and laptops. Hardware replacements, virus removal, and system optimization.",
      icon: "🖥️",
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8", // tech repair image
    },
    {
      title: "Networking & WiFi Setup",
      desc: "Professional LAN/WiFi installation, network troubleshooting, and secure connectivity for homes and offices.",
      icon: "📡",
      img: "https://images.unsplash.com/photo-1516044734145-07ca8eef8731?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // network cables
    },
    {
      title: "CCTV & Surveillance Systems",
      desc: "Installation, configuration, and maintenance of CCTV cameras and security systems for homes and businesses.",
      icon: "📷",
      img: "https://images.unsplash.com/photo-1549109926-58f039549485?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // cctv
    },
    {
      title: "Mobile & Tablet Repair",
      desc: "Screen replacements, battery issues, software troubleshooting, and full mobile repair services.",
      icon: "📱",
      img: "https://images.unsplash.com/photo-1746005514011-ea00280f3b6e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // mobile repair
    },
    {
      title: "Printer Repair & Cartridge Refilling",
      desc: "Repair of printers and copiers, cartridge refilling, and maintenance for uninterrupted workflow.",
      icon: "🖨️",
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475", // printer
    },
    {
      title: "Data Recovery Services",
      desc: "Recover lost or corrupted data from hard drives, SSDs, USB drives, and memory cards quickly and securely.",
      icon: "💾",
      img: "https://images.unsplash.com/photo-1704265586128-7fc54dcc774f?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // data recovery
    },
    {
      title: "Annual Maintenance Contracts (AMC)",
      desc: "Customized IT maintenance plans to ensure continuous support, regular servicing, and system uptime.",
      icon: "📋",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c", // team support
    },
  ];

  return (
    <section id="expertise" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-6 text-gray-800">
          Our Expertise
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          We offer a comprehensive range of IT solutions tailored for your business and home needs.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {expertise.map((item, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl overflow-hidden shadow-lg group transform hover:scale-105 transition duration-500"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${item.img})` }}
              ></div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition duration-500"></div>

              {/* Content */}
              <div className="relative p-8 text-white flex flex-col h-full justify-between">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-sm opacity-90 mb-4">{item.desc}</p>
                <button className="self-start mt-auto px-4 py-2 bg-yellow-400 text-black font-semibold rounded-lg shadow-md hover:bg-yellow-500 transition">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurExpertise;
