import React from "react";
import { Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#f7f7f7] py-14 px-4 sm:px-6 md:px-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        
        {/* Brand */}
        <div className="text-center md:text-left">
          <p className="text-2xl font-bold tracking-wide text-black">
            JUMMAH FITS
          </p>
          <p className="text-sm text-gray-600 mt-2 max-w-xs">
            Premium modest fashion crafted with purpose and identity.
          </p>
        </div>

        {/* WhatsApp Only */}
        <a
          href="https://wa.me/2203459980"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 text-gray-600 hover:text-gray-800 transition"
          aria-label="Contact on WhatsApp"
        >
          <Phone size={26} />
          <span className="font-medium">Order on WhatsApp</span>
        </a>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-300 mt-10 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Jummah Fits. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;