import React from "react";

const Contact = () => {
  return (
    <div className="px-10 py-20 pt-4 bg-gray-50">
      {/* CARD */}
      <div className="max-w-5xl mx-auto bg-teal-400 rounded-3xl py-16 px-8 text-center shadow-lg">
        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Ready to Architect Your Future?
        </h2>

        {/* SUBTEXT */}
        <p className="text-white/80 mt-4 max-w-2xl mx-auto">
          Join the global enterprises already scaling with SYZY's next-gen
          infrastructure and AI solutions.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col md:flex-row justify-center gap-4 mt-8">
          {/* PRIMARY */}
          <button className="bg-white text-teal-600 px-6 py-3 rounded-xl font-medium hover:bg-gray-100 transition">
            Get Started Now →
          </button>

          {/* SECONDARY */}
          <button className="border border-white text-white px-6 py-3 rounded-xl font-medium hover:bg-white/10 transition">
            Contact Sales
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
