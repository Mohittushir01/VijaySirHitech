import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Amit Sharma",
    feedback: "Hi-Tech Computer transformed our office IT setup. Professional and fast service!",
    rating: 5,
  },
  {
    name: "Priya Verma",
    feedback: "Very reliable team, great after-sales support. Highly recommended!",
    rating: 4,
  },
  {
    name: "Ravi Kumar",
    feedback: "Affordable and quality service. They solved my laptop issue within hours!",
    rating: 5,
  },
  {
    name: "Neha Singh",
    feedback: "Their networking solutions boosted our business efficiency.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-r from-gray-100 to-gray-200">
      <div className="container mx-auto px-4">
        <h3 className="text-4xl font-bold text-center mb-12 text-gray-800">
          What Our Clients Say
        </h3>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((t, idx) => (
            <SwiperSlide key={idx}>
              <div className="bg-white rounded-2xl shadow-lg p-8 h-full flex flex-col justify-between hover:shadow-2xl transition duration-300">
                <p className="text-gray-600 italic mb-6 leading-relaxed">
                  "{t.feedback}"
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-800">{t.name}</span>
                  <span className="text-yellow-400 font-bold">{t.rating}⭐</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Testimonials; 