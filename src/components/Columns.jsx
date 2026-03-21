import React from "react";
import { ShieldCheck, Cpu } from "lucide-react";

const Columns = () => {
  return (
    <div className="py-20 px-10 bg-white text-center">
      <p className="text-teal-500 text-sm font-semibold tracking-wider">
        THE SYZY ADVANTAGE
      </p>

      <h2 className="text-3xl md:text-4xl font-bold mt-3">Why Choose SYZY?</h2>

      <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
        We combine engineering excellence with a forward-thinking approach to
        deliver unrivaled digital experiences that scale with your ambition.
      </p>

      <div className="grid md:grid-cols-2 gap-8 mt-16 p-4">
        <div className="flex gap-4 p-6 border rounded-2xl shadow-sm hover:shadow-md transition">
          <div className="p-3 bg-gray-100 rounded-lg m-3" >
            <Cpu className="text-teal-500" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-lg">Expert Engineering Team</h3>
            <p className="text-gray-500 text-sm mt-2">
              Built by industry veterans from top-tier tech firms, ensuring
              architectural integrity and scalable foundations.
            </p>
          </div>
        </div>

        <div className="flex gap-4 p-6 border rounded-2xl shadow-sm hover:shadow-md transition">
          <div className="p-3 bg-gray-100 rounded-lg m-3">
            <ShieldCheck className="text-teal-500" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-lg">Enterprise Security</h3>
            <p className="text-gray-500 text-sm mt-2">
              Security-first mindset with SOC2 compliance, zero-trust protocols,
              and end-to-end encryption.
            </p>
          </div>
        </div>

        <div className="flex gap-4 p-6 border rounded-2xl shadow-sm hover:shadow-md transition">
          <div className="p-3 bg-gray-100 rounded-lg m-3">
            <Cpu className="text-teal-500" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-lg">Agile Development</h3>
            <p className="text-gray-500 text-sm mt-2">
              Rapid iteration cycles and continuous delivery for faster
              time-to-market and better product outcomes.
            </p>
          </div>
        </div>

        <div className="flex gap-4 p-6 border rounded-2xl shadow-sm hover:shadow-md transition">
          <div className="p-3 bg-gray-100 rounded-lg m-3">
            <ShieldCheck className="text-teal-500" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-lg">AI Driven Solution</h3>
            <p className="text-gray-500 text-sm mt-2">
              Intelligent automation and AI-powered insights to optimize
              performance and decision-making.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Columns;
