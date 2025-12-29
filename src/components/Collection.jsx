import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import design1 from "../assets/img1.jpeg";
import design2 from "../assets/img2.jpeg";
import design3 from "../assets/img3.jpeg";
import design4 from "../assets/img4.jpeg";
import design5 from "../assets/img5.jpeg";
import design6 from "../assets/img6.jpeg";

const designs = [design1, design2, design3, design4, design5, design6];

const Collection = () => {
  return (
    <section
      id="collection"
      className="bg-[#fafafa] py-16 px-4 sm:px-6 md:px-20"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Our Designs
      </h2>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={24}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        loop
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="max-w-7xl mx-auto"
      >
        {designs.map((img, idx) => (
          <SwiperSlide key={idx}>
            <div className="group rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
              <img
                src={img}
                alt={`Jummah Fits Design ${idx + 1}`}
                className="w-full aspect-[3/4] object-cover transform group-hover:scale-105 transition duration-500"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* CTA */}
      <div className="text-center mt-12">
        <a
          href="https://wa.me/2203459980"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-black text-white px-10 py-4 rounded-full hover:bg-gray-800 transition"
        >
          Order Your Fit on WhatsApp
        </a>
      </div>
    </section>
  );
};

export default Collection;