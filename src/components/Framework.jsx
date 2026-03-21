import React from "react";
import { Search, Compass, Code, Rocket } from "lucide-react";


const Framework = () => {
  return (
    <div className="px-10 py-20 bg-gray-50 text-center">
      <h2 className="font-bold text-gray-900 text-3xl">The SYZY Framework</h2>
      <p className="text-gray-500 mt-4 mx-auto max-w-2xl">
        Our proven methodology for taking ambitious cloud and AI projects from
        napkin sketch to global scale.
      </p>
      <div className="relative mt-16">
        <div className="absolute top-6 left-0 w-full h-2px bg-teal-300"></div>
        <div className="grid md:grid-cols-4 gap-10 relative ">
          <div>
            <div className="w-12 h-12 mx-auto bg-white shadow-md rounded-xl flex items-center justify-center">
              <Search className="text-gray-600 " />
            </div>
            <h3 className="mt-4 font-semibold">Discover</h3>
            <p className="text-gray-500 text-sm mt-2">
              Strategic roadmap and feasibility analysis for complex technical
              requirements.
            </p>
          </div>

          
          <div>
            <div className="w-12 h-12 mx-auto bg-white shadow-md rounded-xl flex items-center justify-center">
              <Compass className="text-gray-600" />
            </div>
            <h3 className="mt-4 font-semibold">Design</h3>
            <p className="text-gray-500 text-sm mt-2">
              Architecture blueprinting and high-fidelity UX/UI orchestration.
            </p>
          </div>

          
          <div>
            <div className="w-12 h-12 mx-auto bg-teal-500 shadow-lg rounded-xl flex items-center justify-center">
              <Code className="text-white" />
            </div>
            <h3 className="mt-4 font-semibold">Develop</h3>
            <p className="text-gray-500 text-sm mt-2">
              Agile sprints, custom model training, and seamless cloud
              integration.
            </p>
          </div>

          
          <div>
            <div className="w-12 h-12 mx-auto bg-white shadow-md rounded-xl flex items-center justify-center">
              <Rocket className="text-gray-600" />
            </div>
            <h3 className="mt-4 font-semibold">Scale</h3>
            <p className="text-gray-500 text-sm mt-2">
              Deployment across global regions with zero-downtime monitoring.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Framework;
