import React from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Amina J.",
    role: "Verified Customer",
    message:
      "Absolutely loved the outfit I got! The fabric and fit were perfect. I felt confident and elegant.",
  },
  {
    name: "Malik T.",
    role: "Verified Customer",
    message:
      "Jummah Fits truly understands modest fashion. I always get compliments whenever I wear their designs.",
  },
  {
    name: "Fatou S.",
    role: "Repeat Buyer",
    message:
      "Amazing service and high-quality clothing. Clean stitching, premium feel, and fast response on WhatsApp.",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="py-20 px-4 sm:px-6 md:px-20 bg-white"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Trusted by Our Customers
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Real feedback from people who wear Jummah Fits with confidence.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-[#f7f7f7] p-8 rounded-2xl shadow-sm hover:shadow-lg transition"
            >
              {/* Stars */}
              <div className="flex justify-center mb-4 text-yellow-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill="currentColor"
                    className="mx-0.5"
                  />
                ))}
              </div>

              {/* Message */}
              <p className="text-gray-800 mb-6 italic leading-relaxed">
                “{t.message}”
              </p>

              {/* Identity */}
              <div>
                <p className="font-semibold text-black">{t.name}</p>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14">
          <a
            href="https://wa.me/2203459980"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-black text-white px-10 py-4 rounded-full hover:bg-gray-800 transition"
          >
            Join Our Happy Customers
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;