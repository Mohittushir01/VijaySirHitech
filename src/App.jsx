// import React, { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import { ArrowRight, Diamond, Shield, Globe, Mail, Instagram, Youtube, Facebook } from "lucide-react";

// // Color tokens
// const gold = "#D4AF37"; // luxury accent

// function Emblem({ size = 64 }) {
//   // Minimal monogram-style emblem (abstract M in a circle)
//   return (
//     <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Miradeen emblem">
//       <circle cx="50" cy="50" r="47" fill="none" stroke="black" strokeWidth="3" />
//       <path d="M25 70 L40 30 L50 55 L60 30 L75 70" fill="none" stroke="black" strokeWidth="5" strokeLinecap="round" />
//     </svg>
//   );
// }

// function NavBar() {
//   const [elevated, setElevated] = useState(false);
//   useEffect(() => {
//     const onScroll = () => setElevated(window.scrollY > 12);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <div className={`fixed top-0 left-0 right-0 z-50 transition-all ${elevated ? "backdrop-blur bg-white/70 shadow" : "bg-transparent"}`}>
//       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           <Emblem size={36} />
//           <div className="font-serif tracking-[0.3em] text-xl">MIRADEEN</div>
//         </div>
//         <div className="hidden md:flex items-center gap-8 text-sm">
//           <a href="#collection" className="hover:opacity-70">Collection</a>
//           <a href="#craft" className="hover:opacity-70">Craft</a>
//           <a href="#heritage" className="hover:opacity-70">Heritage</a>
//           <a href="#contact" className="hover:opacity-70">Contact</a>
//           <a href="#contact" className="ml-2 inline-flex items-center gap-2 border px-4 py-2 rounded-full" style={{borderColor: gold, color: gold}}>Book Private Viewing</a>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Hero() {
//   return (
//     <section className="relative min-h-[92vh] w-full overflow-hidden flex items-center">
//       {/* Background gradient */}
//       <div className="absolute inset-0" aria-hidden>
//         <div className="absolute inset-0 bg-gradient-to-b from-black via-neutral-900 to-black" />
//         <div className="absolute inset-0 opacity-20" style={{
//           backgroundImage:
//             "radial-gradient(circle at 20% 10%, rgba(255,255,255,0.05) 0, transparent 40%)," +
//             "radial-gradient(circle at 80% 30%, rgba(255,255,255,0.06) 0, transparent 45%)"
//         }} />
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="pt-28">
//           {/* Wordmark */}
//           <div className="text-center">
//             <div className="inline-block">
//               <div className="flex items-center justify-center gap-4">
//                 <Emblem size={64} />
//                 <h1 className="font-serif text-5xl md:text-7xl tracking-[0.35em] text-white">MIRADEEN</h1>
//               </div>
//               <div className="h-[2px] mt-6 w-full" style={{ background: gold }} />
//             </div>

//             <p className="mt-6 text-neutral-300 max-w-2xl mx-auto">
//               Where modern couture meets timeless elegance—designed for discerning wardrobes across Arabia and Europe.
//             </p>

//             <div className="mt-10 flex items-center justify-center gap-4">
//               <a href="#collection" className="rounded-full px-6 py-3 border text-white inline-flex items-center gap-2" style={{ borderColor: gold }}>
//                 View Collection <ArrowRight size={18} />
//               </a>
//               <a href="#contact" className="rounded-full px-6 py-3 bg-white text-black inline-flex items-center gap-2">
//                 Contact Atelier
//               </a>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// function CollectionCard({ title, subtitle }) {
//   return (
//     <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
//       className="group rounded-2xl overflow-hidden shadow-lg border bg-white">
//       <div className="aspect-[4/5] w-full relative">
//         {/* Elegant placeholder: gradient silk feel */}
//         <div className="absolute inset-0" style={{
//           backgroundImage: `linear-gradient(135deg, #111 0%, #222 30%, #111 60%), radial-gradient(1200px 500px at 30% 10%, rgba(255,255,255,0.25), transparent 40%)`,
//           mixBlendMode: "multiply"
//         }} />
//         <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'400\'><defs><linearGradient id=\'g\' x1=\'0\' x2=\'1\'><stop offset=\'0%\' stop-color=\'%23ffffff0d\'/><stop offset=\'100%\' stop-color=\'%2300000000\'/></linearGradient></defs><rect width=\'400\' height=\'400\' fill=\'%23000000\'/><path d=\'M0 100 Q200 150 400 100 V400 H0 Z\' fill=\'url(%23g)\'/></svg>')] opacity-30" />
//       </div>
//       <div className="p-6">
//         <div className="flex items-center justify-between">
//           <div>
//             <h3 className="font-serif text-xl">{title}</h3>
//             <p className="text-sm text-neutral-600 mt-1">{subtitle}</p>
//           </div>
//           <div className="w-3 h-3 rounded-full" style={{ background: gold }} />
//         </div>
//       </div>
//     </motion.div>
//   );
// }

// function Collection() {
//   return (
//     <section id="collection" className="bg-white py-20">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="flex items-end justify-between mb-10">
//           <h2 className="font-serif text-3xl md:text-4xl">Signature Collections</h2>
//           <a href="#contact" className="text-sm underline">Private Appointment</a>
//         </div>
//         <div className="grid md:grid-cols-3 gap-6">
//           <CollectionCard title="Haute Couture" subtitle="Limited pieces, bespoke fit" />
//           <CollectionCard title="Evening Edition" subtitle="Refined silhouettes for gala nights" />
//           <CollectionCard title="Arabia / Europe" subtitle="Cultural nuance, modern luxury" />
//         </div>
//       </div>
//     </section>
//   );
// }

// function Craft() {
//   const items = [
//     { icon: Diamond, title: "Exquisite Materials", text: "Sourced from premier mills for drape and longevity." },
//     { icon: Shield, title: "Enduring Quality", text: "Precision construction for pieces that last." },
//     { icon: Globe, title: "Global Elegance", text: "Design language that resonates in Arabia and Europe." },
//   ];
//   return (
//     <section id="craft" className="bg-neutral-50 py-20">
//       <div className="max-w-7xl mx-auto px-6">
//         <h2 className="font-serif text-3xl md:text-4xl">Craft & Philosophy</h2>
//         <p className="mt-4 max-w-2xl text-neutral-700">
//           Miradeen expresses luxury without excess—clean lines, meticulous finishes, and silhouettes that move with purpose.
//         </p>
//         <div className="grid md:grid-cols-3 gap-6 mt-10">
//           {items.map(({ icon: Icon, title, text }) => (
//             <div key={title} className="rounded-2xl border bg-white p-6 shadow-sm">
//               <Icon className="mb-4" />
//               <h3 className="font-serif text-xl">{title}</h3>
//               <p className="text-neutral-700 mt-2 text-sm">{text}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function Heritage() {
//   return (
//     <section id="heritage" className="bg-white py-20">
//       <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
//         <div>
//           <div className="inline-block mb-3 h-[2px] w-20" style={{ background: gold }} />
//           <h2 className="font-serif text-3xl md:text-4xl">Heritage, Reimagined</h2>
//           <p className="mt-4 text-neutral-700">
//             Our aesthetic bridges calligraphic fluidity admired in the Arab world with the minimalist poise favored across Europe. The result: a distinct house signature—subtle, modern, and unmistakably Miradeen.
//           </p>
//         </div>
//         <div className="rounded-2xl overflow-hidden border shadow-lg">
//           {/* Abstract brand imagery placeholder */}
//           <div className="aspect-video bg-gradient-to-br from-neutral-900 to-black relative">
//             <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 40% 30%, rgba(255,255,255,0.3), transparent 30%)" }} />
//             <div className="absolute bottom-6 right-6 text-white/80 font-serif tracking-[0.25em]">MIRADEEN</div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// function CTA() {
//   return (
//     <section className="relative py-24 overflow-hidden">
//       <div className="absolute inset-0 -z-10" style={{ background: "linear-gradient(180deg, #000 0%, #0a0a0a 100%)" }} />
//       <div className="max-w-4xl mx-auto px-6 text-center text-white">
//         <h2 className="font-serif text-3xl md:text-4xl">By Appointment Only</h2>
//         <p className="mt-4 text-neutral-300">Schedule a private viewing and fitting with our atelier advisors.</p>
//         <a href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 border" style={{ borderColor: gold }}>
//           Request Access <ArrowRight size={18} />
//         </a>
//       </div>
//     </section>
//   );
// }

// function Footer() {
//   return (
//     <footer id="contact" className="bg-white border-t">
//       <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
//         <div>
//           <div className="flex items-center gap-3">
//             <Emblem size={32} />
//             <div className="font-serif tracking-[0.3em] text-xl">MIRADEEN</div>
//           </div>
//           <p className="mt-4 text-neutral-700 text-sm">
//             Style in every thread. Crafted for modern luxury across Arabia and Europe.
//           </p>
//         </div>
//         <div>
//           <h4 className="font-serif">Contact</h4>
//           <div className="mt-3 text-sm text-neutral-700 flex flex-col gap-2">
//             <a className="inline-flex items-center gap-2" href="mailto:atelier@miradeen.com"><Mail size={16} /> atelier@miradeen.com</a>
//             <span>By appointment • Dubai • Paris</span>
//           </div>
//         </div>
//         <div>
//           <h4 className="font-serif">Follow</h4>
//           <div className="flex items-center gap-4 mt-3">
//             <a aria-label="Instagram" href="#"><Instagram /></a>
//             <a aria-label="YouTube" href="#"><Youtube /></a>
//             <a aria-label="Facebook" href="#"><Facebook /></a>
//           </div>
//         </div>
//       </div>
//       <div className="text-center text-xs text-neutral-500 pb-8">© {new Date().getFullYear()} Miradeen House. All rights reserved.</div>
//     </footer>
//   );
// }

// export default function App() {
//   return (
//     <div className="font-sans">
//       <NavBar />
//       <Hero />
//       <Collection />
//       <Craft />
//       <Heritage />
//       <CTA />
//       <Footer />
//       {/* Global styles for luxury look */}
//       <style>{`
//         .font-serif{ font-family: ui-serif, Georgia, "Times New Roman", Times, serif; }
//         .font-sans{ font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, "Apple Color Emoji", "Segoe UI Emoji"; }
//         /* Smooth scrolling */
//         html{ scroll-behavior: smooth; }
//       `}</style>
//     </div>
//   );
// }


// ////////
// import React from "react";
// import { motion } from "framer-motion";

// export default function AboutUs() {
//   return (
//     <section className="relative bg-gradient-to-b from-gray-900 to-gray-800 text-white py-20 px-6 lg:px-20 overflow-hidden">
//       {/* Background glow effects */}
//       <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
//       <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>

//       {/* Intro */}
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         viewport={{ once: true }}
//         className="max-w-6xl mx-auto text-center mb-14 relative z-10"
//       >
//         <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
//           About Us – Turning Ideas into Websites in Minutes
//         </h2>
//         <p className="text-lg text-gray-300 max-w-3xl mx-auto">
//           We built{" "}
//           <span className="font-semibold text-white"> CodeNest</span>{" "}
//           to make website creation fast, easy, and futuristic — no coding
//           required.
//         </p>
//       </motion.div>

//       {/* Our Story */}
//       <motion.div
//         initial={{ opacity: 0, x: -50 }}
//         whileInView={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.8 }}
//         viewport={{ once: true }}
//         className="max-w-6xl mx-auto mb-14 relative z-10"
//       >
//         <h3 className="text-2xl font-semibold text-blue-300 mb-4">
//           Our Story
//         </h3>
//         <p className="text-gray-300 leading-relaxed">
//           We started with a belief:{" "}
//           <em className="text-white">
//             Website building shouldn’t be complicated.
//           </em>{" "}
//           Our platform blends professional-grade features with an intuitive
//           drag-and-drop interface. From React to PHP to HTML, we give you full
//           control and speed to bring your vision to life.
//         </p>
//       </motion.div>

//       {/* What Makes Us Different */}
//       <motion.div
//         initial={{ opacity: 0, x: 50 }}
//         whileInView={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.8 }}
//         viewport={{ once: true }}
//         className="max-w-6xl mx-auto mb-14 relative z-10"
//       >
//         <h3 className="text-2xl font-semibold text-blue-300 mb-6">
//           What Makes Us Different
//         </h3>
//         <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {[
//             "Multiple Technologies – React, PHP, HTML in one platform.",
//             "Drag-and-Drop Simplicity – Design without coding.",
//             "Full Code Ownership – Host anywhere, integrate freely.",
//             "One-Click Hosting – Launch instantly, no setup stress.",
//           ].map((item, index) => (
//             <motion.li
//               key={index}
//               whileHover={{ scale: 1.05 }}
//               className="bg-white/10 backdrop-blur-lg p-5 rounded-xl shadow-lg hover:shadow-blue-500/40 transition"
//             >
//               {item}
//             </motion.li>
//           ))}
//         </ul>
//       </motion.div>

//       {/* Meet the Team */}
//       <div className="max-w-6xl mx-auto mb-14 relative z-10">
//         <h3 className="text-2xl font-semibold text-blue-300 mb-6">
//           Meet the Team
//         </h3>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {[
//             { name: "Mohit", role: "Founder & Visionary" },
//             { name: "Ritik", role: "Lead Developer" },
//             { name: "Suraj", role: "UI/UX Designer" },
//             { name: "Alex Kim", role: "Customer Success Manager" },
//           ].map((member, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ y: -5, scale: 1.05 }}
//               className="text-center p-6 bg-white/10 backdrop-blur-lg rounded-xl shadow-lg hover:shadow-purple-500/40 transition"
//             >
//               <div className="w-24 h-24 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mx-auto mb-4"></div>
//               <h4 className="font-semibold text-lg">{member.name}</h4>
//               <p className="text-gray-300">{member.role}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* Our Clients */}
//       <div className="max-w-6xl mx-auto mb-14 relative z-10">
//         <h3 className="text-2xl font-semibold text-blue-300 mb-6">
//           Our Clients & Success Stories
//         </h3>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {[
//             {
//               title: "Startup Launch in 48 Hours",
//               desc: "A SaaS company built and launched their site in just two days.",
//             },
//             {
//               title: "Small Business Growth",
//               desc: "A bakery increased orders by 300% after creating an online shop with us.",
//             },
//             {
//               title: "Global Agency Efficiency",
//               desc: "A marketing agency builds 5x more sites without extra staff.",
//             },
//           ].map((client, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ y: -5, scale: 1.05 }}
//               className="p-6 bg-white/10 backdrop-blur-lg rounded-xl shadow-lg hover:shadow-blue-500/40 transition"
//             >
//               <h4 className="font-semibold mb-2">{client.title}</h4>
//               <p className="text-gray-300">{client.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* Final CTA */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         viewport={{ once: true }}
//         className="max-w-4xl mx-auto text-center mt-16 relative z-10"
//       >
//         <h3 className="text-3xl font-semibold mb-4 text-gradient">
//           🚀 Your idea deserves to be online.
//         </h3>
//         <p className="text-gray-300 mb-6">
//           Start building your website today and see how fast, easy, and fun it
//           can be.
//         </p>
//         <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-lg shadow-lg hover:shadow-blue-500/40 hover:scale-105 transition">
//           Start Building for Free →
//         </button>
//       </motion.div>
//     </section>
//   );
// }






// import React from "react";

// const services = [
//   { title: "Computer Repair", desc: "Fast and reliable desktop & laptop repair.", icon: "🖥️" },
//   { title: "Networking", desc: "Setup LAN/WiFi networks for home and business.", icon: "📡" },
//   { title: "CCTV Installation", desc: "Professional CCTV camera installation services.", icon: "📷" },
//   { title: "Mobile Services", desc: "Mobile repair and troubleshooting.", icon: "📱" },
// ];

// export default function App() {
//   return (
//     <div className="font-inter bg-gray-100">
//       {/* Header */}
//       <header className="bg-white shadow-md fixed w-full z-50">
//         <div className="container mx-auto flex justify-between items-center p-4">
//           <h1 className="text-2xl font-bold text-gray-800">Hi-Tech Computer</h1>
//           <nav className="space-x-6 hidden md:flex">
//             <a href="#home" className="hover:text-blue-500">Home</a>
//             <a href="#services" className="hover:text-blue-500">Services</a>
//             <a href="#about" className="hover:text-blue-500">About</a>
//             <a href="#contact" className="hover:text-blue-500">Contact</a>
//           </nav>
//           <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Get a Quote</button>
//         </div>
//       </header>

//       {/* Hero Section */}
//       <section className="h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 to-indigo-600 text-white">
//         <div className="text-center px-4">
//           <h2 className="text-4xl md:text-6xl font-bold mb-4">Reliable IT Solutions</h2>
//           <p className="text-xl mb-6">Computer Repairs, Networking, CCTV, and More</p>
//           <div className="space-x-4">
//             <button className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500">Book a Service</button>
//             <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-gray-900">Explore Services</button>
//           </div>
//         </div>
//       </section>

//       {/* Services Section */}
//       <section id="services" className="py-20 container mx-auto px-4">
//         <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
//         <div className="grid md:grid-cols-4 gap-8">
//           {services.map((service, idx) => (
//             <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
//               <div className="text-4xl mb-4">{service.icon}</div>
//               <h4 className="font-bold text-xl mb-2">{service.title}</h4>
//               <p>{service.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }





// import React from "react";
// import testo from './Secondsection.jsx'

// const services = [
//   { title: "Computer Repair", desc: "Fast and reliable desktop & laptop repair.", icon: "🖥️" },
//   { title: "Networking", desc: "Setup LAN/WiFi networks for home and business.", icon: "📡" },
//   { title: "CCTV Installation", desc: "Professional CCTV camera installation services.", icon: "📷" },
//   { title: "Mobile Repair", desc: "Mobile repair and troubleshooting.", icon: "📱" },
// ];

// export default function App() {
//   return (
//     <div className="font-inter bg-gray-100">
//       {/* Header */}
//       <header className="bg-white shadow-md fixed w-full z-50">
//         <div className="container mx-auto flex justify-between items-center p-4">
//           <h1 className="text-2xl font-bold text-gray-800">Hi-Tech Computer</h1>
//           <nav className="space-x-6 hidden md:flex">
//             <a href="#home" className="hover:text-blue-500">Home</a>
//             <a href="#services" className="hover:text-blue-500">Services</a>
//             <a href="#about" className="hover:text-blue-500">About</a>
//             <a href="#contact" className="hover:text-blue-500">Contact</a>
//           </nav>
//           <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Get a Quote</button>
//         </div>
//       </header>

//       {/* Hero Section */}
//       <section className="h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 to-indigo-600 text-white">
//         <div className="text-center px-4">
//           <h2 className="text-4xl md:text-6xl font-bold mb-4">Reliable IT Solutions</h2>
//           <p className="text-xl mb-6">Computer Repairs, Networking, CCTV, and More</p>
//           <div className="space-x-4">
//             <button className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500">Book a Service</button>
//             <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-gray-900">Explore Services</button>
//           </div>
//         </div>
//       </section>

//       {/* Services Section */}
//       <section id="services" className="py-20 container mx-auto px-4">
//         <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
//         <div className="grid md:grid-cols-4 gap-8">
//           {services.map((service, idx) => (
//             <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
//               <div className="text-4xl mb-4">{service.icon}</div>
//               <h4 className="font-bold text-xl mb-2">{service.title}</h4>
//               <p>{service.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>
//       <Secondsection />
//     </div>
//   );
// }



import React from "react";
import bg from './Images/bgimg.jpg'
import './App.css'
import OurExpertise from "./services";
import { FaMapLocationDot } from "react-icons/fa6";
import Testimonial from "./Testimonial";



// Dummy data for services and testimonials
const services = [
  { title: "Computer Repair", desc: "Fast and reliable desktop & laptop repair.", icon: "🖥️" },
  { title: "Networking", desc: "Setup LAN/WiFi networks for home and business.", icon: "📡" },
  { title: "CCTV Installation", desc: "Professional CCTV camera installation services.", icon: "📷" },
  { title: "Mobile Repair", desc: "Mobile repair and troubleshooting.", icon: "📱" },
];

// const testimonials = [
//   { name: "Rohit Sharma", feedback: "Excellent service! Quick and reliable.", rating: 5 },
//   { name: "Anita Verma", feedback: "Professional staff and great support.", rating: 5 },
//   { name: "Suresh Patel", feedback: "Affordable and trustworthy IT solutions.", rating: 4.5 },
// ];

// const testimonials = [
//   {
//     name: "Amit Sharma",
//     feedback: "Hi-Tech Computer transformed our office IT setup. Professional and fast service!",
//     rating: 5,
//   },
//   {
//     name: "Priya Verma",
//     feedback: "Very reliable team, great after-sales support. Highly recommended!",
//     rating: 4,
//   },
//   {
//     name: "Ravi Kumar",
//     feedback: "Affordable and quality service. They solved my laptop issue within hours!",
//     rating: 5,
//   },
//   {
//     name: "Neha Singh",
//     feedback: "Their networking solutions boosted our business efficiency.",
//     rating: 5,
//   },
// ];


export default function App() {
  return (
    <div className="font-inter bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md fixed w-full z-50">
        <div className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-gray-800">Hi-Tech Computer</h1>
          <nav className="space-x-6 hidden md:flex">
            <a href="#home" className="hover:text-blue-500">Home</a>
            <a href="#services" className="hover:text-blue-500">Services</a>
            <a href="#about" className="hover:text-blue-500">About</a>
            <a href="#testimonials" className="hover:text-blue-500">Testimonials</a>
            <a href="#contact" className="hover:text-blue-500">Contact</a>
          </nav>
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Call For Quote</button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="bg- h-screen flex items-center justify-center ">
        <div className="text-center px-4">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-white">Reliable IT Solutions</h2>
          <p className="text-xl mb-6 text-white">Computer Repairs, Networking, CCTV, and More</p>
          <div className="space-x-4">
            <button className="bg-yellow-400 transition-all text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500">Call For Service</button>
            <button className="border text-white transition-all border-white px-6 py-3 rounded-lg hover:bg-white hover:text-gray-900">Explore Services</button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      {/* <section id="services" className="py-20 container mx-auto px-4">
        <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
        <div className="grid md:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all hover:-translate-y-3">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h4 className="font-bold text-xl mb-2">{service.title}</h4>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section> */}


      {/* Our Expertise */}
      <OurExpertise/>
      

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-200">
        <div className="container mx-auto flex flex-col md:flex-row items-center px-4">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="About Us" className="rounded-lg shadow-lg"/>
          </div>
          <div className="md:w-1/2 md:pl-12">
            <h3 className="text-3xl font-bold mb-4">About Hi-Tech Computer</h3>
            <p className="mb-4">Hi-Tech Computer has been providing professional IT solutions in Bhiwadi and surrounding areas. We specialize in computer repairs, networking, CCTV installation, mobile services, and much more.</p>
            <p>Our mission is to deliver fast, reliable, and affordable IT services to our clients, ensuring satisfaction and long-term trust.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}

      <Testimonial/>
      
      {/* <section id="testimonials" className="py-20 container mx-auto px-4">
        <h3 className="text-3xl font-bold text-center mb-12">What Our Clients Say</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
              <p className="mb-4">"{t.feedback}"</p>
              <div className="flex items-center justify-between">
                <span className="font-bold">{t.name}</span>
                <span className="text-yellow-400 font-bold">{t.rating}⭐</span>
              </div>
            </div>
          ))}
        </div>
      </section> */}

      {/* Contact Section */}
{/*  */}

          
    



      
      <section id="contact" className="py-20 bg-gray-200">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">Contact Us</h3>
          <div className="md:flex md:space-x-8">
            <form className="md:w-1/2 bg-white p-8 rounded-lg shadow-md">
              <div className="mb-4">
                <label className="block mb-2 font-semibold">Name</label>
                <input type="text" className="w-full border p-2 rounded" placeholder="Your Name"/>
              </div>
              <div className="mb-4">
                <label className="block mb-2 font-semibold">Email</label>
                <input type="email" className="w-full border p-2 rounded" placeholder="Your Email"/>
              </div>
              <div className="mb-4">
                <label className="block mb-2 font-semibold">Service</label>
                <input type="text" className="w-full border p-2 rounded" placeholder="Service Required"/>
              </div>
              <div className="mb-4">
                <label className="block mb-2 font-semibold">Message</label>
                <textarea className="w-full border p-2 rounded resize-none" rows="4" placeholder="Your Message"></textarea>
              </div>
              <button className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600">Send Message</button>
            </form>
            <div className="md:w-1/2 mt-8 md:mt-0">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.123456789!2d76.955!3d28.212!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1c123456789%3A0xabcdef123456!2sHi-Tech+Computer!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                className="rounded-lg shadow-md"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>

{/* 
        <div className=" bg-white m-[30px] ">
            <h3 className="text-center font-semibold mb-8 text-gray-800">Get in Touch</h3>
            <ul className="space-y-6 flex items-center justify-center text-center ">
              <li className="flex items-start">
                <div className="bg-blue-500 text-white p-3 rounded-full mr-4 shadow">
                  📞
                </div>
                <span className="text-gray-700 text-lg font-medium">9672126177</span>
              </li>
              <li className="flex items-start">
                <div className="bg-green-500 text-white p-3 rounded-full mr-4 shadow">
                  <FaMapLocationDot />
                </div>
                <span className="text-gray-700 text-lg">
                  CD 56, POCKET-D, ARAVALI VIHAR,<br />
                  NEAR NAGAR PARISHAD OFFICE,<br />
                  BHIWADI, RAJASTHAN, 301019
                </span>
              </li>
              <li className="flex items-start">
                <div className="bg-red-500 text-white p-3 rounded-full mr-4 shadow">
                  ✉️
                </div>
                <span className="text-gray-700 text-lg">hitechcomputer021@gmail.com</span>
              </li>
              <li className="flex items-start">
                <div className="bg-yellow-500 text-white p-3 rounded-full mr-4 shadow">
                  🔗
                </div>
                <a
                  href="https://hitech-computer.com/"
                  className="text-blue-600 font-medium hover:text-blue-800"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  hitech-computer.com
                </a>
              </li>
            </ul>
          </div> */}

      </section>

      {/* Footer */}
      <footer className="bg-white py-8 shadow-inner">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-700">&copy; {new Date().getFullYear()} Hi-Tech Computer. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-blue-500">Facebook</a>
            <a href="#" className="hover:text-blue-500">Instagram</a>
            <a href="#" className="hover:text-blue-500">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
