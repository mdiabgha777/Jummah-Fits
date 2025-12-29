import React from 'react';
import { Instagram } from 'lucide-react';

const AboutUs = () => {
  return (
    <section id="about" className="py-20 px-6 md:px-20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
          About Us
        </h2>

        <div className="space-y-6 text-lg text-gray-700 leading-relaxed mb-8">
          <p>
            <strong>Welcome to Jummah Fits</strong><br />
            Where elegance meets intention — one Friday at a time.
          </p>

          <p>
            Jummah Fits is a modest African fashion brand inspired by the beauty, culture,
            and grace that surrounds Jummah (Friday). Created by a woman who lives the lifestyle
            she designs for, our pieces are more than outfits — they are statements of faith,
            identity, and quiet luxury.
          </p>

          <p>
            Every collection is crafted with care, limited in quantity, and made to be worn with confidence.
            From ready-made fits to premium fabrics, Jummah Fits exists for that man or woman who believes
            their style should speak before they do.
          </p>

          <p>
            Whether you’re dressing for Jummah prayers, work, or presence, this is fashion that honors your rhythm — 
            elegant, modest, and unapologetically African.
          </p>
        </div>

        {/* Social and WhatsApp CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-8">
          <a
            href="https://wa.me/2203459980"
 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#312b2b] hover:bg-gray-800 text-white font-bold px-6 py-2 rounded-lg transition"
          >
            Contact us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;