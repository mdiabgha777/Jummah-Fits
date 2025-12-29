import React from "react";
import heroIMG from "../assets/heroImage.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative bg-gray-100 min-h-screen flex items-center px-4 sm:px-6 md:px-12"
    >
      <div className="max-w-6xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-10">
        
        {/* Text Content */}
        <div className="text-center md:text-left max-w-xl">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Elevate Your Style with Jummah Fits
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-8">
            Fashion that speaks faith, identity, and quiet luxury.
            Crafted with care for those who lead with style and purpose.
          </p>

          <a
            href="https://wa.me/2203459980"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#2e2929] text-white px-8 py-4 rounded-full hover:bg-gray-800 transition text-center w-full sm:w-auto"
          >
            Order on WhatsApp
          </a>
        </div>

        {/* Image */}
        <div className="w-full max-w-sm sm:max-w-md md:max-w-lg">
          <img
            src={heroIMG}
            alt="Jummah Fits Fashion"
            className="w-full h-auto rounded-xl object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;