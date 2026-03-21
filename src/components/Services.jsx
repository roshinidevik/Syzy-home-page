import React from "react";
import grid1 from "../assets/grid1.jpg";
import grid2 from "../assets/grid2.jpg";
import grid3 from "../assets/grid3.jpg";
import grid4 from "../assets/grid4.jpg";
import grid5 from "../assets/grid5.jpg";
import grid6 from "../assets/grid6.png";

const Services = () => {
  return (
    <div className="px-10 py-20 bg-gray-50">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
        <div>
          <h2 className="text-4xl font-bold">
            Architecting <span className="text-teal-500">Excellence</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl">
            object We don't just build software; we engineer competitive
            advantages through bespoke technical solutions.
          </p>
        </div>

        <button className="mt-5 md:mt-0 px-6 py-2 bg-gray-200 rounded-full hover:bg-gray-300 transition">
          Explore All Services →
        </button>
      </div>

      <div className="space-y-6">
        <div className="flex gap-6">
          <div className="w-[65%] h-\[400px\] relative rounded-3xl overflow-hidden group">
            <img src={grid1} className="  w-full h-full object-cover " />
            <div>
              <div className="absolute inset-0 bg-gradient-t from-black/70 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="bg-teal-500 px-3 py-1 text-xs rounded-full w-fit mb-2">
                  INTELLIGENCE
                </span>
                <h3 className="text-2xl font-bold">
                  Artificial Intelligence & Machine Learning
                </h3>
                <p className="text-sm text-gray-200 mt-2">
                  Deploying neural architectures that learn, adapt, and drive
                  unprecendented operational efficiency across your enterprise.
                </p>
                <span className="mt-3 text-teal-400 text-sm">Learn More →</span>
              </div>
            </div>
          </div>
          <div className="w-[35%] flex flex-col gap-6">
            <div className="h-\[190px\] relative rounded-3xl overflow-hidden group">
              <img src={grid2} className=" w-full h-full object-cover" />
              <div>
                <div className="absolute inset-0 bg-gradient-t from-black/70 to-transparent p-6 flex flex-col justify-end text-white">
                  <span className="bg-teal-500 px-3 py-1 text-xs rounded-full w-fit mb-2">
                    SCALABILITY
                  </span>
                  <h3 className="text-2xl font-bold">Cloud Infrastructure</h3>
                  <span className="mt-3 text-teal-400 text-sm">
                    Learn More →
                  </span>
                </div>
              </div>
            </div>
            <div className="h-\[190px\] relative rounded-3xl overflow-hidden group">
              <img src={grid3} className=" w-full h-full object-cover " />
              <div>
                <div className="absolute inset-0 bg-gradient-t from-black/70 to-transparent p-6 flex flex-col justify-end text-white">
                  <span className="bg-teal-500 px-3 py-1 text-xs rounded-full w-fit mb-2">
                    PLATFORM
                  </span>
                  <h3 className="text-2xl font-bold">
                    Web Application Development
                  </h3>
                  <span className="mt-3 text-teal-400 text-sm">
                    Learn More →
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-6">
          <div className="w-1/3 h-\[250px] relative rounded-3xl overflow-hidden group">
            <img src={grid4} className=" w-full h-full object-cover " />
            <div>
              <div className="absolute inset-0 bg-gradient-t from-black/70 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="bg-teal-500 px-3 py-1 text-xs rounded-full w-fit mb-2">
                  MOBILITY
                </span>
                <h3 className="text-2xl font-bold">Mobile App Development</h3>
                <p className="text-sm text-gray-200 mt-2">
                  creating immersive mobile experiences for iOS and android
                  platforms.
                </p>
                <span className="mt-3 text-teal-400 text-sm">Learn More →</span>
              </div>
            </div>
          </div>
          <div className="w-1/3 h-\[250px] relative rounded-3xl overflow-hidden group">
            <img src={grid5} className=" w-full h-full object-cover " />
            <div>
              <div className="absolute inset-0 bg-gradient-t from-black/70 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="bg-teal-500 px-3 py-1 text-xs rounded-full w-fit mb-2">
                  EFFICIENCY
                </span>
                <h3 className="text-2xl font-bold">
                  Automation & Intelligent Workflows
                </h3>
                <p className="text-sm text-gray-200 mt-2">
                  Streamlining business processes with high-performance RPA
                  solutions.
                </p>
                <span className="mt-3 text-teal-400 text-sm">Learn More →</span>
              </div>
            </div>
          </div>
          <div className="w-1/3 h-\[250px] relative rounded-3xl overflow-hidden group">
            <img src={grid6} className=" w-full h-full object-cover" />
            <div>
              <div className="absolute inset-0 bg-gradient-t from-black/70 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="bg-teal-500 px-3 py-1 text-xs rounded-full w-fit mb-2">
                  ENGINEERING
                </span>
                <h3 className="text-2xl font-bold">Custom Software Engineering</h3>
                <p className="text-sm text-gray-200 mt-2">
                  End-to-end bespoke software tailored for complex enterprise needs.
                </p>
                <span className="mt-3 text-teal-400 text-sm">Learn More →</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 h[400px relative rounded-3xl overflow-hidden group">
          <img src={grid1} className="w-full h-full object-cover " />
          <div>
            <div className="absolute inset-0 bg-gradient-t from-black/70 to-transparent p-6 flex flex-col justify-end text-white">
              <span className="bg-teal-500 px-3 py-1 text-xs rounded-full w-fit mb-2">
              CATEGORY
            </span>
            <h3 className="text-2xl font-bold">Main Service Title</h3>
            <p className="text-sm text-gray-200 mt-2">
              Short description goes here.
            </p>
              <span className="mt-3 text-teal-400 text-sm">Learn More →</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="h-190px relative rounded-3xl overflow-hidden group">
            <img src={grid2} className="w-full h-full object-cover" />
            <div>
              <span className="mt-3 text-teal-400 text-sm">Learn More →</span>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default Services;
