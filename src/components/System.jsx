import React, { useState } from "react";
import { Database, Shield, Brain, Cloud, Layers } from "lucide-react";

const System = () => {
  const [active, setActive] = useState(0);

  const items = [
    {
      title: "Core API Gateway",
      desc: "A unified, high-performance routing layer that connects all your microservices seamlessly.",
      icon: <Layers size={18} />,
    },
    {
      title: "Data Lake & Analytics",
      icon: <Database size={18} />,
    },
    {
      title: "Zero-Trust Security",
      icon: <Shield size={18} />,
    },
    {
      title: "AI & ML Engine",
      icon: <Brain size={18} />,
    },
    {
      title: "AWS Infrastructure",
      icon: <Cloud size={18} />,
    },
  ];

  return (
    <div className="px-10 py-20 bg-gray-100">
      {/* header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold">The SYZY Ecosystem</h2>
        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          A unified, lightweight architecture that connects your data, AI
          models, and cloud infrastructure into a single high-performance
          engine.
        </p>
      </div>

      {/* main layout */}
      <div className="flex flex-col md:flex-row gap-10 items-center">
        {/* left side */}
        <div className="flex flex-col gap-4 w-full md:w-1/2">
          {items.map((item, index) => (
            <div
              key={index}
              onClick={() => setActive(index)}
              className={`flex items-start gap-4 p-5 rounded-2xl cursor-pointer transition 
                ${
                  active === index
                    ? "border-2 border-blue-500 bg-white shadow-sm"
                    : "bg-transparent hover:bg-gray-100"
                }`}
            >
              <div className="p-2 bg-gray-100 rounded-lg">{item.icon}</div>

              <div>
                <h3 className="font-semibold">{item.title}</h3>
                {active === index && item.desc && (
                  <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                )}
                {active === index && (
                  <p className="text-blue-500 text-sm mt-2">Explore Module →</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* right side */}
        <div className="w-full md:w-1/2 h-\[420px] bg-white rounded-3xl relative flex items-center justify-center shadow-sm overflow-hidden">
          {/* center icon */}
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
            <Layers className="text-blue-500" />
          </div>

          {/* label */}
          <div className="absolute bottom-10 bg-teal-100 px-4 py-1 rounded-full text-sm text-teal-700">
            {items[active].title}
          </div>
        </div>
      </div>
    </div>
  );
};

export default System;
